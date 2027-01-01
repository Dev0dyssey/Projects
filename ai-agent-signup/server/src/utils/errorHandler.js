module.exports = (err, req, res, next) => {
  if (res.headersSent) return next(err);
  console.error("Signup request failed", err.name);
  res.status(500).json({ message: "Internal Server Error" });
};
