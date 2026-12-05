
#!/bin/bash

# Check Riak cluster status
curl http://localhost:8098/stats

# Store data with write quorum W=2
curl -X PUT \
  'http://localhost:8098/buckets/quorum_data/keys/student101?w=2' \
  -H "Content-Type: application/json" \
  -d '{"name":"Prachi","course":"BCA"}'

# Read data with read quorum R=2
curl \
  'http://localhost:8098/buckets/quorum_data/keys/student101?r=2'

# Store another record with write quorum W=1
curl -X PUT \
  'http://localhost:8098/buckets/quorum_data/keys/student102?w=1' \
  -H "Content-Type: application/json" \
  -d '{"name":"Rahul","course":"BCA"}'

# Read the second record with read quorum R=1
curl \
  'http://localhost:8098/buckets/quorum_data/keys/student102?r=1'
