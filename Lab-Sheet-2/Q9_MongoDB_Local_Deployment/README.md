# Q9 – Local MongoDB deployment

1. Install MongoDB Community Server and MongoDB Shell (`mongosh`).
2. Start the MongoDB service using your operating system's service manager.
3. Confirm the server responds: `mongosh "mongodb://localhost:27017"`.
4. Run `load("mongodb.js")` inside mongosh.
5. The database and collection are created by the script; inspect with `show dbs` and `use LocalNoSQLDemo; show collections`.

This demonstrates a single local server, not a distributed cluster.
