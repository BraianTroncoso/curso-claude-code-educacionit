---
title: "Optimizing Code Reviews with Multiple Agents and Persistent State Management via adamsreview"
excerpt: "adamsreview is a Claude Code extension that introduces a multi-agent code review workflow with parallel sub-agents, dedicated validation passes, and persistent state stored in JSON artifacts."
---

# Optimizing Code Reviews with Multiple Agents and Persistent State Management via adamsreview

Code review is a fundamental practice in software development, essential for ensuring code quality, security, and maintainability. Traditionally, this process has been done manually, relying on developers' experience and diligence to catch bugs and potential improvements. However, the advent of artificial intelligence, and in particular large language models (LLMs) like Claude, has opened up new ways to automate and significantly improve this process. Despite these advances, existing AI-based code review tools often have limitations in terms of analysis depth, context management, and the ability to handle complex reviews systematically.

This technical article presents `adamsreview`, a Claude Code extension designed to overcome these limitations. `adamsreview` introduces a multi-agent approach to code review that operates in several stages and employs advanced techniques such as sub-agent parallelization, dedicated validation passes, persistent state management through JSON artifacts, and the option to consolidate reviews through a model ensemble (including Codex) and automated PR bot comments. The goal is to provide a more thorough and accurate analysis than built-in or third-party solutions, while reducing false positives.

## Architecture and Components of adamsreview

`adamsreview` is designed as a set of six slash commands (`/review`, `/codex-review`, `/add`, `/promote`, `/walkthrough`, `/fix`) integrated into the Claude Code environment. These commands are designed to interact cohesively and scale the complexity of the code review, from an initial analysis to fixing identified issues.

### 1. Main Commands and Workflow

*   `/review`: Starts a standard code review, similar to Claude Code's built-in `/review` command, but with the underlying capability for a deeper, multi-stage analysis.
*   `/codex-review`: Allows the integration of Codex (or other code models) for a complementary or parallel review, leveraging the specific strengths of different models.
*   `/add`: Adds new features or files to the review in progress, allowing for incremental iteration over the codebase.
*   `/promote`: Promotes findings or suggestions from one review stage to a higher stage or to final consideration.
*   `/walkthrough`: Facilitates a guided interaction with the user to discuss complex findings or elements that require human judgment.
*   `/fix`: Triggers the process of fixing identified issues, involving dedicated agents and subsequent validations.

The overall workflow is designed to be iterative and modular. An initial command like `/review` can trigger a series of sub-agents that analyze different aspects of the code (logic, security, style, performance). The results of these sub-reviews are aggregated and managed through persistent state.

### 2. Persistent State Management (JSON Artifacts)

One of `adamsreview`'s key innovations is its persistent state management mechanism. Unlike tools that rely exclusively on the LLM session's volatile memory, `adamsreview` stores the review state (findings, comments, decisions, relevant context) in JSON files on disk.

#### Purpose of State Management

*   **Context Persistence:** Allows the review's context to persist across separate interactions or Claude Code session restarts. This is crucial for long-running reviews or returning to a review at a later time.
*   **Modularity and Reuse:** The stored state can be loaded and modified by different commands or agents, enabling a more granular workflow. For example, a fix agent can load the state of issues identified by a review agent and then update it with the solutions applied.
*   **Debugging and Auditing:** The JSON files serve as a detailed record of the review process, making it easier to debug the tool itself and providing an audit trail of decisions made during the review.
*   **External Integration:** The JSON format enables easy integration with external tools or automation scripts.

#### Implementation and Manipulation

The system includes built-in scripts to keep these JSON artifacts up to date. These scripts are responsible for serializing the review state, updating it with new findings or modifications, and deserializing it for use by other components.

Conceptual example of a JSON file structure for review state:

```json
{
  "reviewId": "pr-123-commit-abc",
  "timestamp": "2023-10-27T10:00:00Z",
  "filesReviewed": [
    {
      "fileName": "src/utils.py",
      "changes": {
        "addedLines": [10, 11, 12],
        "modifiedLines": [25, 26],
        "deletedLines": [5]
      },
      "findings": [
        {
          "findingId": "f1",
          "severity": "critical",
          "type": "bug",
          "description": "Potential null pointer dereference if 'config' is None.",
          "lines": [11, 12],
          "agent": "claude-opus-review-logic",
          "status": "open",
          "comments": []
        },
        {
          "findingId": "f2",
          "severity": "medium",
          "type": "style",
          "description": "Line exceeds 80 characters limit.",
          "lines": [25],
          "agent": "claude-opus-review-style",
          "status": "open",
          "comments": []
        }
      ]
    },
    {
      "fileName": "src/main.py",
      "changes": {},
      "findings": []
    }
  ],
  "summary": {
    "totalFindings": 2,
    "critical": 1,
    "medium": 1,
    "low": 0,
    "fixed": 0
  },
  "configuration": {
    "model": "claude-3-opus-20240229",
    "reviewDepth": "deep",
    "parallelAgents": 4
  }
}
```

