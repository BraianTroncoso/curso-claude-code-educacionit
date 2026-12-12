---
title: "The Travel Hacking Toolkit: Points Search and Trip Planning with AI"
excerpt: "A look at how LLMs like Claude Code and OpenCode, wired up with skills and MCP servers, automate the tedious cash-vs-points comparison at the heart of travel hacking."
---

Optimizing value in travel, commonly known as "travel hacking," is a complex, multifaceted challenge. The fundamental decision between redeeming points or paying cash for a flight or hotel booking is not trivial; it requires aggregating and analyzing a variety of factors that change dynamically. These factors include award availability across multiple loyalty programs, cash prices from various airlines and lodging platforms, the user's current point balances, transfer ratios between program partners, and a comparative mathematical evaluation that synthesizes all this information. Doing this manually means managing a dozen or more browser tabs simultaneously, checking airline portals, flight aggregators, hotel chain websites, point balance platforms, and loyalty currency valuation resources. This method is inherently inefficient, error-prone, and consumes a significant amount of time, limiting users' ability to identify and capitalize on optimal opportunities in real time.

In this context, applying artificial intelligence capabilities, specifically large language models (LLMs) such as Claude Code and OpenCode, emerges as a paradigm-shifting solution. The "Travel Hacking Toolkit" addresses this problem by instrumenting LLMs with a set of external tools and knowledge, turning a manual, tedious task into an automated, optimized process. This approach not only speeds up decision-making, but also enriches its quality by integrating a broader, more consistent database of relevant information.

## Toolkit Architecture: Skills and MCP Servers

The Travel Hacking Toolkit's operation is built on a modular architecture that enables LLMs to interact with external systems and access real-time information. This architecture consists of two main elements: "skills" and "MCP servers" (Micro-service Control Plane).

### Skills

Skills are structured descriptions of external application programming interfaces (APIs) or internal functionality, presented in Markdown format. Their purpose is to give LLMs the ability to understand how to interact with a specific tool, what parameters it requires, and what kind of output to expect. Each skill's Markdown file includes API documentation, usage examples, and, in some cases, example `curl` commands demonstrating how to invoke the service.

**Example Skill Structure (simplified for `seats.aero`):**

```markdown
# Skill: award_flight_search

## Descripción
Esta habilidad permite buscar vuelos de premio (award flights) a través de múltiples programas de millas utilizando la API de Seats.aero.

## Endpoints

### `GET /api/v1/search/award_flights`

Busca disponibilidad de vuelos de premio.

**Parámetros:**

*   `origin` (string, requerido): Código IATA del aeropuerto de origen (e.g., "JFK").
*   `destination` (string, requerido): Código IATA del aeropuerto de destino (e.g., "LAX").
*   `departure_date` (string, requerido): Fecha de salida en formato YYYY-MM-DD.
*   `return_date` (string, opcional): Fecha de regreso en formato YYYY-MM-DD para búsquedas de ida y vuelta.
*   `cabin` (string, opcional): Clase de cabina (e.g., "economy", "business", "first").
*   `programs` (array of strings, opcional): Lista de programas de fidelidad a consultar (e.g., ["united", "delta"]). Si no se especifica, se buscan todos los programas soportados.
*   `max_price_points` (integer, opcional): Precio máximo en puntos.

**Ejemplo de Uso (cURL):**

```bash
curl -X GET "http://localhost:8000/api/v1/search/award_flights?origin=SFO&destination=EWR&departure_date=2024-12-25&cabin=business&programs=united,aircanada" \
     -H "Content-Type: application/json"
```

**Salida Esperada:**

Un objeto JSON que contiene una lista de vuelos disponibles, incluyendo programa de millas, aerolínea, número de vuelo, fechas, hora, clase de cabina, costo en puntos, impuestos y un enlace para reservar.
```

LLMs, being trained for "tool-use," interpret these Markdown descriptions to determine when and how to invoke an external tool. This paradigm decouples data-access and functionality logic from the LLM's reasoning ability, enabling a flexible, extensible architecture.

### MCP Servers (Micro-service Control Plane)

