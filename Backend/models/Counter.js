import mongoose from "mongoose";

const counterSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      required: true,
    },
      prefix: {
      type: String,
      required: true,
      unique: true,
    },
    nextTokenNumber: {
  type: Number,
  default: 1,
},

    status: {
      type: String,
      default: "Open",
    },
  },
  { timestamps: true }
);

const Counter = mongoose.model("Counter", counterSchema);

export default Counter;