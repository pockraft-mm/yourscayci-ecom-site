# Goals, tasks, and tools

## Production health overview

Goal: understand application status from one screen.

- Developer opens Overview. Past tool: separate Insights pages. System tool: protected health endpoint.
- System gathers signals. Past tool: manual database inspection, Assumed. System tool: aggregate database queries.
- Operator reviews checks. Past tool: team chat, Assumed. System tool: status banner and KPI cards.
- Operator investigates or escalates. Past tool: logs and hosting console. System tool: diagnostic navigation.

## Diagnostics and maintenance

Goal: investigate a problem and safely change storefront state.

- Developer filters logs. Past tool: spreadsheet filtering, Assumed. System tool: Error and Event logs.
- Store operator confirms maintenance action. Past tool: team decision, Assumed. System tool: Maintenance API.
- System applies and reports state. Past tool: manual setting, Assumed. System tool: server-enforced maintenance mode.

## Deployment context

Goal: connect behavior to the latest release metadata.

- Developer checks commit and branch. Past tool: Git log, Assumed. System tool: Deployment screen.
- Developer opens release URL. Past tool: hosting console, Assumed. System tool: provider metadata link when available.
