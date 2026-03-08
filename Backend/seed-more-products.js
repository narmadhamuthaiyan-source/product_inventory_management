const mongoose = require('mongoose');
const User = require('./models/users');
const Product = require('./models/product');
const { main } = require('./models/index');

async function seedMoreProducts() {
  await main(); // Connect to DB

  try {
    // Get the test user
    const user = await User.findOne({ email: 'test@example.com' });
    if (!user) {
      console.log('Test user not found');
      return;
    }

    const products = [
      {
        userID: user._id,
        name: 'Wireless Mouse',
        manufacturer: 'Logitech',
        stock: 25,
        description: 'Ergonomic wireless mouse with long battery life'
      },
      {
        userID: user._id,
        name: 'Mechanical Keyboard',
        manufacturer: 'Corsair',
        stock: 15,
        description: 'RGB mechanical keyboard with blue switches'
      },
      {
        userID: user._id,
        name: 'Monitor 27"',
        manufacturer: 'Dell',
        stock: 8,
        description: '4K UHD monitor with IPS panel'
      },
      {
        userID: user._id,
        name: 'USB Flash Drive 64GB',
        manufacturer: 'SanDisk',
        stock: 50,
        description: 'High-speed USB 3.0 flash drive'
      },
      {
        userID: user._id,
        name: 'Webcam HD',
        manufacturer: 'Logitech',
        stock: 20,
        description: '1080p HD webcam with auto-focus'
      }
    ];

    for (const productData of products) {
      const existingProduct = await Product.findOne({
        userID: productData.userID,
        name: productData.name
      });
      if (!existingProduct) {
        const product = new Product(productData);
        await product.save();
        console.log(`Product ${productData.name} created`);
      } else {
        console.log(`Product ${productData.name} already exists`);
      }
    }
    console.log('Additional product seeding completed');
  } catch (error) {
    console.error('Error seeding products:', error);
  } finally {
    mongoose.connection.close();
  }
}

seedMoreProducts();