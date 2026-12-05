# Q1 – Student database in RDBMS and document model

**Run MySQL:** `mysql -u root -p < mysql.sql` (or paste in MySQL Workbench).

**Run MongoDB:** `mongosh` then `load("mongodb.js")`, or paste the file contents into mongosh.

**Comparison:** MySQL stores rows in a predefined table schema and supports joins/constraints. MongoDB stores flexible BSON documents in collections; related fields can be embedded. Both can scale, but their scaling strategies and query models differ.
