// Email validation
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Phone validation
export const isValidPhone = (phone) => {
  const phoneRegex = /^(\+\d{1,3}[- ]?)?\d{10}$/;
  return phoneRegex.test(phone.replace(/\s/g, ''));
};

// Password validation
export const isValidPassword = (password) => {
  // Min 8 chars, 1 uppercase, 1 lowercase, 1 number, 1 special char
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  return passwordRegex.test(password);
};

// Get password strength
export const getPasswordStrength = (password) => {
  let strength = 0;
  if (password.length >= 8) strength++;
  if (/[a-z]/.test(password)) strength++;
  if (/[A-Z]/.test(password)) strength++;
  if (/\d/.test(password)) strength++;
  if (/[@$!%*?&]/.test(password)) strength++;
  
  const levels = ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong', 'Very Strong'];
  return levels[strength] || 'Very Weak';
};

// Credit card validation (Luhn algorithm)
export const isValidCreditCard = (cardNumber) => {
  const digits = cardNumber.replace(/\D/g, '');
  let sum = 0;
  let isEven = false;
  
  for (let i = digits.length - 1; i >= 0; i--) {
    let digit = parseInt(digits[i]);
    
    if (isEven) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    
    sum += digit;
    isEven = !isEven;
  }
  
  return sum % 10 === 0;
};

// CVV validation
export const isValidCVV = (cvv) => {
  return /^\d{3,4}$/.test(cvv);
};

// Expiry date validation
export const isValidExpiryDate = (month, year) => {
  const currentDate = new Date();
  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth() + 1;
  
  const expYear = parseInt(year);
  const expMonth = parseInt(month);
  
  if (expYear < currentYear) return false;
  if (expYear === currentYear && expMonth < currentMonth) return false;
  if (expMonth < 1 || expMonth > 12) return false;
  
  return true;
};

// URL validation
export const isValidURL = (url) => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

// Username validation
export const isValidUsername = (username) => {
  // 3-20 alphanumeric chars, can contain underscore and hyphen
  const usernameRegex = /^[a-zA-Z0-9_-]{3,20}$/;
  return usernameRegex.test(username);
};

// Check if string is empty
export const isEmpty = (value) => {
  return !value || value.trim() === '';
};

// Validate address
export const isValidAddress = (address) => {
  return !isEmpty(address.street) && 
         !isEmpty(address.city) && 
         !isEmpty(address.state) && 
         !isEmpty(address.zipCode) &&
         !isEmpty(address.country);
};

// Validate shipping address
export const isValidShippingAddress = (address) => {
  return isValidAddress(address) && 
         !isEmpty(address.firstName) && 
         !isEmpty(address.lastName) &&
         isValidPhone(address.phone);
};

// Validate coupon code
export const isValidCouponCode = (code) => {
  return /^[A-Z0-9]{4,20}$/.test(code);
};

// Validate product quantity
export const isValidQuantity = (quantity) => {
  const num = parseInt(quantity);
  return !isNaN(num) && num > 0 && num <= 999;
};

// Validate price
export const isValidPrice = (price) => {
  const num = parseFloat(price);
  return !isNaN(num) && num >= 0;
};

// Validate rating
export const isValidRating = (rating) => {
  const num = parseFloat(rating);
  return !isNaN(num) && num >= 0 && num <= 5;
};

// Validate review text
export const isValidReview = (text) => {
  return !isEmpty(text) && text.length >= 10 && text.length <= 5000;
};

// Form validation helper
export const validateForm = (formData, rules) => {
  const errors = {};
  
  Object.keys(rules).forEach((field) => {
    const rule = rules[field];
    const value = formData[field];
    
    if (rule.required && isEmpty(value)) {
      errors[field] = `${field} is required`;
    }
    
    if (rule.minLength && value && value.length < rule.minLength) {
      errors[field] = `${field} must be at least ${rule.minLength} characters`;
    }
    
    if (rule.maxLength && value && value.length > rule.maxLength) {
      errors[field] = `${field} must not exceed ${rule.maxLength} characters`;
    }
    
    if (rule.pattern && value && !rule.pattern.test(value)) {
      errors[field] = rule.errorMessage || `${field} is invalid`;
    }
    
    if (rule.custom && value && !rule.custom(value)) {
      errors[field] = rule.errorMessage || `${field} is invalid`;
    }
  });
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

// Check if field has error
export const hasError = (errors, field) => {
  return errors && errors[field];
};

// Get error message
export const getError = (errors, field) => {
  return errors && errors[field] ? errors[field] : '';
};
