const mongoose = require("mongoose")

const OrdersSchema = mongoose.model({
    name : String,
    qty : Number,
    price : Number,
    mode : String,
});

module.exports = {OrdersSchema}