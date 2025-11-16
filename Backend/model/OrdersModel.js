const mongoose = require("mongoose");
const { OrdersSchema } = require("../schemas/OrdersSchema");

// Prevent OverwriteModelError by checking if model already exists
const OrdersModel =
  mongoose.models.Holding || mongoose.model("Order", OrdersSchema);

module.exports = { OrdersModel };