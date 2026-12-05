// Q4: Different product types share one collection but have flexible attributes.
use('ProductCatalogDB');

db.Products.insertMany([
  { productId: 1, category: 'laptop', brand: 'Dell', model: 'Inspiron', ramGB: 16, storageGB: 512, processor: 'i5' },
  { productId: 2, category: 'mobile', brand: 'Samsung', model: 'A55', screenInches: 6.6, batteryMah: 5000, cameraMP: 50 },
  { productId: 3, category: 'camera', brand: 'Canon', model: 'EOS', megapixels: 24, lensType: 'Zoom' },
  { productId: 4, category: 'laptop', brand: 'HP', model: 'Pavilion', ramGB: 8, storageGB: 256, processor: 'i3' }
], { ordered: false });

// Laptops with at least 8 GB RAM
db.Products.find({ category: 'laptop', ramGB: { $gte: 8 } });
// Mobiles with 5000 mAh battery
db.Products.find({ category: 'mobile', batteryMah: 5000 });
// Cameras with 20 or more megapixels
db.Products.find({ category: 'camera', megapixels: { $gte: 20 } });
