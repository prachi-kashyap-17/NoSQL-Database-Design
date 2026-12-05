// Q3: Mini Blogging Platform
use('BlogDB');

db.Blogs.insertMany([
  { title: 'Learning MongoDB', author: 'Aarav', category: 'Technology', tags: ['MongoDB', 'NoSQL'], comments: [{ user: 'Diya', text: 'Helpful!' }], published: true, publishedAt: ISODate('2026-10-10') },
  { title: 'Campus Life', author: 'Meera', category: 'Education', tags: ['College', 'Life'], comments: [{ user: 'Rohan', text: 'Nice post' }], published: true, publishedAt: ISODate('2026-10-12') },
  { title: 'NoSQL Basics', author: 'Kabir', category: 'Technology', tags: ['NoSQL', 'Database'], comments: [], published: false, publishedAt: null }
], { ordered: false });

// Blogs in Technology category
db.Blogs.find({ category: 'Technology' });
// Blogs containing NoSQL tag
db.Blogs.find({ tags: 'NoSQL' });
// Combination of category and tag
db.Blogs.find({ category: 'Technology', tags: 'MongoDB' });
