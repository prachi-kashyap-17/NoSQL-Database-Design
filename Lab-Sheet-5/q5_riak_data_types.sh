
#!/bin/bash

# Store a string value
curl -X PUT \
  http://localhost:8098/buckets/data_types/keys/string1 \
  -H "Content-Type: text/plain" \
  -d 'Hello Riak Database'

# Retrieve string value
curl http://localhost:8098/buckets/data_types/keys/string1

# Store a JSON document
curl -X PUT \
  http://localhost:8098/buckets/data_types/keys/json1 \
  -H "Content-Type: application/json" \
  -d '{"name":"Prachi","course":"BCA","semester":5}'

# Retrieve JSON document
curl http://localhost:8098/buckets/data_types/keys/json1

# Store a list as JSON
curl -X PUT \
  http://localhost:8098/buckets/data_types/keys/list1 \
  -H "Content-Type: application/json" \
  -d '["MongoDB","Riak","Neo4j","Cassandra"]'

# Retrieve list
curl http://localhost:8098/buckets/data_types/keys/list1
