import User from "../models/User.js";
import Counter from "../models/Counter.js";
import Token from "../models/Token.js";
import bcrypt from "bcryptjs";

export const getDashboardStats = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const [
      totalStudents,
      totalStaff,
      totalCounters,
      todayTokens,
      waitingTokens,
      servingTokens,
    ] = await Promise.all([
      User.countDocuments({ role: "student" }),
      User.countDocuments({ role: "staff" }),
      Counter.countDocuments(),
      Token.countDocuments({
        createdAt: {
          $gte: today,
          $lt: tomorrow,
        },
      }),
      Token.countDocuments({ status: "Waiting" }),
      Token.countDocuments({ status: "Serving" }),
    ]);

    res.status(200).json({
      success: true,
      stats: {
        totalStudents,
        totalStaff,
        totalCounters,
        todayTokens,
        waitingTokens,
        servingTokens,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch dashboard statistics",
    });
  }
};
export const getAllStaff = async (req, res) => {
  try {
    const staff = await User.find({ role: "staff" })
      .select("-password")
      .populate("assignedCounter", "name prefix status")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      staff,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to get staff",
    });
  }
};

// Create Staff
export const createStaff = async (req, res) => {
  try {
    const { name, email, password, counterId } = req.body;

    if (!name || !email || !password || !counterId) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "Email already registered",
      });
    }

    const counter = await Counter.findById(counterId);

    if (!counter) {
      return res.status(404).json({
        message: "Counter not found",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const staff = await User.create({
      name,
      email,
      password: hashedPassword,
      role: "staff",
      assignedCounter: counterId,
    });

    res.status(201).json({
      success: true,
      message: "Staff created successfully",
      staff: {
        id: staff._id,
        name: staff.name,
        email: staff.email,
        role: staff.role,
        assignedCounter: staff.assignedCounter,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create staff",
    });
  }
};

// Assign / Change Staff Counter
export const assignStaffCounter = async (req, res) => {
  try {
    const { counterId } = req.body;

    const staff = await User.findOne({
      _id: req.params.id,
      role: "staff",
    });

    if (!staff) {
      return res.status(404).json({
        message: "Staff not found",
      });
    }

    const counter = await Counter.findById(counterId);

    if (!counter) {
      return res.status(404).json({
        message: "Counter not found",
      });
    }

    staff.assignedCounter = counterId;
    await staff.save();

    res.status(200).json({
      success: true,
      message: "Staff counter assigned successfully",
      staff,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to assign counter",
    });
  }
};
// Admin Queue Monitor
export const getQueueMonitor = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const todayFilter = {
      createdAt: {
        $gte: today,
        $lt: tomorrow,
      },
    };

    const [
      waitingTokens,
      servingTokens,
      completedTokens,
      skippedTokens,
      activeTokens,
      recentHistory,
    ] = await Promise.all([
      Token.countDocuments({
        ...todayFilter,
        status: "Waiting",
      }),

      Token.countDocuments({
        ...todayFilter,
        status: "Serving",
      }),

      Token.countDocuments({
        ...todayFilter,
        status: "Completed",
      }),

      Token.countDocuments({
        ...todayFilter,
        status: "Skipped",
      }),

      Token.find({
        status: { $in: ["Waiting", "Serving"] },
      })
        .populate("user", "name email")
        .populate("counter", "name prefix")
        .sort({ createdAt: 1 }),

      Token.find({
        ...todayFilter,
        status: { $in: ["Completed", "Skipped"] },
      })
        .populate("user", "name email")
        .populate("counter", "name prefix")
        .sort({ updatedAt: -1 })
        .limit(50),
    ]);

    res.status(200).json({
      success: true,
      stats: {
        waitingTokens,
        servingTokens,
        completedTokens,
        skippedTokens,
      },
      activeTokens,
      recentHistory,
    });
  } catch (error) {
    console.log("Queue Monitor Error:", error);

    res.status(500).json({
      message: "Failed to fetch queue monitor data",
    });
  }
};