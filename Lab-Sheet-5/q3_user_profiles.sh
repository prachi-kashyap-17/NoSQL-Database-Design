
#!/bin/bash

# Insert user profile into Riak
curl -X PUT \
  http://localhost:8098/buckets/user_profiles/keys/user101 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Prachi",
    "email": "prachi@example.com",
    "city": "Roorkee",
    "language": "English",
    "theme": "Dark",
    "notifications": {
      "email": true,
      "sms": false,
      "push": true
    }
  }'

# Retrieve user profile
curl http://localhost:8098/buckets/user_profiles/keys/user101

# Update user preferences
curl -X PUT \
  http://localhost:8098/buckets/user_profiles/keys/user101 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Prachi",
    "email": "prachi@example.com",
    "city": "Roorkee",
    "language": "Hindi",
    "theme": "Light",
    "notifications": {
      "email": true,
      "sms": true,
      "push": false
    }
  }'

# Retrieve updated profile
curl http://localhost:8098/buckets/user_profiles/keys/user101