This state is manipulated through internal calls to serialization/deserialization functions and through utility scripts that the user can run to update or load the state.

### 3. Parallel Agents and Validation Passes

`adamsreview` uses a multi-agent approach, where each agent specializes in a particular task. These agents can run in parallel to speed up the review process.

#### Sub-Agent Parallelization

Instead of a single LLM attempting to cover every aspect of the review, `adamsreview` can break the task down into subtasks assigned to specific agents. For example:

*   **Logic Agent:** Focuses on correctness of algorithms, race conditions, and exception handling.
*   **Security Agent:** Looks for vulnerabilities such as SQL injection, XSS, and insecure credential handling.
*   **Style and Conventions Agent:** Checks compliance with style guides (PEP 8 for Python, etc.) and team conventions.
*   **Performance Agent:** Identifies potential bottlenecks and inefficient memory or CPU usage.
*   **Documentation Agent:** Reviews the quality and completeness of comments and documentation.

These agents run in parallel, each processing its portion of the code or its analysis aspect, and their results are then aggregated.

#### Validation Passes

The review is not limited to a single pass. `adamsreview` can implement multiple validation passes:

*   **First Pass (Initial Analysis):** All specialized agents run in parallel to identify initial findings.
*   **Consolidation Pass:** Aggregation and deduplication of findings from the first pass. The findings are stored in the JSON state.
*   **Fix Pass:** If the `/fix` command is triggered, specific agents attempt to fix the identified issues.
*   **Regression Pass:** After applying fixes, a validation pass runs to ensure the fixes haven't introduced new bugs (regressions) elsewhere in the code. This pass can be less thorough but focused on verifying overall integrity.

### 4. The `/walkthrough` Command and Human Interaction

One of the challenges of automating code review is interpreting ambiguous findings or the need for contextual judgment that only a human can provide. The `/walkthrough` command addresses this using Claude's `AskUserQuestion` feature.

When the `/walkthrough` command is triggered, `adamsreview` can present the user with a list of findings requiring attention. For each finding, it can:

*   **Describe the finding:** Explain the potential problem, the affected lines of code, and the reason it was flagged.
*   **Ask for clarification:** If the finding is ambiguous or its impact isn't clear, it can use `AskUserQuestion` to ask the user to confirm whether the issue is real or whether there's a justification for the observed behavior.
*   **Request action:** Ask the user to decide whether the finding should be fixed, ignored, or needs more information.

This interactive process ensures reviews stay accurate and avoids generating excessive "noise" or false positives that would force the developer to manually review every point.

### 5. The `/fix` Command and Fix Management

The `/fix` command is designed to automate fixing identified issues. This process happens in several stages:

1.  **Grouping Fixes:** Findings are grouped by type or file to optimize the fix process.
2.  **Deploying Fix Agents:** Specialized agents (possibly using models like Claude Opus or even more direct coding approaches) handle generating the code changes needed to address each finding.
3.  **Applying Changes (Preliminary):** The proposed fixes are applied to the code, but are not yet permanently committed.
4.  **Post-Fix Review:** The modified code is subjected to another analysis (potentially with a model like Opus) to verify the fixes' effectiveness and detect regressions.
5.  **Committing Survivors:** Only the fixes that pass post-fix validation are applied permanently (for example, via a draft commit or by preparing a PR). Regressions or failed fixes are reverted or flagged for manual review.

This "fix and validate" approach helps maintain code integrity as automatic fixes are applied.

### 6. Model Ensemble and Codex CLI

The flexibility to integrate different AI models is a distinctive feature of `adamsreview`. In addition to Claude, the `/codex-review` command allows reviews to be run using Codex CLI, leveraging the robustness of OpenAI's code models.

#### Review Ensemble

The idea behind the ensemble is to combine the strengths of multiple models. For example:

*   Claude Opus could be the main review engine, with its broad contextual understanding and reasoning capacity.
*   Codex could be used to identify specific code patterns or to check syntax and semantics more precisely in certain languages.

The results from these different models are merged, and discrepancies or complementary findings are reported. This can lead to more complete coverage and greater confidence in the findings.

#### Integration with PR Bot Comments

`adamsreview`'s automation extends to communication. Findings and decisions from the review process can be automatically posted as comments on Pull Requests (PRs) through integration with PR bots. This keeps teams informed about the review status and identified issues without needing manual intervention.

