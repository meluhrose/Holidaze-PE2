interface AuthErrorProps {
  error?: string;
}

export default function AuthError({ error }: AuthErrorProps) {
  if (!error) return null;

  return (
    <div
      className="alert alert-danger text-center small py-2 mb-3"
      role="alert"
    >
      {error}
    </div>
  );
}
