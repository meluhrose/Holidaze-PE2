
const iconProps = {
  viewBox: "0 0 24 24",
  width: 18,
  height: 18,
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export default function HomeSearch() {
  return (
    <form
      className="home-search"
      onSubmit={(event) => event.preventDefault()}
    >
      <div className="home-search__field">
        <span className="home-search__icon" aria-hidden="true">
          <svg {...iconProps}>
            <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11Z" />
            <circle cx="12" cy="10" r="2.5" />
          </svg>
        </span>

        <label htmlFor="home-where">
          <span className="home-search__label">Where</span>
          <input
            id="home-where"
            type="text"
            placeholder="Explore destinations"
          />
        </label>
      </div>

      <div className="home-search__field">
        <span className="home-search__icon" aria-hidden="true">
          <svg {...iconProps}>
            <rect x="4" y="5" width="16" height="15" rx="2" />
            <path d="M8 3v4M16 3v4M4 10h16" />
          </svg>
        </span>

        <label htmlFor="home-when">
          <span className="home-search__label">When</span>
          <input
            id="home-when"
            type="text"
            placeholder="Add your dates"
          />
        </label>
      </div>

      <div className="home-search__field">
        <span className="home-search__icon" aria-hidden="true">
          <svg {...iconProps}>
            <circle cx="9" cy="8" r="3" />
            <path d="M3 20a6 6 0 0 1 12 0M16 5.5a3 3 0 0 1 0 5.5M18 14.5a6 6 0 0 1 3 5.5" />
          </svg>
        </span>

        <label htmlFor="home-who">
          <span className="home-search__label">Who</span>
          <input
            id="home-who"
            type="text"
            placeholder="2 guests"
          />
        </label>
      </div>

      <button
        type="submit"
        className="home-search__submit"
        aria-label="Search"
      >
        <svg
          {...iconProps}
          width={20}
          height={20}
          strokeWidth={2}
        >
          <circle cx="11" cy="11" r="6" />
          <path d="m20 20-4.2-4.2" />
        </svg>
      </button>
    </form>
  );
}