MCP servers are microservices that implement the actual logic behind each skill. They act as bridges between the LLM and third-party APIs, handling communication, authentication (when required), error handling, response parsing, and data normalization. The design of these servers emphasizes simplicity and the ability to run locally. In fact, five of the six MCP servers included in the toolkit don't require API keys for basic operation, which greatly simplifies deployment and minimizes the barriers to entry for users.

A typical MCP server might be a lightweight web application (for example, built with Flask or FastAPI in Python) that exposes one or more RESTful endpoints. Each endpoint corresponds to an operation described in a Markdown skill and is responsible for:

1.  Receiving the parameters of the LLM's request.
2.  Building the appropriate request for the external API (e.g., `Seats.aero`, `Google Flights`).
3.  Handling authentication (if applicable).
4.  Executing the HTTP request.
5.  Processing the external API's response.
6.  Formatting the response so it's understandable and useful to the LLM, often summarizing or structuring complex data.

**Conceptual Example of an MCP Endpoint (Python with FastAPI):**

```python
from fastapi import FastAPI, HTTPException, Query
import requests
import os

app = FastAPI()

# En un entorno real, las URLs y claves de API estarían en variables de entorno o un gestor de secretos
SEATS_AERO_API_URL = os.getenv("SEATS_AERO_API_URL", "https://api.seats.aero")
SEATS_AERO_API_KEY = os.getenv("SEATS_AERO_API_KEY") # Para APIs que requieren autenticación

@app.get("/api/v1/search/award_flights")
async def search_award_flights(
    origin: str = Query(..., description="Código IATA del aeropuerto de origen"),
    destination: str = Query(..., description="Código IATA del aeropuerto de destino"),
    departure_date: str = Query(..., description="Fecha de salida (YYYY-MM-DD)"),
    return_date: str = Query(None, description="Fecha de regreso (YYYY-MM-DD)"),
    cabin: str = Query(None, description="Clase de cabina (economy, business, first)"),
    programs: str = Query(None, description="Programas de fidelidad separados por coma")
):
    """
    Busca vuelos de premio utilizando la API de Seats.aero.
    """
    headers = {}
    if SEATS_AERO_API_KEY:
        headers["x-api-key"] = SEATS_AERO_API_KEY # Asumiendo un header para la clave API

    params = {
        "origin": origin,
        "destination": destination,
        "date": departure_date, # Seats.aero puede tener un parámetro diferente
        "cabin": cabin,
        "programs": programs.split(',') if programs else None
    }
    # Limpiar parámetros nulos para la API externa
    params = {k: v for k, v in params.items() if v is not None}

    try:
        response = requests.get(f"{SEATS_AERO_API_URL}/award_search", headers=headers, params=params)
        response.raise_for_status() # Lanza una excepción para códigos de estado de error HTTP
        data = response.json()

        # Procesar y normalizar la respuesta para el LLM
        # Esto es crucial para que el LLM reciba información estructurada y relevante
        processed_results = []
        for flight in data.get('flights', []):
            processed_results.append({
                "program": flight.get('program'),
                "airline": flight.get('airline'),
                "flight_number": flight.get('flightNumber'),
                "departure_time": flight.get('departureTime'),
                "arrival_time": flight.get('arrivalTime'),
                "points_cost": flight.get('points'),
                "taxes_fees": flight.get('taxes'),
                "booking_link": flight.get('bookingLink')
            })
        
        return {"status": "success", "results": processed_results}
    except requests.exceptions.RequestException as e:
        raise HTTPException(status_code=500, detail=f"Error al consultar Seats.aero: {e}")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error interno del servidor MCP: {e}")

# Para ejecutar: uvicorn main:app --reload
```

This separation of concerns between the tool description (skill) and its implementation (MCP server) allows for great flexibility. LLMs can be updated or replaced without affecting the business logic, and tools can evolve independently of the LLMs.

## Key Features and Data Sources

The toolkit integrates a broad spectrum of functionality, each backed by specific data sources and designed to address a critical component of "travel hacking."

### Award Flight Search
`Seats.aero` is used, a specialized platform that consolidates award flight availability from more than 25 different mileage programs. The complexity here lies in the variability of award availability, which can change within minutes. The MCP server for this functionality must handle frequent queries and present results concisely for the LLM.

