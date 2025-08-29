# Backend Technical Interview Questions

## Q1. Explain the difference between SQL and NoSQL databases. What are the advantages and disadvantages of each?

**Answer:**

SQL is structured with schema, good for transactions and complex queries. Reliable and consistent, but harder to scale out.
NoSQL is flexible, schema-less, easy to scale for large or unstructured data. But weaker on consistency and advanced queries.

### SQL Database

**Pros:**
- Strong consistency
- ACID compliance
- Powerful queries
- Good for relational data

**Cons:**
- Rigid schema
- Scaling horizontally is harder

### NoSQL Database

**Pros:**
- Flexible schema
- High performance
- Scales easily

**Cons:**
- Weaker consistency
- Limited query features

---

## Q2. Have you ever worked with microservices architectures? If so, can you explain the benefits and drawbacks of this approach?

**Answer:**

Yes, I've worked with microservices. Main idea is each service can run, scale, and deploy on its own. It gives teams more flexibility and speed. But it also adds more moving parts, so complexity goes up.

**Benefits:**
- Independent deploy/scale
- Faster development
- Fault isolation

**Drawbacks:**
- Harder monitoring
- Service discovery complexity
- Network overhead
- Data consistency issues

---

## Q3. Describe your experience with caching in backend applications. When would you use caching, and what tools or frameworks do you prefer?

**Answer:**

I use caching to cut DB load and make responses faster. Useful for heavy read endpoints or data that doesn't change often. I prefer Redis for this, simple and fast. For smaller cases, in-memory cache is enough. The key is TTL and invalidation so data doesn't get stale.