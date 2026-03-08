const mongoose = require('mongoose');
const Product = require('./models/product');
const { main } = require('./models/index');

async function addCodesToProducts() {
  await main(); // Connect to DB

  try {
    const products = await Product.find();

    const codes = [
      'PROD-001',
      'PROD-002',
      'PROD-003',
      'PROD-004',
      'PROD-005',
      'PROD-006',
      'PROD-007',
      'PROD-008'
    ];

    for (let i = 0; i < products.length; i++) {
      if (!products[i].code) {
        products[i].code = codes[i] || `PROD-${(i + 1).toString().padStart(3, '0')}`;
        await products[i].save();
        console.log(`Added code ${products[i].code} to ${products[i].name}`);
      }
    }

    console.log('Product codes update completed');
  } catch (error) {
    console.error('Error updating products:', error);
  } finally {
    mongoose.connection.close();
  }
}

addCodesToProducts();