### Cash Price Comparison
For cash prices, the toolkit queries `Google Flights`, `Skiplagged`, `Kiwi.com`, and `Duffel`. Integrating multiple aggregators is essential to get a complete view of the market, since each platform may have exclusive deals or search algorithms that reveal fares unavailable elsewhere. Challenges include managing each provider's API usage policies, extracting data from web interfaces (when there's no direct API), and normalizing heterogeneous pricing structures.

### Loyalty Balance Retrieval
`AwardWallet` is integrated to retrieve the user's current loyalty program balances. This is a critical piece of information for the LLM, since knowledge of the user's point inventory is fundamental to evaluating the viability of a redemption. The security and privacy of user credentials are paramount considerations in this component, requiring careful handling of APIs and, ideally, the use of secure access tokens.

### Hotel Search
Lodging search is carried out through `Trivago`, `LiteAPI`, `Airbnb`, and `Booking.com`. As with flights, querying multiple sources provides broader coverage and the possibility of finding better deals. The diversity of pricing models (per night, per stay, with or without breakfast, etc.) and property types (hotels, apartments, B&Bs) present significant challenges in normalizing results.

### Ferry Routes
A distinctive feature is the ability to search ferry routes in 33 countries. This functionality, although niche, demonstrates the toolkit's extensibility to integrate less conventional modes of transport that can be crucial for certain itineraries. The data source for this would typically be a transportation schedule API or a geospatial database.

### Hidden Gems Near the Destination
To enrich the travel experience, `Atlas Obscura` is used to identify unique, little-known points of interest near the destination. This adds a layer of "inspiration" to the planning process, where the LLM can suggest activities based on geographic location and the user's implicit preferences. It requires natural language processing and, possibly, spatial clustering algorithms to identify relevant places.

## Reference Data and Knowledge Base

Beyond real-time search functionality, the toolkit incorporates a robust reference database that provides the context needed for intelligent decision-making by the LLM. This data is static or semi-static and is crucial for complex reasoning.

### Partner Transfer Ratios
Transfer ratios for programs such as `Chase Ultimate Rewards (UR)`, `Amex Membership Rewards (MR)`, `Bilt Rewards`, `Capital One`, and `Citi ThankYou Points (TY)` are fundamental. These ratios determine how many points from a base program convert into points of an airline or hotel loyalty program. The database includes the list of transfer partners and the exact ratios.

**Example data structure for transfer ratios:**

```json
{
  "chase_ur": [
    {"partner": "united", "ratio": "1:1", "min_transfer": 1000},
    {"partner": "hyatt", "ratio": "1:1", "min_transfer": 1000},
    {"partner": "southwest", "ratio": "1:1", "min_transfer": 1000}
  ],
  "amex_mr": [
    {"partner": "delta", "ratio": "1:1", "min_transfer": 1000},
    {"partner": "ana", "ratio": "1:1", "min_transfer": 1000},
    {"partner": "marriott", "ratio": "1:1.2", "min_transfer": 1000}
  ]
}
```

### Point Valuations
Point valuations, sourced from reputable outlets such as `The Points Guy (TPG)`, `Upgraded Points`, `One Mile at a Time (OMAAT)`, and `View From The Wing`, are essential for comparing the intrinsic value of a points redemption against the cash cost. It's important to recognize that these valuations are subjective and can vary, which is why the toolkit uses multiple sources to provide a range or a weighted average, allowing the LLM to offer a more nuanced evaluation.

### Auxiliary Data
The knowledge base also includes:
*   **Alliance membership:** Which airlines belong to Star Alliance, SkyTeam, or Oneworld, which is vital for flexibility when booking award flights.
*   **"Sweet spot" redemptions:** Identification of routes or partners where point value is exceptionally high.
*   **Booking windows:** Optimal periods for booking award flights (e.g., 330 days ahead for certain airlines, or very close to departure for "last-minute deals").
*   **Hotel chain brand lookups:** To map specific properties to their loyalty programs.

This reference data, although not dynamic in real time, is fundamental to the LLM's strategic reasoning, allowing it not only to search for data, but also to interpret it in the context of "travel hacking" best practices.

## Implementation and Extensibility

