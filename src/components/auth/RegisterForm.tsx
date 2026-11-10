export function RegisterForm() {
  return (
    <div className="auth-form-container ">
    <form>
      <div className="form-group mb-4">
        <label htmlFor="name">Full name</label>
        <input type="text" id="name" name="name" placeholder="First Last" required />
      </div>
      <div className="form-group mb-4">
        <label htmlFor="email">Email</label>
        <input type="email" id="email" name="email" placeholder="example@stud.noroff.no" required />
      </div>
      <div className="form-group mb-4">
        <label htmlFor="password">Password</label>
        <input type="password" id="password" name="password" placeholder="Enter your password" required />
      </div>
      <div className="form-group mb-4">
        <label htmlFor="confirmPassword">Confirm Password</label>
        <input type="password" id="confirmPassword" name="confirmPassword" placeholder="Confirm your password" required />
      </div>
      <fieldset className="account-type mb-4">
        <legend>Account type</legend>
        <div className="account-type__options d-flex flex-wrap gap-3">
          <div className="account-type__option">
            <input
              type="radio"
              className="btn-check"
              id="customer"
              name="venueManager"
              value="false"
              defaultChecked
            />
            <label htmlFor="customer" className="account-type__label">
              Customer
            </label>
          </div>
          <div className="account-type__option">
            <input
              type="radio"
              className="btn-check"
              id="venueManager"
              name="venueManager"
              value="true"
            />
            <label htmlFor="venueManager" className="account-type__label">
              Venue manager
            </label>
          </div>
        </div>
      </fieldset>
      <p className="account-type__terms mb-4">
        By creating an account, you agree to our Terms of service and Privacy policy.
      </p>
      <div className="text-center mb-4">
        <button type="submit" className="primary-accent-btn">Create Account</button>
      </div>
    </form>
    </div>
  );
}

export default RegisterForm;