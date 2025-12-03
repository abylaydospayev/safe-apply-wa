import { useState } from 'react';
import type { ZodSchema } from 'zod';

/**
 * Generic hook to connect Zod validation to React forms.
 * - Keeps data and errors in sync
 * - Clears field-level errors as the user edits
 */
export function useFormValidation<T>(schema: ZodSchema<T>, initialData: T) {
  const [data, setData] = useState<T>(initialData);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (field: keyof T, value: unknown) => {
    setData((prev) => ({ ...prev, [field]: value }));

    // Clear error for this field immediately when user types
    if (errors[field as string]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field as string];
        return next;
      });
    }
  };

  const validate = (): boolean => {
    const result = schema.safeParse(data);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.issues.forEach((issue) => {
        const key = issue.path[0];
        if (typeof key === 'string') {
          fieldErrors[key] = issue.message;
        }
      });
      setErrors(fieldErrors);
      return false;
    }
    return true;
  };

  return { data, errors, handleChange, validate, setData, setErrors };
}


