// Data models for AI Legal Advisor

// User schema
export const userSchema = {
  username: '',
  email: '',
  password: ''
};

// Chat message schema
export const messageSchema = {
  id: '',
  role: '', // 'user' or 'assistant'
  content: '',
  timestamp: ''
};

// Validation functions
export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const validatePassword = (password) => {
  // At least 8 characters, 1 uppercase, 1 lowercase, 1 number, 1 symbol
  const minLength = password.length >= 8;
  const hasUppercase = /[A-Z]/.test(password);
  const hasLowercase = /[a-z]/.test(password);
  const hasNumber = /\d/.test(password);
  const hasSymbol = /[!@#$%^&*(),.?":{}|<>]/.test(password);
  
  return {
    valid: minLength && hasUppercase && hasLowercase && hasNumber && hasSymbol,
    minLength,
    hasUppercase,
    hasLowercase,
    hasNumber,
    hasSymbol
  };
};

export const validateUsername = (username) => {
  return username.length >= 3;
};
