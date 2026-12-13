# Agentic Engineering Atlas

An independent, interactive guide to the engineering of reliable LLM agents.

- **Eight LLM foundations:** a short bridge from Transformer and GPT to instruction following, retrieval, and conversational interfaces.
- **Agentic engineering history:** a searchable timeline from early tool-use papers to execution harnesses, interoperability, evaluation, and safety controls. Each entry links to a primary source and separates claims from limitations.
- **Field guide and worked labs:** architecture decisions and browser-only exercises on a tool loop, a timed-out write, a changed approval, and end-state evaluation.

## Run locally

Open `index.html` in a browser. There is no build, dependency installation, account, or API key. All example data is synthetic. The labs never connect to an external tool.

## Project structure

- `index.html`: site structure and navigation
- `atlas-data.js`: timeline, patterns, primary-source links, and lab steps
- `atlas.js`: filter, deep links, and player controls
- `atlas.css`: responsive styling

The site publishes from `main` at [Agentic Engineering Atlas](https://biocool.github.io/agentic-engineering-atlas/).

## Editorial rule

Add a milestone only when its original paper, release, or technical write-up supports the date and claim. Distinguish what happened from a practical takeaway; include a limitation. Prefer a small, useful and tested change to a commit made only to increase activity.
