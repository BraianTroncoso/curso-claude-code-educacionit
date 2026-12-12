---
title: "Automating Argentine Tax Calculations with Python"
excerpt: "How a freelance developer in Argentina went from a 3-4 hour monthly nightmare of manual VAT and gross income tax calculations to an 8-minute Python pipeline."
---

When I invoice as a freelancer, the process of calculating VAT, gross income tax (Ingresos Brutos), and ARBA withholdings used to be a monthly 3-4 hour nightmare. Today I automate it with a Python script that takes 8 minutes. Here's the step-by-step.

## The problem

As an independent developer invoicing in Argentina, every month I had to:

1. Consolidate income from multiple clients
2. Calculate VAT (21%) on taxable services
3. Calculate income tax withholdings (3-5% depending on the regime)
4. Calculate gross income tax (Ingresos Brutos) by province
5. Generate the summary for the accountant
6. Detect whether an advance payment was due

All of this manually in Excel. The problem: human error, inconsistencies, and wasted time that could be spent coding instead.

## The solution: a Python pipeline

### Project structure

```
impuestos_ar/
├── data/
│   ├── facturas/          # PDFs downloaded from AFIP
│   └── retenciones/       # CSVs from ARBA
├── output/
│   └── resumen_YYYY_MM.xlsx
├── src/
│   ├── afip_parser.py     # Parses PDF invoices
│   ├── tax_calculator.py  # Tax calculations
│   └── report_generator.py
└── main.py
```

### Step 1: Parsing AFIP invoices

AFIP exports invoices as PDFs. With `pdfplumber` you can extract the text:

```python
import pdfplumber
import re
from dataclasses import dataclass
from decimal import Decimal

@dataclass
class Factura:
    numero: str
    fecha: str
    cuit_cliente: str
    neto: Decimal
    iva: Decimal
    total: Decimal
    tipo: str  # A, B, C, E

def parse_factura_pdf(path: str) -> Factura:
    with pdfplumber.open(path) as pdf:
        text = "\n".join(page.extract_text() for page in pdf.pages)
    
    # Extraer importe neto
    neto_match = re.search(r'Subtotal\s+\$?([\d,.]+)', text)
    neto = Decimal(neto_match.group(1).replace('.', '').replace(',', '.'))
    
    # Extraer IVA
    iva_match = re.search(r'I\.V\.A\. 21%\s+\$?([\d,.]+)', text)
    iva = Decimal(iva_match.group(1).replace('.', '').replace(',', '.')) if iva_match else Decimal(0)
    
    # Extraer CUIT del cliente
    cuit_match = re.search(r'CUIT:\s*(\d{2}-\d{8}-\d)', text)
    cuit = cuit_match.group(1) if cuit_match else "00-00000000-0"
    
    return Factura(
        numero=extract_numero(text),
        fecha=extract_fecha(text),
        cuit_cliente=cuit,
        neto=neto,
        iva=iva,
        total=neto + iva,
        tipo=extract_tipo(text)
    )
```

### Step 2: Calculating withholdings

```python
from decimal import Decimal, ROUND_HALF_UP
from enum import Enum

class AlicuotaIIGG(Enum):
    SERVICIOS = Decimal('0.03')
    BIENES = Decimal('0.06')

class TaxCalculator:
    MINIMO_RETENCION_IIGG = Decimal('2700')  # Actualizar según RG vigente
    
    def calcular_retencion_iigg(
        self, 
        importe_neto: Decimal,
        tipo: AlicuotaIIGG = AlicuotaIIGG.SERVICIOS
    ) -> Decimal:
        if importe_neto < self.MINIMO_RETENCION_IIGG:
            return Decimal(0)
        
        retencion = importe_neto * tipo.value
        return retencion.quantize(Decimal('0.01'), rounding=ROUND_HALF_UP)
    
    def calcular_iibb_caba(self, importe_neto: Decimal) -> Decimal:
        # CABA: 3% para servicios de software
        return (importe_neto * Decimal('0.03')).quantize(
            Decimal('0.01'), rounding=ROUND_HALF_UP
        )
    
    def calcular_iibb_provincia(
        self, 
        importe_neto: Decimal,
        provincia: str
    ) -> Decimal:
        alicuotas = {
            'CABA': Decimal('0.03'),
            'Buenos Aires': Decimal('0.035'),
            'Córdoba': Decimal('0.03'),
            'Mendoza': Decimal('0.025'),
        }
        alicuota = alicuotas.get(provincia, Decimal('0.03'))
        return (importe_neto * alicuota).quantize(
            Decimal('0.01'), rounding=ROUND_HALF_UP
        )
    
    def resumen_mes(self, facturas: list[Factura]) -> dict:
        total_neto = sum(f.neto for f in facturas)
        total_iva = sum(f.iva for f in facturas)
        total_retenciones = sum(
            self.calcular_retencion_iigg(f.neto) for f in facturas
        )
        
        return {
            'total_facturado': total_neto + total_iva,
            'total_neto': total_neto,
            'total_iva': total_iva,
            'retenciones_iigg': total_retenciones,
            'iibb_caba': self.calcular_iibb_caba(total_neto),
            'a_ingresar_iva': total_iva - total_retenciones * Decimal('0.21'),
            'cantidad_facturas': len(facturas),
        }
```

