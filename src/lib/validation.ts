/** Form validation utilities for contact and inquiry forms */

export interface ValidationResult {
  isValid: boolean;
  error?: string;
}

/** Validate email format */
export function validateEmail(email: string): ValidationResult {
  if (!email || typeof email !== 'string') {
    return { isValid: false, error: 'Email is required.' };
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.trim())) {
    return { isValid: false, error: 'Please enter a valid email address.' };
  }
  return { isValid: true };
}

/** Validate name/organization field */
export function validateName(name: string): ValidationResult {
  if (!name || typeof name !== 'string') {
    return { isValid: false, error: 'Name is required.' };
  }
  if (name.trim().length < 2) {
    return { isValid: false, error: 'Name must be at least 2 characters.' };
  }
  if (name.trim().length > 150) {
    return { isValid: false, error: 'Name must be under 150 characters.' };
  }
  return { isValid: true };
}

/** Validate phone number (optional but if provided, must be reasonable) */
export function validatePhone(phone: string): ValidationResult {
  if (!phone || phone.trim() === '') {
    return { isValid: true }; // Phone is optional
  }
  const phoneRegex = /^[+]?[\d\s\-().]{7,20}$/;
  if (!phoneRegex.test(phone.trim())) {
    return { isValid: false, error: 'Please enter a valid phone number.' };
  }
  return { isValid: true };
}

/** Validate message content */
export function validateMessage(message: string): ValidationResult {
  if (!message || typeof message !== 'string') {
    return { isValid: false, error: 'Message is required.' };
  }
  if (message.trim().length < 5) {
    return { isValid: false, error: 'Message must be at least 5 characters.' };
  }
  if (message.trim().length > 2000) {
    return { isValid: false, error: 'Message must be under 2000 characters.' };
  }
  return { isValid: true };
}

/** Validate the entire contact form */
export function validateContactForm(data: {
  name: string;
  email: string;
  phone?: string;
  message: string;
}): { isValid: boolean; errors: Record<string, string> } {
  const errors: Record<string, string> = {};

  const nameResult = validateName(data.name);
  if (!nameResult.isValid && nameResult.error) {
    errors.name = nameResult.error;
  }

  const emailResult = validateEmail(data.email);
  if (!emailResult.isValid && emailResult.error) {
    errors.email = emailResult.error;
  }

  if (data.phone) {
    const phoneResult = validatePhone(data.phone);
    if (!phoneResult.isValid && phoneResult.error) {
      errors.phone = phoneResult.error;
    }
  }

  const messageResult = validateMessage(data.message);
  if (!messageResult.isValid && messageResult.error) {
    errors.message = messageResult.error;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

/** Sanitize user input to prevent XSS */
export function sanitizeInput(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;');
}
