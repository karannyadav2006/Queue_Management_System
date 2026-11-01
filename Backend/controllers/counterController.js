import Counter from "../models/Counter.js";

// Get All Counters
export const getCounters = async (req, res) => {
  try {
    const counters = await Counter.find();

    res.status(200).json({
      success: true,
      counters,
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to get counters",
    });
  }
};

// Create Counter
export const createCounter = async (req, res) => {
  try {
    const { name, description } = req.body;

    const counter = await Counter.create({
      name,
      description,
    });

    res.status(201).json({
      success: true,
      message: "Counter created successfully",
      counter,
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to create counter",
    });
  }
};