# Q8 – Same student dataset in MongoDB, Cassandra, and Neo4j

Use the corresponding implementation files from Q2 (MongoDB), Q5 (Cassandra), and Q7 (Neo4j).

| Feature | MongoDB | Cassandra | Neo4j |
|---|---|---|---|
| Data model | Document | Wide-column | Graph |
| Storage | BSON documents in collections | Rows partitioned by partition key | Nodes, relationships, properties |
| Query method | MongoDB Query Language | CQL | Cypher |
| Scalability | Sharding and replica sets | Distributed peer-to-peer ring | Clustering/causal clustering options |
| Suitable applications | Catalogs, content, user profiles | High-volume distributed writes | Social networks, connected data |

**Summary:** MongoDB is useful for flexible documents, Cassandra for highly available distributed workloads with query-driven tables, and Neo4j for relationship-heavy data.
