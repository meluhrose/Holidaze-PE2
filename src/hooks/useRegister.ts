import { useEffect, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../api/auth";
import { validateRegistration } from "../utils/authValidation";

import type { RegisterFormData, RegisterValidationErrors } from "../types/auth";

const initialFormData: RegisterFormData = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
  venueManager: false,
};

export function useRegister() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState<RegisterFormData>(initialFormData);

  const [validationErrors, setValidationErrors] =
    useState<RegisterValidationErrors>({});

  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isRegistered, setIsRegistered] = useState(false);

  useEffect(() => {
    if (!isRegistered) return;

    const timeout = window.setTimeout(
      () => navigate("/login", { replace: true }),
      2000,
    );

    return () => window.clearTimeout(timeout);
  }, [isRegistered, navigate]);

  function updateField<K extends keyof RegisterFormData>(
    field: K,
    value: RegisterFormData[K],
  ) {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));

    setValidationErrors((previous) => {
      const errors = { ...previous };

      if (field !== "venueManager") {
        delete errors[field as keyof RegisterValidationErrors];
      }

      if (field === "password") {
        delete errors.confirmPassword;
      }

      return errors;
    });

    setError("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isLoading || isRegistered) return;

    setError("");

    const errors = validateRegistration(formData);

    setValidationErrors(errors);

    if (Object.keys(errors).length > 0) return;

    try {
      setIsLoading(true);

      await registerUser({
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
        venueManager: formData.venueManager,
      });

      setIsRegistered(true);
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "An unexpected error occurred.";

      setError(
        message.toLowerCase().includes("profile already exists")
          ? "The username or email is already in use. Please try a different username or sign in."
          : message,
      );
    } finally {
      setIsLoading(false);
    }
  }

  return {
    formData,
    validationErrors,
    error,
    isLoading,
    isRegistered,
    updateField,
    handleSubmit,
  };
}
