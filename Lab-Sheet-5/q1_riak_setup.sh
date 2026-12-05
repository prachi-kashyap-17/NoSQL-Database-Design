
#!/bin/bash

# Download the Riak KV Docker image (legacy version)
docker pull basho/riak-kv:latest

# Run Riak KV container
docker run -d \
  --name riak \
  -p 8098:8098 \
  -p 8087:8087 \
  basho/riak-kv:latest

# Wait for Riak to start
sleep 15

# Check Riak status
curl http://localhost:8098/stats

# Insert a student record (PUT)
curl -X PUT \
  http://localhost:8098/buckets/students/keys/101 \
  -H "Content-Type: application/json" \
  -d '{"name":"Prachi","course":"BCA","semester":5}'

# Retrieve student record (GET)
curl http://localhost:8098/buckets/students/keys/101

# Update student record (PUT)
curl -X PUT \
  http://localhost:8098/buckets/students/keys/101 \
  -H "Content-Type: application/json" \
  -d '{"name":"Prachi","course":"BCA","semester":6}'

# Delete student record (DELETE)
curl -X DELETE \
  http://localhost:8098/buckets/students/keys/101
