// Q17: Store customer orders with nested customer and product documents,
// find orders for Aman, and update a product quantity.
use StudentDB

db.orders.insertMany([
  {
    orderId: 1,
    customer: { name: "Aman" },
    products: [
      { name: "Mouse", quantity: 2, price: 500 }
    ]
  },
  {
    orderId: 4,
    customer: { name: "Neha" },
    products: [
      { name: "Monitor", quantity: 1, price: 10000 }
    ]
  },
  {
    orderId: 5,
    customer: { name: "Aman" },
    products: [
      { name: "Headphone", quantity: 2, price: 2000 }
    ]
  }
])

// Find orders belonging to Aman.
db.orders.find({ "customer.name": "Aman" })

// Update the quantity of the Mouse in order 1.
db.orders.updateOne(
  { orderId: 1, "products.name": "Mouse" },
  { $set: { "products.$.quantity": 3 } }
)
