# Profiling, Bottlenecks & Core Web Vitals

Load when diagnosing slow endpoints, queries, jobs, memory/CPU pressure, or frontend page performance (never fabricate unmeasured numbers).

## 1. Measure-First Diagnostic Ladder

1. **Name the metric & percentile:** Measure `p50` (typical), `p95`, and `p99` (tail pain)—averages hide severe user timeouts. Separate OK vs. error latency (fast `500`s make averages look "faster"!).
2. **Locate the dominant resource:** CPU · Disk/DB I/O · Lock contention · Network/3P API · Memory/GC · Event-loop lag. Optimize **only** the actual bottleneck (Amdahl's Law).
3. **Compare apples to apples:** Lab benchmarks on tiny local datasets miss real cardinality, cold caches, and concurrent contention—flag lab-vs-prod limits honestly.

## 2. Backend Bottleneck Signatures

| Signature | Where It Hides | Minimal Fix Direction |
|---|---|---|
| **`N+1` queries** | Loops awaiting ORM/DB calls or lazy relations | Batch `IN (...)`, join, or explicit eager-load (`include`/`select`) |
| **Unbounded query/payload** | `SELECT *` / `findMany()` with no `LIMIT`/cursor | Project needed columns + keyset pagination + hard max `LIMIT` |
| **Missing / mismatched index** | Full seq scans on filtered/sorted large tables | Inspect `EXPLAIN (ANALYZE, BUFFERS)` first; coordinate index DDL with `database-engineering` |
| **Event-loop blocking** | Sync JSON/crypto/regex/file ops or huge `sort()` on hot path | Async/streaming, bounded payload size, or worker thread |
| **Connection-pool starvation** | External HTTP inside DB tx or oversized pool thrashing DB | Move I/O outside tx, set timeouts, right-size pool to DB capacity |

## 3. Frontend Core Web Vitals (Yardstick Thresholds)

| Vital | Measures | Typical Root Causes & Fixes |
|---|---|---|
| **`LCP`** *(Largest Contentful Paint)* | Loading speed of main above-the-fold content (`<= 2.5s` good) | Unoptimized hero image, render-blocking CSS/JS, client waterfall → preload/size hero, code-split, compress/cache static assets |
| **`INP`** *(Interaction to Next Paint)* | Input responsiveness across clicks/taps/keys (`<= 200ms` good) | Huge main-thread JS bundles, unvirtualized 1,000-row lists, expensive re-renders → paginate/virtualize, narrow state, defer non-urgent work |
| **`CLS`** *(Cumulative Layout Shift)* | Unexpected visual jumps (`<= 0.1` good) | Images/iframes/ads/skeletons without reserved dimensions, late injected banners, font swaps → set explicit aspect-ratio/`width`/`height` & reserve space |
