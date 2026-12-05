// Q14: Store full order status history and retrieve current status.
use('OrderTrackingDB');

db.Orders.insertOne({
  orderId: 'ORD1001',
  customerId: 101,
  statusHistory: [
    { status: 'Placed', time: ISODate('2026-11-01T09:00:00Z') },
    { status: 'Confirmed', time: ISODate('2026-11-01T09:15:00Z') },
    { status: 'Shipped', time: ISODate('2026-11-02T08:00:00Z') }
  ]
});

// Add next status event
db.Orders.updateOne(
  { orderId: 'ORD1001' },
  { $push: { statusHistory: { status: 'Delivered', time: new Date() } } }
);

// Retrieve complete history
db.Orders.find({ orderId: 'ORD1001' });
// Retrieve current (latest) status
db.Orders.aggregate([
  { $match: { orderId: 'ORD1001' } },
  { $project: { orderId: 1, currentStatus: { $arrayElemAt: ['$statusHistory.status', -1] } } }
]);
