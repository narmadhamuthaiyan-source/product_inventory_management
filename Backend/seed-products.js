const mongoose = require('mongoose');
const User = require('./models/users');
const Product = require('./models/product');
const { main } = require('./models/index');

async function seedProducts() {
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
        name: 'Laptop',
        manufacturer: 'Dell',
        stock: 10,
        description: 'High-performance laptop for work'
      },
      {
        userID: user._id,
        name: 'Mouse',
        manufacturer: 'Logitech',
        stock: 50,
        description: 'Wireless mouse'
      },
      {
        userID: user._id,
        name: 'Keyboard',
        manufacturer: 'Microsoft',
        stock: 30,
        description: 'Mechanical keyboard'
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
    console.log('Product seeding completed');
  } catch (error) {
    console.error('Error seeding products:', error);
  } finally {
    mongoose.connection.close();
  }
}

seedProducts();