### Step 3: Parsing ARBA withholdings

ARBA lets you download a CSV with the withholdings applied:

```python
import pandas as pd

def parse_retenciones_arba(csv_path: str) -> pd.DataFrame:
    df = pd.read_csv(
        csv_path,
        encoding='latin-1',
        sep=';',
        decimal=',',
        thousands='.'
    )
    
    df.columns = [col.strip().lower().replace(' ', '_') for col in df.columns]
    df['fecha'] = pd.to_datetime(df['fecha'], format='%d/%m/%Y')
    df['importe'] = df['importe'].astype(float)
    
    return df[['fecha', 'cuit_agente', 'importe', 'tipo_retencion']]
```

### Step 4: Generating the Excel report

```python
import openpyxl
from openpyxl.styles import Font, PatternFill, Alignment

def generar_reporte(resumen: dict, facturas: list, mes: str, output_path: str):
    wb = openpyxl.Workbook()
    ws = wb.active
    ws.title = "Resumen Mensual"
    
    # Header
    ws['A1'] = f"Resumen Impositivo - {mes}"
    ws['A1'].font = Font(bold=True, size=14)
    
    # Datos del resumen
    filas = [
        ("Total Facturado (con IVA)", resumen['total_facturado']),
        ("Total Neto", resumen['total_neto']),
        ("IVA Cobrado", resumen['total_iva']),
        ("Retenciones IIGG Sufridas", resumen['retenciones_iigg']),
        ("IIBB a Pagar (CABA)", resumen['iibb_caba']),
        ("IVA a Ingresar (Estimado)", resumen['a_ingresar_iva']),
    ]
    
    for i, (label, valor) in enumerate(filas, start=3):
        ws[f'A{i}'] = label
        ws[f'B{i}'] = float(valor)
        ws[f'B{i}'].number_format = '$#,##0.00'
    
    wb.save(output_path)
```

### The main script

```python
import os
from pathlib import Path
from datetime import datetime

def main():
    mes = datetime.now().strftime("%Y-%m")
    facturas_dir = Path("data/facturas")
    
    # Parsear todas las facturas del mes
    facturas = []
    for pdf_file in facturas_dir.glob("*.pdf"):
        factura = parse_factura_pdf(str(pdf_file))
        facturas.append(factura)
    
    print(f"Procesadas {len(facturas)} facturas")
    
    # Calcular impuestos
    calc = TaxCalculator()
    resumen = calc.resumen_mes(facturas)
    
    # Generar reporte
    output_path = f"output/resumen_{mes}.xlsx"
    generar_reporte(resumen, facturas, mes, output_path)
    
    print(f"Reporte generado: {output_path}")
    print(f"Total facturado: ${resumen['total_facturado']:,.2f}")
    print(f"IVA a ingresar: ${resumen['a_ingresar_iva']:,.2f}")
    print(f"IIBB CABA: ${resumen['iibb_caba']:,.2f}")

if __name__ == "__main__":
    main()
```

## Result

- **Before**: 3-4 hours of manual work per month, plus occasional errors
- **After**: 8 minutes to run the script, plus a 10-minute review
- **Errors**: From occasional to zero (the numbers always balance now)

I run the script at the close of each month and send the Excel file straight to the accountant.

---

**Dependencies**: `pdfplumber`, `pandas`, `openpyxl`, `decimal` (stdlib).
