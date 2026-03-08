const mongoose = require("mongoose");
const uri = "mongodb+srv://admin:admin123@cluster0.wwrpymo.mongodb.net/InventoryManagementApp?appName=Cluster0";


function main() {
    mongoose.connect(uri).then(() => {
        console.log("Succesfull")
    
    }).catch((err) => {
        console.log("Error: ", err)
    })
}

module.exports = { main };