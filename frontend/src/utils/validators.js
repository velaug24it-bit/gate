export const validateEmail = (email) => {
  const re = /^\S+@\S+\.\S+$/;
  return re.test(email);
};

export const validatePhone = (phone) => {
  const re = /^[0-9]{10}$/;
  return re.test(phone);
};

export const validatePassword = (password) => {
  return password && password.length >= 6;
};

export const validateRequired = (value) => {
  return value !== null && value !== undefined && value.toString().trim() !== '';
};

export const validateForm = (values, rules) => {
  const errors = {};
  for (const [field, fieldRules] of Object.entries(rules)) {
    for (const rule of fieldRules) {
      if (rule.required && !validateRequired(values[field])) {
        errors[field] = rule.message || `${field} is required`;
        break;
      }
      if (rule.email && values[field] && !validateEmail(values[field])) {
        errors[field] = rule.message || 'Invalid email address';
        break;
      }
      if (rule.phone && values[field] && !validatePhone(values[field])) {
        errors[field] = rule.message || 'Invalid phone number';
        break;
      }
      if (rule.minLength && values[field] && values[field].length < rule.minLength) {
        errors[field] = rule.message || `Must be at least ${rule.minLength} characters`;
        break;
      }
      if (rule.match && values[field] !== values[rule.match]) {
        errors[field] = rule.message || 'Fields do not match';
        break;
      }
    }
  }
  return errors;
};
