// Q7: Content Management System.
use('CMSDB');

db.Articles.insertMany([
  { title: 'MongoDB Intro', author: 'Aarav', category: 'Technology', tags: ['database'], status: 'published', publishedAt: ISODate('2026-10-01') },
  { title: 'Study Tips', author: 'Diya', category: 'Education', tags: ['study'], status: 'draft', publishedAt: null },
  { title: 'NoSQL Design', author: 'Kabir', category: 'Technology', tags: ['NoSQL', 'database'], status: 'published', publishedAt: ISODate('2026-10-05') }
], { ordered: false });

// Published content
db.Articles.find({ status: 'published' });
// Unpublished content
db.Articles.find({ status: { $ne: 'published' } });
// Published Technology articles
db.Articles.find({ status: 'published', category: 'Technology' });
// Update publication status
db.Articles.updateOne({ title: 'Study Tips' }, { $set: { status: 'published', publishedAt: new Date() } });
