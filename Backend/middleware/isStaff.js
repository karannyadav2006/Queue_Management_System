const isStaff = (req, res, next) => {
  if (req.user.role !== "staff") {
    return res.status(403).json({
      message: "Only staff can access this route",
    });
  }

  if (!req.user.assignedCounter) {
    return res.status(400).json({
      message: "No counter assigned to this staff",
    });
  }

  next();
};

export default isStaff;