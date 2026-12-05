// Q9: Product review and rating system.
use('ProductReviewDB');

db.Reviews.insertMany([
  { productId: 'P1', customer: 'Aarav', rating: 5, review: 'Excellent' },
  { productId: 'P1', customer: 'Diya', rating: 4, review: 'Good' },
  { productId: 'P2', customer: 'Kabir', rating: 3, review: 'Average' },
  { productId: 'P2', customer: 'Meera', rating: 5, review: 'Very good' },
  { productId: 'P1', customer: 'Rohan', rating: 4, review: 'Useful' }
], { ordered: false });

db.Reviews.aggregate([
  { $group: {
    _id: '$productId',
    averageRating: { $avg: '$rating' },
    numberOfReviews: { $sum: 1 }
  }},
  { $sort: { _id: 1 } }
]);
