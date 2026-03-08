const mongoose = require('mongoose');
const User = require('./models/users');
const Product = require('./models/product');
const Store = require('./models/store');
const Purchase = require('./models/purchase');
const Sales = require('./models/sales');
const { main } = require('./models/index');

async function seedAll() {
  await main(); // Connect to DB

  try {
    // Get the test user
    const user = await User.findOne({ email: 'test@example.com' });
    if (!user) {
      console.log('Test user not found');
      return;
    }

    // Get products for this user
    const products = await Product.find({ userID: user._id });
    if (products.length === 0) {
      console.log('No products found for user');
      return;
    }

    // Seed stores
    const stores = [
      {
        userID: user._id,
        name: 'Main Store',
        category: 'Electronics',
        address: '123 Main St',
        city: 'New York',
        image: 'https://example.com/store1.jpg'
      },
      {
        userID: user._id,
        name: 'Branch Store',
        category: 'Accessories',
        address: '456 Side St',
        city: 'Los Angeles',
        image: 'https://example.com/store2.jpg'
      }
    ];

    const createdStores = [];
    for (const storeData of stores) {
      const existingStore = await Store.findOne({
        userID: storeData.userID,
        name: storeData.name
      });
      if (!existingStore) {
        const store = new Store(storeData);
        await store.save();
        createdStores.push(store);
        console.log(`Store ${storeData.name} created`);
      } else {
        createdStores.push(existingStore);
        console.log(`Store ${storeData.name} already exists`);
      }
    }

    // Seed purchases
    const purchases = [
      {
        userID: user._id,
        ProductID: products[0]._id, // Laptop
        QuantityPurchased: 5,
        PurchaseDate: '2024-01-15',
        TotalPurchaseAmount: 5000 // assuming $1000 each
      },
      {
        userID: user._id,
        ProductID: products[1]._id, // Mouse
        QuantityPurchased: 20,
        PurchaseDate: '2024-02-10',
        TotalPurchaseAmount: 400 // assuming $20 each
      }
    ];

    for (const purchaseData of purchases) {
      const existingPurchase = await Purchase.findOne({
        userID: purchaseData.userID,
        ProductID: purchaseData.ProductID,
        PurchaseDate: purchaseData.PurchaseDate
      });
      if (!existingPurchase) {
        const purchase = new Purchase(purchaseData);
        await purchase.save();
        console.log(`Purchase for ${products.find(p => p._id.equals(purchaseData.ProductID)).name} created`);
      } else {
        console.log('Purchase already exists');
      }
    }

    // Seed sales
    const sales = [
      {
        userID: user._id,
        ProductID: products[0]._id, // Laptop
        StoreID: createdStores[0]._id,
        StockSold: 2,
        SaleDate: '2024-03-01',
        TotalSaleAmount: 2400 // assuming $1200 each
      },
      {
        userID: user._id,
        ProductID: products[1]._id, // Mouse
        StoreID: createdStores[1]._id,
        StockSold: 10,
        SaleDate: '2024-03-15',
        TotalSaleAmount: 250 // assuming $25 each
      }
    ];

    for (const saleData of sales) {
      const existingSale = await Sales.findOne({
        userID: saleData.userID,
        ProductID: saleData.ProductID,
        SaleDate: saleData.SaleDate
      });
      if (!existingSale) {
        const sale = new Sales(saleData);
        await sale.save();
        console.log(`Sale for ${products.find(p => p._id.equals(saleData.ProductID)).name} created`);
      } else {
        console.log('Sale already exists');
      }
    }

    console.log('All seeding completed');
  } catch (error) {
    console.error('Error seeding data:', error);
  } finally {
    mongoose.connection.close();
  }
}

seedAll();