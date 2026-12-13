# Agentic Engineering Atlas

An independent, interactive guide to the engineering of reliable LLM agents.

- **Eight LLM foundations:** a short bridge from Transformer and GPT to instruction following, retrieval, and conversational interfaces.
- **Three timeline tracks:** engineering (25 milestones), industry news (22 milestones), and world & culture (9 contemporaneous events). Filter by year or track, search across all tracks, and open an entry for its primary source. The world lane provides context, not a claim of causation.
- **Field guide and nine worked labs:** browser-only exercises on a tool loop, a timed-out write, approval, repeat-run evaluation, source conflict, least privilege, retry budgets, handoffs, and observability.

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
