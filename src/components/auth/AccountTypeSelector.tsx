interface AccountTypeSelectorProps {
  venueManager: boolean;
  onChange: (value: boolean) => void;
  disabled?: boolean;
}

export default function AccountTypeSelector({
  venueManager,
  onChange,
  disabled,
}: AccountTypeSelectorProps) {
  return (
    <fieldset className="account-type mb-4 p-0 border-0" disabled={disabled}>
      <legend className="float-none w-auto fw-semibold">Account type</legend>

      <div className="account-type__options d-flex flex-wrap gap-3">
        <div className="account-type__option">
          <input
            type="radio"
            className="btn-check"
            id="customer"
            name="venueManager"
            value="false"
            checked={!venueManager}
            onChange={() => onChange(false)}
          />

          <label
            htmlFor="customer"
            className="account-type__label d-flex align-items-center fw-semibold text-nowrap"
          >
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
            checked={venueManager}
            onChange={() => onChange(true)}
          />

          <label
            htmlFor="venueManager"
            className="account-type__label d-flex align-items-center fw-semibold text-nowrap"
          >
            Venue manager
          </label>
        </div>
      </div>
    </fieldset>
  );
}
