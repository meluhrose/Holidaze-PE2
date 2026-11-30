import type {
  LoginFormData,
  LoginValidationErrors,
  RegisterFormData,
  RegisterValidationErrors,
} from "../types/auth";

function validateEmail(email: string): string | undefined {
  if (!email.trim()) {
    return "Email is required.";
  }

  if (!/^[^\s@]+@stud\.noroff\.no$/i.test(email.trim())) {
    return "Use a valid @stud.noroff.no email address.";
  }
}

function validatePassword(password: string): string | undefined {
  if (!password) {
    return "Password is required.";
  }

  if (password.length < 8) {
    return "Password must contain at least 8 characters.";
  }
}

// Login validation
export function validateLogin(details: LoginFormData): LoginValidationErrors {
  const errors: LoginValidationErrors = {};

  const emailError = validateEmail(details.email);
  const passwordError = validatePassword(details.password);

  if (emailError) {
    errors.email = emailError;
  }

  if (passwordError) {
    errors.password = passwordError;
  }

  return errors;
}

// Registration validation
export function validateRegistration(
  details: RegisterFormData,
): RegisterValidationErrors {
  const errors: RegisterValidationErrors = validateLogin(details);

  const name = details.name.trim();

  if (!name) {
    errors.name = "Username is required.";
  } else if (name.length < 3) {
    errors.name = "Username must contain at least 3 characters.";
  } else if (!/^[A-Za-z0-9_]+$/.test(name)) {
    errors.name = "Use letters, numbers, and underscores only.";
  }

  // Confirm password validation
  if (!details.confirmPassword) {
    errors.confirmPassword = "Please confirm your password.";
  } else if (details.password !== details.confirmPassword) {
    errors.confirmPassword = "Passwords do not match.";
  }

  return errors;
}
