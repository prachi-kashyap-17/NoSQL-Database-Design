
#!/bin/bash

# Add elements to a Riak Set
curl -X POST \
  http://localhost:8098/types/sets/buckets/student_sets/datatypes/class101 \
  -H "Content-Type: application/json" \
  -d '{
    "add_all": ["Prachi", "Rahul", "Neha"]
  }'

# Retrieve the set
curl http://localhost:8098/types/sets/buckets/student_sets/datatypes/class101

# Add another element
curl -X POST \
  http://localhost:8098/types/sets/buckets/student_sets/datatypes/class101 \
  -H "Content-Type: application/json" \
  -d '{
    "add": ["Amit"]
  }'

# Remove an element
curl -X POST \
  http://localhost:8098/types/sets/buckets/student_sets/datatypes/class101 \
  -H "Content-Type: application/json" \
  -d '{
    "remove": ["Rahul"]
  }'

# Retrieve updated set
curl http://localhost:8098/types/sets/buckets/student_sets/datatypes/class101
