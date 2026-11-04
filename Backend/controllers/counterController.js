import Counter from "../models/Counter.js";

// Get All Counters
// Students ko bhi counters dekhne ki permission rahegi.
export const getCounters = async (req, res) => {
  try {
    const counters = await Counter.find().sort({ createdAt: -1 });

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
    const { name, description, prefix } = req.body;

    if (!name || !description || !prefix) {
      return res.status(400).json({
        message: "Name, description and prefix are required",
      });
    }

    const counter = await Counter.create({
      name,
      description,
      prefix: prefix.toUpperCase(),
    });

    res.status(201).json({
      success: true,
      message: "Counter created successfully",
      counter,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        message: "This counter prefix already exists",
      });
    }

    res.status(500).json({
      message: "Failed to create counter",
    });
  }
};

// Update Counter Details
export const updateCounter = async (req, res) => {
  try {
    const { name, description, prefix } = req.body;

    const counter = await Counter.findByIdAndUpdate(
      req.params.id,
      {
        name,
        description,
        prefix: prefix?.toUpperCase(),
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!counter) {
      return res.status(404).json({
        message: "Counter not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Counter updated successfully",
      counter,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        message: "This counter prefix already exists",
      });
    }

    res.status(500).json({
      message: "Failed to update counter",
    });
  }
};

// Open / Close Counter
export const updateCounterStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!["Open", "Closed"].includes(status)) {
      return res.status(400).json({
        message: "Status must be Open or Closed",
      });
    }

    const counter = await Counter.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!counter) {
      return res.status(404).json({
        message: "Counter not found",
      });
    }

    res.status(200).json({
      success: true,
      message: `Counter ${status.toLowerCase()} successfully`,
      counter,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update counter status",
    });
  }
};