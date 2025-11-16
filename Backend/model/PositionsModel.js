const mongoose = require("mongoose");
const { PositionsSchema } = require("../schemas/PositionsSchema");

// Prevent OverwriteModelError by checking if model already exists
const PositionsModel =
  mongoose.models.Position || mongoose.model("Position",  PositionsSchema);

module.exports = { PositionsModel};