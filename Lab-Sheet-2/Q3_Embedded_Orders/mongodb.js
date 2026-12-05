// Q3: Orders with embedded customer and product documents.
use('CollegeDB');

db.Orders.insertMany([
  { orderId: 1, customer: { id: 101, name: 'Aarav' }, products: [{ productId: 'P1', name: 'Mouse', quantity: 2, price: 500 }, { productId: 'P2', name: 'Keyboard', quantity: 1, price: 900 }] },
  { orderId: 2, customer: { id: 102, name: 'Diya' }, products: [{ productId: 'P3', name: 'Headphones', quantity: 1, price: 1500 }] },
  { orderId: 3, customer: { id: 101, name: 'Aarav' }, products: [{ productId: 'P4', name: 'USB', quantity: 3, price: 250 }] },
  { orderId: 4, customer: { id: 103, name: 'Kabir' }, products: [{ productId: 'P1', name: 'Mouse', quantity: 1, price: 500 }] },
  { orderId: 5, customer: { id: 104, name: 'Meera' }, products: [{ productId: 'P5', name: 'Monitor', quantity: 1, price: 8000 }] }
], { ordered: false });

// 1. Orders for a particular customer
db.Orders.find({ 'customer.name': 'Aarav' });

// 2. Update quantity of product P1 in order 1
db.Orders.updateOne(
  { orderId: 1, 'products.productId': 'P1' },
  { $set: { 'products.$.quantity': 4 } }
);

// 3. Calculate total amount for each order
db.Orders.aggregate([
  { $unwind: '$products' },
  { $group: { _id: '$orderId', customer: { $first: '$customer.name' },
    total: { $sum: { $multiply: ['$products.quantity', '$products.price'] } } } },
  { $sort: { _id: 1 } }
]);

// 4. Display orders whose calculated total is above 1000
db.Orders.aggregate([
  { $unwind: '$products' },
  { $group: { _id: '$orderId', customer: { $first: '$customer.name' },
    total: { $sum: { $multiply: ['$products.quantity', '$products.price'] } } } },
  { $match: { total: { $gt: 1000 } } }
]);
