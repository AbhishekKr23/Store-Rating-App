const requestValidator = (requiredFields = []) => {
  return (req, res, next) => {
    const missing = [];

    requiredFields.forEach((f) => {
      if (req.body[f] === undefined || req.body[f] === null || req.body[f] === "") {
        missing.push(f);
      }
    });

    if (missing.length > 0) {
      return res.status(400).json({ message: `Missing fields: ${missing.join(", ")}` });
    }

    next();
  };
};

module.exports = requestValidator;
