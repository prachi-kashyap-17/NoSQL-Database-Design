
#!/bin/bash

# Insert user records
curl -X PUT \
  http://localhost:8098/buckets/users/keys/user101 \
  -H "Content-Type: application/json" \
  -d '{"name":"Prachi","city":"Roorkee","age":20,"preference":"Music"}'

curl -X PUT \
  http://localhost:8098/buckets/users/keys/user102 \
  -H "Content-Type: application/json" \
  -d '{"name":"Rahul","city":"Delhi","age":22,"preference":"Sports"}'

curl -X PUT \
  http://localhost:8098/buckets/users/keys/user103 \
  -H "Content-Type: application/json" \
  -d '{"name":"Neha","city":"Roorkee","age":21,"preference":"Reading"}'

# Retrieve user records using known keys
curl http://localhost:8098/buckets/users/keys/user101
curl http://localhost:8098/buckets/users/keys/user102
curl http://localhost:8098/buckets/users/keys/user103

# Application-level filtering example
echo "Users from Roorkee can be identified by checking the city field."
echo "Users interested in Music can be identified by checking preference."
