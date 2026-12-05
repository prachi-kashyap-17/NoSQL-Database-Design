
#!/bin/bash

# Step 1: Create shopping cart with one product
curl -X PUT \
  http://localhost:8098/buckets/cart_operations/keys/cart101 \
  -H "Content-Type: application/json" \
  -d '{
    "user_id": "user101",
    "items": [
      {
        "product_id": "P101",
        "quantity": 2,
        "price": 500
      }
    ],
    "total": 1000
  }'

# Step 2: Add another product and update cart total
curl -X PUT \
  http://localhost:8098/buckets/cart_operations/keys/cart101 \
  -H "Content-Type: application/json" \
  -d '{
    "user_id": "user101",
    "items": [
      {
        "product_id": "P101",
        "quantity": 2,
        "price": 500
      },
      {
        "product_id": "P102",
        "quantity": 1,
        "price": 800
      }
    ],
    "total": 1800
  }'

# Step 3: Update quantity of product P101
curl -X PUT \
  http://localhost:8098/buckets/cart_operations/keys/cart101 \
  -H "Content-Type: application/json" \
  -d '{
    "user_id": "user101",
    "items": [
      {
        "product_id": "P101",
        "quantity": 3,
        "price": 500
      },
      {
        "product_id": "P102",
        "quantity": 1,
        "price": 800
      }
    ],
    "total": 2300
  }'

# Step 4: Retrieve final shopping cart
curl http://localhost:8098/buckets/cart_operations/keys/cart101
