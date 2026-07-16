import { IncidentSpec } from "@/types/incident";

export const fridayDeployment: IncidentSpec = {
  id: "friday-deployment",
  title: "The Friday Deployment",
  severity: "critical",
  briefing: [
    "Friday, 6:42 PM.",
    "A deployment finished 12 minutes ago.",
    "Payment success rate has dropped from 99.7% to 82%.",
    "Customers are reporting failed checkouts.",
    "Revenue loss: ₹7,200/min.",
    "You are on call.",
  ],
  revenueLossPerMin: 7200,
  timeLimitSeconds: 300,
  timeline: [
    { time: "6:30 PM", label: "Deploy: checkout-service v2.14.0" },
    { time: "6:34 PM", label: "Alert: payment error rate rising" },
    { time: "6:35 PM", label: "First customer ticket filed" },
    { time: "6:42 PM", label: "You picked up the page" },
  ],
  evidence: [
    {
      id: "config_change",
      category: "deployment",
      pinned: "Deploy shipped 12 min ago — pooling config changed",
      detail:
        "checkout-service v2.14.0 changed the Redis client configuration as part of a 'connection cleanup' refactor.",
    },
    {
      id: "redis_pool_size",
      category: "deployment",
      pinned: "Redis max pool size: 50 → 10",
      detail:
        "The new config sets redis.maxPoolSize to 10, down from 50. Diff was approved but not load-tested.",
    },
    {
      id: "cpu_normal",
      category: "metrics",
      pinned: "CPU: 34% (normal)",
      detail: "CPU across all checkout-service instances: 34% average. No spike.",
    },
    {
      id: "memory_normal",
      category: "metrics",
      pinned: "Memory: 61% (normal)",
      detail: "Memory usage flat since deploy. No leak signature.",
    },
    {
      id: "redis_latency",
      category: "metrics",
      pinned: "Redis latency: 2.8s (baseline 40ms)",
      detail:
        "p99 Redis command latency jumped from 40ms to 2.8s at 6:34 PM, immediately after the deploy finished.",
    },
    {
      id: "timeout_errors",
      category: "logs",
      pinned: "5,214 requests timed out waiting on Redis",
      detail: "ETIMEDOUT waiting for connection from pool. 5,214 occurrences in the last 10 minutes.",
    },
    {
      id: "redis_conn_errors",
      category: "logs",
      pinned: "ERROR: Redis pool exhausted",
      detail: "\"PoolExhaustedError: no available connections, 10/10 in use\" — repeating every few seconds.",
    },
    {
      id: "jwt_warnings",
      category: "logs",
      pinned: "WARN: JWT refresh delayed 400ms",
      detail:
        "Auth service logs show JWT refresh taking 400ms longer than baseline. Present before and after the deploy.",
    },
    {
      id: "db_healthy",
      category: "deployment",
      pinned: "Database: all queries <20ms, no locks",
      detail: "Postgres primary shows no slow queries, no lock waits, no replication lag.",
    },
    {
      id: "mobile_reports",
      category: "customer",
      pinned: "89% of failure reports are from mobile",
      detail: "Support ticket breakdown: 89% mobile app, 11% desktop web.",
    },
    {
      id: "desktop_reports",
      category: "customer",
      pinned: "11% of failure reports are from desktop",
      detail: "Desktop web checkout is failing too, just less frequently — same error signature.",
    },
    {
      id: "teammate_hint",
      category: "teammate",
      pinned: "Teammate: only checkout is affected, not browsing",
      detail:
        "\"It only happens on checkout, not on browsing or search. Started right after the last deploy went out.\"",
    },
    {
      id: "rollback_signal",
      category: "mitigation",
      pinned: "Canary rollback dropped error rate instantly",
      detail:
        "Rolling back a single canary instance to v2.13.x dropped its error rate to 0% within 30 seconds.",
    },
  ],
  actions: [
    {
      id: "view_deployment",
      label: "View Deployment",
      category: "deployment",
      cost: 25,
      reveals: ["config_change", "redis_pool_size"],
      relevant: true,
    },
    {
      id: "check_metrics",
      label: "Check Metrics",
      category: "metrics",
      cost: 15,
      reveals: ["cpu_normal", "memory_normal", "redis_latency"],
      relevant: true,
    },
    {
      id: "read_logs",
      label: "Read Logs",
      category: "logs",
      cost: 10,
      reveals: ["timeout_errors", "redis_conn_errors", "jwt_warnings"],
      relevant: true,
    },
    {
      id: "investigate_db",
      label: "Investigate DB",
      category: "deployment",
      cost: 25,
      reveals: ["db_healthy"],
      relevant: true,
    },
    {
      id: "check_customer_reports",
      label: "Check Customer Reports",
      category: "customer",
      cost: 15,
      reveals: ["mobile_reports", "desktop_reports"],
      relevant: false,
    },
    {
      id: "ask_teammate",
      label: "Ask Teammate",
      category: "teammate",
      cost: 20,
      reveals: ["teammate_hint"],
      relevant: false,
    },
    {
      id: "rollback",
      label: "Test Rollback (canary)",
      category: "mitigation",
      cost: 40,
      reveals: ["rollback_signal"],
      relevant: true,
    },
  ],
  hypotheses: [
    { id: "redis_pool_exhaustion", label: "Redis connection pool exhaustion", isCorrect: true },
    { id: "jwt_expiry_bug", label: "JWT expiry / auth bug", isCorrect: false },
    { id: "database_deadlock", label: "Database deadlock", isCorrect: false },
    { id: "network_partition", label: "Network partition between regions", isCorrect: false },
    { id: "dns_issue", label: "DNS resolution failure", isCorrect: false },
  ],
  panicLevels: [
    { level: 1, atElapsed: 0, message: "Everything normal. You're the only one who knows." },
    { level: 2, atElapsed: 60, message: "Slack: \"Is anyone looking at this??\"" },
    { level: 3, atElapsed: 120, message: "New alert: error rate now 24%." },
    { level: 4, atElapsed: 180, message: "Monitoring dashboard is lagging. Some metrics stop updating." },
    { level: 5, atElapsed: 240, message: "Support says logs are now incomplete. Symptoms vary by region." },
  ],
  rootCauseExplanation:
    "The deploy cut Redis's max connection pool from 50 to 10. Under normal Friday evening traffic that pool exhausts almost immediately, so checkout requests specifically (the heaviest Redis consumer, for session + idempotency keys) start timing out while browsing and search — which barely touch Redis — stay healthy. The JWT delay and DB were both red herrings that predate the incident or were unaffected.",
};
