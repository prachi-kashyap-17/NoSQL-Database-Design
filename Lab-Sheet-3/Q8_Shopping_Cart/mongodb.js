// Q8: Shopping cart using embedded documents.
use('ShoppingCartDB');

db.Carts.insertOne({
  userId: 101,
  products: [
    { productId: 'P1', name: 'Mouse', quantity: 1, price: 500 },
    { productId: 'P2', name: 'Keyboard', quantity: 1, price: 1000 }
  ]
});

// Add a product
db.Carts.updateOne({ userId: 101 }, {
  $push: { products: { productId: 'P3', name: 'USB', quantity: 2, price: 300 } }
});
// Change quantity of Mouse
db.Carts.updateOne({ userId: 101, 'products.productId': 'P1' },
  { $set: { 'products.$.quantity': 3 } });
// Remove Keyboard
db.Carts.updateOne({ userId: 101 }, { $pull: { products: { productId: 'P2' } } });
// Calculate cart value
db.Carts.aggregate([
  { $match: { userId: 101 } },
  { $unwind: '$products' },
  { $group: { _id: '$userId', cartValue: { $sum: { $multiply: ['$products.quantity', '$products.price'] } } } }
]);
db.Carts.find({ userId: 101 });
