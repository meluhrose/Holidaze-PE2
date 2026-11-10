export function LoginForm() {
  return (
    <form className="auth-form-container">
      <div className="form-group mb-4">
        <label htmlFor="email">Email</label>
        <input type="email" id="email" name="email" placeholder="example@stud.noroff.no" required />
      </div>
      <div className="form-group mb-4">
        <label htmlFor="password">Password</label>
        <input type="password" id="password" name="password" placeholder="Enter your password" required />
      </div>
      <div className="text-center mb-4">
        <button type="submit" className="primary-accent-btn">Login</button>
      </div>
    </form>
  );
}

export default LoginForm;