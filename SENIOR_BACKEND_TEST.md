
## Services
- **API Gateway / BFF**: routing, auth, rate limit, response shaping  
- **Auth**: issue/verify JWT; OAuth2 supported  
- **Catalog (MongoDB)**: products, variants, attributes, media  
- **Cart (Redis)**: fast reads/writes, TTL per cart  
- **Order (PostgreSQL)**: orders, line items, payments, shipments; **ACID transactions**  
- **Payment**: create payment intent with **2C2P / Omise**, handle webhooks, idempotency keys  
- **Inventory Adapter**: reserve/release stock via 3rd-party; local mirror for speed  
- **Shipping Adapter**: rate quote, label creation, tracking sync  
- **Notification**: email/SMS/push on order status

## Data & Storage
- **MongoDB (why)**: flexible product schema, fast document reads  
- **PostgreSQL (why)**: strong consistency for orders/payments, transactions  
- **Redis cache**: cart, session, hot catalog; TTL; key tagging for invalidation  
- **Idempotency**: idempotency keys on checkout, payment, webhook handlers

## Scale & Fault Tolerance
- Stateless NestJS services; **horizontal scale** behind load balancer  
- **Circuit breaker + timeout + retry with backoff** for external calls  
- **Rate limit + backpressure** at API Gateway  
- **Bulkheads** to isolate payment, order, and catalog paths  
- **Read replicas** for heavy reads  
- **Graceful degradation**: if inventory vendor down → allow back-order + queue reconciliation

## Payment
- Use **2C2P / Omise** as PSP (no card storage)  
- Client enters card with PSP; we store tokens only  
- **Webhook verification**, retries, DLQ

## Kafka
- Event backbone for order, payment, inventory updates  
- Enables async workflows, replay, backpressure control  
- Topics versioned; consumer idempotency

## Trade-offs (Benefit / Drawback)
- **Microservices**
  - **Benefit**: independent deploy/scale; fault isolation
  - **Drawback**: more network hops; harder debugging
- **MongoDB for catalog**
  - **Benefit**: flexible schema, fast document reads
  - **Drawback**: cross-document transactions are harder
- **PostgreSQL for orders**
  - **Benefit**: strong consistency, ACID
  - **Drawback**: write scaling needs partition/sharding plan
- **Redis caching**
  - **Benefit**: big latency win, lower DB load
  - **Drawback**: stale data risk; needs solid invalidation

## Diagram
![Local image](diagram.png)