const mongoose = require("mongoose");
const { HoldingsSchema } = require("../schemas/HoldingsSchemas");

// Prevent OverwriteModelError by checking if model already exists
const HoldingsModel =
  mongoose.models.Holding || mongoose.model("Holding", HoldingsSchema);

module.exports = { HoldingsModel };
