export interface ValidationRule {
  test: (value: any) => boolean;
  message: string;
}

export interface ValidationRules {
  [key: string]: ValidationRule[];
}

export interface ValidationErrors {
  [key: string]: string | undefined;
}

function validateField(value: any, rules: ValidationRule[]): string | undefined {
  for (const rule of rules) {
    if (!rule.test(value)) {
      return rule.message;
    }
  }
  return undefined;
}

export function validateForm(values: any, rules: ValidationRules): ValidationErrors {
  const errors: ValidationErrors = {};
  
  for (const [field, fieldRules] of Object.entries(rules)) {
    const error = validateField(values[field], fieldRules);
    if (error) {
      errors[field] = error;
    }
  }
  
  return errors;
}

// Predefined validation rules
export const rules = {
  required: (message = 'Dit veld is verplicht'): ValidationRule => ({
    test: (value) => {
      if (typeof value === 'string') return value.trim().length > 0;
      if (typeof value === 'number') return true;
      return value != null;
    },
    message
  }),
  
  email: (message = 'Voer een geldig e-mailadres in'): ValidationRule => ({
    test: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
    message
  }),
  
  minLength: (length: number, message = `Minimaal ${length} karakters`): ValidationRule => ({
    test: (value) => String(value).length >= length,
    message
  }),
  
  number: (message = 'Voer een geldig nummer in'): ValidationRule => ({
    test: (value) => !isNaN(Number(value)),
    message
  }),
  
  min: (min: number, message = `Minimale waarde is ${min}`): ValidationRule => ({
    test: (value) => Number(value) >= min,
    message
  }),
  
  max: (max: number, message = `Maximale waarde is ${max}`): ValidationRule => ({
    test: (value) => Number(value) <= max,
    message
  }),
  
  licensePlate: (message = 'Voer een geldig kenteken in'): ValidationRule => ({
    test: (value) => /^[A-Z0-9-]{6,8}$/.test(value.toUpperCase()),
    message
  })
};