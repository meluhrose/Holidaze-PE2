import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../api/auth";
import { useAuth } from "../context/AuthContext";
import { validateLogin } from "../utils/authValidation";

import type { LoginFormData, LoginValidationErrors } from "../types/auth";

const initialFormData: LoginFormData = {
  email: "",
  password: "",
};

export function useLogin() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState<LoginFormData>(initialFormData);

  const [validationErrors, setValidationErrors] =
    useState<LoginValidationErrors>({});

  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Update form fields and clear validation errors
  function updateField(field: keyof LoginFormData, value: string) {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));

    setValidationErrors((previous) => {
      const errors = { ...previous };

      delete errors[field];

      return errors;
    });

    setError("");
  }

  // Handle login
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isLoading) return;

    setError("");

    const errors = validateLogin(formData);

    setValidationErrors(errors);

    if (Object.keys(errors).length > 0) return;

    try {
      setIsLoading(true);

      const { accessToken, ...userData } = await loginUser({
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
      });

      await login(userData, accessToken);

      navigate(
        userData.venueManager ? "/managerdashboard" : "/customerdashboard",
        { replace: true },
      );
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "An unexpected error occurred.",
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
    updateField,
    handleSubmit,
  };
}
