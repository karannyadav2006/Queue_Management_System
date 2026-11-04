import Token from "../models/Token.js";

// Get Staff Queue
export const getStaffQueue = async (req, res) => {
  try {
    const counterId = req.user.assignedCounter;

    const tokens = await Token.find({
      counter: counterId,
      status: { $in: ["Waiting", "Serving"] },
    })
      .populate("user", "name email")
      .sort({ createdAt: 1 });

    res.status(200).json({
      success: true,
      tokens,
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to get queue",
    });
  }
};

// Call Next Student
export const callNext = async (req, res) => {
  try {
    const counterId = req.user.assignedCounter;

    const servingToken = await Token.findOne({
      counter: counterId,
      status: "Serving",
    });

    if (servingToken) {
      return res.status(400).json({
        message: "Complete or skip the current token first",
      });
    }

    const nextToken = await Token.findOneAndUpdate(
      {
        counter: counterId,
        status: "Waiting",
      },
      {
        status: "Serving",
      },
      {
        sort: { createdAt: 1 },
        new: true,
      }
    );

    if (!nextToken) {
      return res.status(404).json({
        message: "No waiting students",
      });
    }

    res.status(200).json({
      message: "Next student called successfully",
      token: nextToken,
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to call next student",
    });
  }
};

// Complete Current Token
export const completeToken = async (req, res) => {
  try {
    const token = await Token.findOneAndUpdate(
      {
        counter: req.user.assignedCounter,
        status: "Serving",
      },
      {
        status: "Completed",
      },
      {
        new: true,
      }
    );

    if (!token) {
      return res.status(404).json({
        message: "No serving token found",
      });
    }

    res.status(200).json({
      message: "Token completed successfully",
      token,
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to complete token",
    });
  }
};

// Skip Current Token
export const skipToken = async (req, res) => {
  try {
    const token = await Token.findOneAndUpdate(
      {
        counter: req.user.assignedCounter,
        status: "Serving",
      },
      {
        status: "Skipped",
      },
      {
        new: true,
      }
    );

    if (!token) {
      return res.status(404).json({
        message: "No serving token found",
      });
    }

    res.status(200).json({
      message: "Token skipped successfully",
      token,
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to skip token",
    });
  }
};