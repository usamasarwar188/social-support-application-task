// useFormPersist: Persist and restore form state to localStorage
// Usage: const [form, setForm] = useFormPersist('formKey', initialValue)
import { useState, useEffect } from "react";

export default function useFormPersist(key, initialValue) {
  const [value, setValue] = useState(() => {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : initialValue;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}
