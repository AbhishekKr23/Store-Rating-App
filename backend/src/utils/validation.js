const validateUser = ({
  name,
  email,
  address,
  password
}) => {

  if (
    !name ||
    name.length < 20 ||
    name.length > 60
  ) {
    return "Name must be between 20 and 60 characters";
  }

  const emailRegex =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email)) {
    return "Invalid email";
  }

  if (
    !address ||
    address.length > 400
  ) {
    return "Address cannot exceed 400 characters";
  }

  const passwordRegex =
    /^(?=.*[A-Z])(?=.*[!@#$%^&*]).{8,16}$/;

  if (!passwordRegex.test(password)) {
    return "Password must be 8-16 characters with one uppercase and one special character";
  }

  return null;
};

const validatePassword = (password) => {
  const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*]).{8,16}$/;

  if (!passwordRegex.test(password)) {
    return "Password must be 8-16 characters with one uppercase and one special character";
  }

  return null;
};

module.exports = {
  validateUser,
  validatePassword,
};