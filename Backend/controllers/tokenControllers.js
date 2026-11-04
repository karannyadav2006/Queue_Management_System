import Counter from "../models/Counter.js";
import Token from "../models/Token.js";

export const generateToken = async (req, res) => {
  try {
    const { counterId } = req.params;

    // Check counter
    const counter = await Counter.findById(counterId);

    if (!counter) {
      return res.status(404).json({
        message: "Counter not found",
      });
    }

    if (counter.status !== "Open") {
      return res.status(400).json({
        message: "Counter is closed",
      });
    }

    // Check existing active token
    const existingToken = await Token.findOne({
      user: req.user._id,
      counter: counterId,
      status: { $in: ["Waiting", "Serving"] },
    });

    if (existingToken) {
      return res.status(400).json({
        message: `You already have an active token: ${existingToken.tokenNumber}`,
        token: existingToken,
      });
    }

    // Increase counter number
    const updatedCounter = await Counter.findOneAndUpdate(
      {
        _id: counterId,
        status: "Open",
      },
      {
        $inc: { nextTokenNumber: 1 },
      },
      {
        new: false,
      }
    );

    if (!updatedCounter) {
      return res.status(400).json({
        message: "Counter is closed",
      });
    }

    // Generate token number
    const tokenNumber =
      updatedCounter.prefix +
      String(updatedCounter.nextTokenNumber).padStart(3, "0");

    // Save token
    const token = await Token.create({
      user: req.user._id,
      counter: counterId,
      tokenNumber,
    });

    res.status(201).json({
      success: true,
      message: "Token generated successfully",
      token,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Token generation failed",
    });
  }
};

// Get My Queue
export const getMyQueue = async (req, res) => {
  try {
    // Current student ke tokens find karo
    const tokens = await Token.find({
  user: req.user._id,
  status: { $in: ["Waiting", "Serving"] },
})
  .populate("counter", "name prefix")
  .sort({ createdAt: -1 });

    // Har token ki waiting position calculate karo
    const myTokens = await Promise.all(
      tokens.map(async (token) => {
        let position = 0;

        if (token.status === "Waiting") {
          position = await Token.countDocuments({
            counter: token.counter._id,
            status: "Waiting",
            createdAt: { $lt: token.createdAt },
          });
        }

        // Current serving token
        const servingToken = await Token.findOne({
          counter: token.counter._id,
          status: "Serving",
        });

        return {
          ...token.toObject(),
          position: token.status === "Waiting" ? position + 1 : 0,
          servingToken: servingToken?.tokenNumber || null,
        };
      })
    );

    res.status(200).json({
      success: true,
      tokens: myTokens,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Failed to get queue",
    });
  }
};