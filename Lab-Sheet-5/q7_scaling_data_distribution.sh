
#!/bin/bash

# Insert records into different buckets

curl -X PUT \
  http://localhost:8098/buckets/students/keys/101 \
  -H "Content-Type: application/json" \
  -d '{"name":"Prachi","course":"BCA"}'

curl -X PUT \
  http://localhost:8098/buckets/students/keys/102 \
  -H "Content-Type: application/json" \
  -d '{"name":"Rahul","course":"BCA"}'

curl -X PUT \
  http://localhost:8098/buckets/teachers/keys/201 \
  -H "Content-Type: application/json" \
  -d '{"name":"Amit","subject":"Computer Science"}'

curl -X PUT \
  http://localhost:8098/buckets/teachers/keys/202 \
  -H "Content-Type: application/json" \
  -d '{"name":"Neha","subject":"Mathematics"}'

# Retrieve student records
curl http://localhost:8098/buckets/students/keys/101
curl http://localhost:8098/buckets/students/keys/102

# Retrieve teacher records
curl http://localhost:8098/buckets/teachers/keys/201
curl http://localhost:8098/buckets/teachers/keys/202

# Check Riak cluster statistics
curl http://localhost:8098/stats