### 7. Differences from `/ultrareview` and Cost Considerations

It's important to distinguish `adamsreview` from commands like Claude's `/ultrareview`. While `/ultrareview` can offer a high-level review, it's often charged against the "Extra Usage Pool" of the Claude subscription, which can generate significant additional costs. `adamsreview`, running within the standard Claude Code subscription (the Max plan is recommended for its higher token quota and processing capacity), offers a more predictable alternative in terms of cost, leveraging infrastructure already paid for.

## Practical Implementation and Use Cases

`adamsreview` is implemented by installing the plugin in Claude Code:

```bash
/plugin marketplace add adamjgmiller/adamsreview
/plugin install adamsreview@adamsreview
```

Once installed, the commands can be invoked directly in the Claude Code interface.

### Example Workflow for a PR

1.  **Starting the Review:** The developer opens a Pull Request and, in the Claude Code conversation, invokes:
    `/adamsreview review --repo <url_del_repo> --branch <nombre_de_la_rama>`
    or, if already in the context of a PR:
    `/adamsreview review`

2.  **Initial Analysis:** `adamsreview` detects the changes in the PR, starts the parallel review agents (logic, security, style, etc.), and stores the initial findings in a JSON file (`review_state.json` in the working directory).

3.  **Reviewing Findings (Optional):** If there are findings that require clarification, the developer can invoke:
    `/adamsreview walkthrough`
    Claude interacts with the developer to discuss the sensitive points. Decisions (fix, ignore) are updated in `review_state.json`.

4.  **Fixing Issues:** The developer can decide to automate the fixing of flagged issues:
    `/adamsreview fix`
    The fix agents act, apply proposed changes, and a regression validation pass runs. Successful changes are prepared to be committed.

5.  **Complementary Review (Optional):** If an additional perspective is desired, a review with another model can be run:
    `/adamsreview codex-review`
    Codex's findings are merged with the existing state.

6.  **Promotion and Finalization:** The final findings and applied fixes can be "promoted" to generate a summary report or to be automatically commented on the PR:
    `/adamsreview promote --level final`

### Key Benefits Observed

*   **Higher Bug Detection:** In the author's own reviews, `adamsreview` has identified significantly more real bugs compared to Claude Code's `/review`, `/ultrareview`, CodeRabbit, Greptile, and Codex's built-in review.
*   **Reduced False Positives:** The multi-agent approach and validation passes contribute to greater accuracy, minimizing irrelevant alerts.
*   **Depth of Analysis:** Running multiple specialized agents and managing state allows for a deeper and more nuanced analysis than a single pass by one model.
*   **Efficiency and Scalability:** Parallelization and state persistence speed up the review process, making it more scalable for large projects and continuous reviews.
*   **Controlled Interaction:** The `/walkthrough` command enables effective human control over ambiguous findings, maintaining the balance between automation and expert judgment.

## Technical Considerations and Future Directions

The effective implementation of `adamsreview` rests on several technical pillars:

*   **Agent Orchestration:** A central component is the orchestrator that manages the creation, execution, communication, and aggregation of results from the multiple agents.
*   **Efficient Serialization:** Choosing JSON as the state format is a practical decision due to its ubiquity and ease of parsing, but for very large states, binary formats or lightweight databases could be explored.
*   **LLM Context Management:** The key to success is how code snippets, findings, and state are passed to the AI models. This involves careful chunking, summarization, and prompt engineering strategies for each agent and each stage.
*   **Dependency and Environment Management:** Ensuring that the utility scripts and plugin commands work correctly within the Claude Code environment is essential.

Future development directions could include:

*   **Integration of Additional Models:** Expanding compatibility with other LLMs or specialized static analysis tools.
*   **Continuous Learning:** Allowing the system to learn from user fixes to refine its bug-detection models and fix strategies.
*   **Predictive Risk Analysis:** Using code metrics and change patterns to predict high-risk areas that require more thorough reviews.
*   **Multi-Language Support:** Improving adaptability to a broader spectrum of programming languages.
*   **Graphical Interface/Visualization:** Developing complementary tools to visualize the review state and findings more intuitively.

## Conclusion

`adamsreview` represents a significant advance in applying AI to code review, going beyond existing solutions by implementing a robust framework of multiple agents, persistent state management, and interactive workflows. By addressing the limitations of depth, context, and accuracy, `adamsreview` has the potential to transform how developers approach code quality, enabling early bug detection and continuous software improvement. This approach not only increases efficiency but also fosters a stronger, more secure coding culture.

For those looking to optimize their software development processes through advanced data engineering and artificial intelligence solutions, [https://www.educacionit.com](https://www.educacionit.com) offers expert consulting services to implement and adapt these technologies to your specific needs.
