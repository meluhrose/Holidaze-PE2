interface AuthErrorProps {
  error?: string;
}

export default function AuthError({ error }: AuthErrorProps) {
  if (!error) return null;

  return (
    <div className="invalid-feedback d-block text-center mb-3" role="alert">
      {error}
    </div>
  );
}
