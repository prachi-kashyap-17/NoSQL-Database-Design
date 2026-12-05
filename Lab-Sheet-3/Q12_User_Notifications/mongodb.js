// Q12: User notification system.
use('NotificationDB');

db.Notifications.insertMany([
  { userId: 1, type: 'message', text: 'New message received', read: false, createdAt: new Date() },
  { userId: 1, type: 'order', text: 'Order shipped', read: false, createdAt: new Date() },
  { userId: 2, type: 'system', text: 'Welcome', read: true, createdAt: new Date() },
  { userId: 1, type: 'system', text: 'Profile updated', read: false, createdAt: new Date() }
], { ordered: false });

// Retrieve unread notifications for user 1
db.Notifications.find({ userId: 1, read: false });
// Mark one notification as read
db.Notifications.updateOne(
  { userId: 1, type: 'message', read: false },
  { $set: { read: true } }
);
// Verify notifications
db.Notifications.find({ userId: 1 });
