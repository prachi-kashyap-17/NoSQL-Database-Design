// Q2: Event Logging System
use('EventLoggingDB');

db.Events.insertMany([
  { userId: 101, event: 'login', time: ISODate('2026-11-01T09:00:00Z') },
  { userId: 101, event: 'failed-login', time: ISODate('2026-11-01T09:05:00Z') },
  { userId: 101, event: 'failed-login', time: ISODate('2026-11-01T09:06:00Z') },
  { userId: 102, event: 'file-upload', time: ISODate('2026-11-01T10:00:00Z') },
  { userId: 103, event: 'logout', time: ISODate('2026-11-01T11:00:00Z') },
  { userId: 101, event: 'password-change', time: ISODate('2026-11-02T08:00:00Z') },
  { userId: 101, event: 'failed-login', time: ISODate('2026-11-02T08:05:00Z') }
], { ordered: false });

// Repeated failed-login attempts by user
db.Events.aggregate([
  { $match: { event: 'failed-login' } },
  { $group: { _id: '$userId', failedAttempts: { $sum: 1 } } },
  { $match: { failedAttempts: { $gt: 1 } } }
]);
// Frequently occurring event types
db.Events.aggregate([
  { $group: { _id: '$event', total: { $sum: 1 } } },
  { $sort: { total: -1 } }
]);
