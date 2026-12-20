# Swimlanes

## Main workflow

1. Developer opens the protected Developer Insights route.
2. System authenticates the session and requests the health snapshot.
3. System checks database availability and gathers aggregate operational signals.
4. Developer or store operator reads the status and production checks.
5. If healthy, the operator continues monitoring.
6. If a problem appears, the operator opens Capacity, Error logs, Deployment, or Maintenance.
7. The operator retries or escalates after the corrective action.
8. The system returns updated status and timestamp.

## Critical exceptions

- Invalid developer credentials return an authentication error and no dashboard data.
- Database failure produces an unhealthy state without exposing credentials.
- Logging gaps are shown as incomplete measurement.
- Maintenance changes require confirmation and remain server-enforced.
