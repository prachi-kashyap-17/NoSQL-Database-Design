// Q6: Website analytics and aggregation.
use('WebsiteAnalyticsDB');

db.PageVisits.insertMany([
  { page: '/home', userId: 1, device: 'mobile', browser: 'Chrome', location: 'India', time: ISODate('2026-11-01T09:00:00Z') },
  { page: '/products', userId: 2, device: 'desktop', browser: 'Edge', location: 'India', time: ISODate('2026-11-01T09:10:00Z') },
  { page: '/home', userId: 3, device: 'mobile', browser: 'Chrome', location: 'India', time: ISODate('2026-11-01T09:15:00Z') },
  { page: '/about', userId: 4, device: 'tablet', browser: 'Safari', location: 'UK', time: ISODate('2026-11-01T10:00:00Z') },
  { page: '/home', userId: 5, device: 'desktop', browser: 'Chrome', location: 'India', time: ISODate('2026-11-01T10:30:00Z') }
], { ordered: false });

// Most visited pages
db.PageVisits.aggregate([
  { $group: { _id: '$page', visits: { $sum: 1 } } },
  { $sort: { visits: -1 } }
]);
// Commonly used devices
db.PageVisits.aggregate([
  { $group: { _id: '$device', visits: { $sum: 1 } } },
  { $sort: { visits: -1 } }
]);
