// Q9: Basic single-server/local MongoDB deployment and CRUD.
use('LocalNoSQLDemo');

db.createCollection('Products');

db.Products.insertMany([
  { productId: 1, name: 'Laptop', price: 55000 },
  { productId: 2, name: 'Mouse', price: 500 },
  { productId: 3, name: 'Keyboard', price: 1200 }
]);

// Read
db.Products.find();

// Update
db.Products.updateOne({ productId: 2 }, { $set: { price: 600 } });

// Delete
db.Products.deleteOne({ productId: 3 });

// Verify remaining data
db.Products.find();