The toolkit's approach to implementation and deployment is notably pragmatic. A `setup.sh` script makes initial configuration and launching the local MCP servers easy, letting users start using the search and planning capabilities quickly. This ease of use is a key differentiator, especially considering the underlying complexity of the integrations.

Integration with the LLMs (Claude Code and OpenCode) is done via a small configuration script that ensures the LLMs are aware of the available skills. The LLMs' "tool-use" pattern lets them, given a user query, decide which skill is most appropriate to respond, build the necessary parameters, and make the call to the corresponding MCP server. The result of the call is then processed by the LLM to generate a coherent, useful response for the user.

The modular nature of "skills" and "MCP servers" promotes extensibility. The invitation to "PRs welcome" on the GitHub repository isn't just a courtesy, but a design statement. Any developer can contribute by adding new skills (new Markdown files) and their respective MCP servers to integrate more data sources or functionality. This allows the toolkit to evolve and adapt to an ever-changing "travel hacking" landscape, where new airlines, loyalty programs, or aggregators regularly emerge.

## Advanced Challenges and Considerations from a Staff Engineer's Perspective

From a data engineering and AI perspective, building a system like the Travel Hacking Toolkit presents several challenges and opportunities for optimization and scalability.

### Data Freshness and Volatility
Flight and hotel prices, and especially award availability, are extremely volatile. Data can change within minutes. This requires smart caching strategies (e.g., short-term caching with aggressive invalidation), implementing polling or webhook mechanisms for real-time updates (if the APIs support them), and clearly communicating to the user the potential staleness of the information.

### API Resilience and Rate Limits
Integrating with multiple third-party APIs inherently introduces points of failure. MCP servers must be robust enough to handle network errors, unexpected HTTP responses, and, critically, rate limits imposed by API providers. This involves implementing retries with exponential backoff, request queue management, and possibly the use of proxies or IP rotation if handling very high volumes.

### Scalability
Although the toolkit is designed for local use, a hypothetical SaaS version would face significant scalability challenges. MCP servers, by making calls to external APIs, would become bottlenecks. This would require serverless architectures or microservices deployed in containers (e.g., Kubernetes), with load-based autoscaling and distributed rate-limit management for external APIs. The reference database would also need to scale to handle a larger number of queries.

### LLM Reliability
Despite advances, LLMs can "hallucinate" or misinterpret instructions, which could lead to incorrect tool calls or the generation of inaccurate responses. Prompt engineering, clear skill definitions, and validation of tool responses by the LLM are crucial to mitigating these risks. It might be necessary to implement a "guardian" or a human-in-the-loop validation layer for critical operations.

### Security and Privacy
Handling loyalty program credentials through AwardWallet is sensitive. For a production version, this would require robust secrets management infrastructure, encryption in transit and at rest, and adherence to least-privilege and privacy-by-design principles. The fact that most MCP servers don't require API keys is a significant advantage for adoption and initial security.

### Cost Optimization
Calls to external APIs, especially at scale, can incur significant costs. Optimizing the number of calls (e.g., consolidating requests, effective caching) and prioritizing searches based on probability of success or value to the user are important considerations for sustainability.

## Conclusion

The "Travel Hacking Toolkit" is an eloquent example of how data engineering and artificial intelligence can dismantle the complexity inherent in multifactor manual processes. By orchestrating LLMs with a well-defined set of skills and MCP servers, this system turns the tedious task of points-versus-cash trip planning into an efficient, informed experience. The toolkit's modular architecture and extensibility position it as a platform adaptable to the constantly evolving "travel hacking" landscape.

This project underscores LLMs' ability to transcend mere generative capabilities and become intelligent agents, capable of interacting with the real world through tools. Combining AI's reasoning capability with a rich knowledge base and real-time access to diverse data, such as prices, availability, and valuations, represents a significant step toward the intelligent automation of complex decisions. For travel hacking professionals and enthusiasts, this tool offers a competitive advantage by simplifying a domain that has historically required considerable dedication and specialized expertise.

To explore how these data engineering methodologies and AI solutions can be applied to your specific challenges, or to dive deeper into implementing and optimizing intelligent systems, we invite you to visit [https://www.educacionit.com](https://www.educacionit.com) and learn about our specialized consulting services.
</content>
