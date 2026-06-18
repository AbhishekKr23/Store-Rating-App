export const validateName = (name) => {
  if (!name || name.length < 20 || name.length > 60) {
    return "Name must be between 20 and 60 characters";
  }
  return null;
};

export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return "Invalid email address";
  }
  return null;
};

export const validateAddress = (address) => {
  if (!address || address.length > 400) {
    return "Address is required and cannot exceed 400 characters";
  }
  return null;
};

export const validatePassword = (password) => {
  const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*]).{8,16}$/;
  if (!passwordRegex.test(password)) {
    return "Password must be 8-16 characters with one uppercase and one special character";
  }
  return null;
};

export const validateUserForm = ({ name, email, address, password }) => {
  return (
    validateName(name) ||
    validateEmail(email) ||
    validateAddress(address) ||
    validatePassword(password)
  );
};
