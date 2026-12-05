
#!/bin/bash

# Create a user session record
curl -X PUT \
  http://localhost:8098/buckets/user_sessions/keys/session101 \
  -H "Content-Type: application/json" \
  -d '{
    "session_id": "session101",
    "user_id": "user101",
    "login_time": "2026-12-05 10:30:00",
    "status": "active"
  }'

# Retrieve session using session ID
curl http://localhost:8098/buckets/user_sessions/keys/session101

# Create another session
curl -X PUT \
  http://localhost:8098/buckets/user_sessions/keys/session102 \
  -H "Content-Type: application/json" \
  -d '{
    "session_id": "session102",
    "user_id": "user102",
    "login_time": "2026-12-05 11:00:00",
    "status": "inactive"
  }'

# Retrieve second session
curl http://localhost:8098/buckets/user_sessions/keys/session102
