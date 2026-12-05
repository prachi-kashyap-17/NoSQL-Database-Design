// Q5: Customers, products and orders; retrieve purchase history and totals.
use('EcommerceDB');

db.Customers.insertMany([
  { customerId: 1, name: 'Aarav' }, { customerId: 2, name: 'Diya' }
], { ordered: false });

db.Products.insertMany([
  { productId: 'P1', name: 'Mouse', price: 500 },
  { productId: 'P2', name: 'Keyboard', price: 1000 },
  { productId: 'P3', name: 'Monitor', price: 8000 }
], { ordered: false });

db.Orders.insertMany([
  { orderId: 101, customerId: 1, items: [{ productId: 'P1', name: 'Mouse', quantity: 2, price: 500 }, { productId: 'P2', name: 'Keyboard', quantity: 1, price: 1000 }] },
  { orderId: 102, customerId: 2, items: [{ productId: 'P3', name: 'Monitor', quantity: 1, price: 8000 }] },
  { orderId: 103, customerId: 1, items: [{ productId: 'P2', name: 'Keyboard', quantity: 2, price: 1000 }] }
], { ordered: false });

// Complete purchase history for customer 1
db.Orders.find({ customerId: 1 });
// Calculate each order total
db.Orders.aggregate([
  { $unwind: '$items' },
  { $group: { _id: '$orderId', customerId: { $first: '$customerId' },
    total: { $sum: { $multiply: ['$items.quantity', '$items.price'] } } } }
]);
