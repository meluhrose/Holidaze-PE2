import { useState } from "react";
import { DateRange } from "react-date-range";
import type { Range, RangeKeyDict } from "react-date-range";
import { format } from "date-fns";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";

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

export interface SearchParams {
  location: string;
  checkIn: Date | null;
  checkOut: Date | null;
  guests: string;
}

interface SearchBarProps {
  searchParams: SearchParams;
  onSearchChange: (params: SearchParams) => void;
  onSearch: () => void;
  onClear?: () => void;
}

export default function HomeSearch({
  searchParams,
  onSearchChange,
  onSearch,
}: SearchBarProps) {
  const [showCalendar, setShowCalendar] = useState(false);

  const handleClear = () => {
    onSearchChange({
      ...searchParams,
      checkIn: null,
      checkOut: null,
    });

    setShowCalendar(false);
  };

  const handleDateRangeChange = (ranges: Range) => {
    onSearchChange({
      ...searchParams,
      checkIn: ranges.startDate || null,
      checkOut: ranges.endDate || null,
    });
  };

  const handleChange = (
    field: Exclude<keyof SearchParams, "checkIn" | "checkOut">,
    value: string,
  ) => {
    onSearchChange({
      ...searchParams,
      [field]: value,
    });
  };

  const dateRange: Range = {
    startDate: searchParams.checkIn || new Date(),
    endDate: searchParams.checkOut || new Date(),
    key: "selection",
  };

  const formatDateDisplay = () => {
    if (!searchParams.checkIn || !searchParams.checkOut) {
      return "Check in - Check out";
    }
    return `${format(searchParams.checkIn, "MMM dd")} - ${format(searchParams.checkOut, "MMM dd")}`;
  };

  return (
    <form
      className="home-search"
      onSubmit={(event) => {
        event.preventDefault();
        setShowCalendar(false);
        onSearch();
      }}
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
            type="search"
            placeholder="Search venues"
            value={searchParams.location}
            onChange={(e) => handleChange("location", e.target.value)}
          />
        </label>
      </div>

      <div className="home-search__field" style={{ position: "relative" }}>
        <span className="home-search__icon" aria-hidden="true">
          <svg {...iconProps}>
            <rect x="4" y="5" width="16" height="15" rx="2" />
            <path d="M8 3v4M16 3v4M4 10h16" />
          </svg>
        </span>

        <label htmlFor="home-dates">
          <span className="home-search__label">When</span>
          <input
            id="home-dates"
            type="text"
            placeholder="Check in - Check out"
            value={formatDateDisplay()}
            readOnly
            onClick={() => setShowCalendar(!showCalendar)}
            style={{ cursor: "pointer" }}
          />
        </label>

        {showCalendar && (
          <div
            style={{
              position: "absolute",
              top: "100%",
              left: 0,
              zIndex: 1000,
              marginTop: "8px",
            }}
          >
            <DateRange
              ranges={[dateRange]}
              onChange={(item: RangeKeyDict) =>
                handleDateRangeChange(item.selection)
              }
              minDate={new Date()}
            />
          </div>
        )}
      </div>

      <div className="home-search__field">
        <span className="home-search__icon" aria-hidden="true">
          <svg {...iconProps}>
            <circle cx="9" cy="8" r="3" />
            <path d="M3 20a6 6 0 0 1 12 0M16 5.5a3 3 0 0 1 0 5.5M18 14.5a6 6 0 0 1 3 5.5" />
          </svg>
        </span>

        <label htmlFor="home-guests">
          <span className="home-search__label">Guests</span>
          <input
            id="home-guests"
            type="number"
            min="1"
            placeholder="Number of guests"
            value={searchParams.guests}
            onChange={(e) => handleChange("guests", e.target.value)}
          />
        </label>
      </div>

      <button type="submit" className="home-search__submit" aria-label="Search">
        <svg {...iconProps} width={20} height={20} strokeWidth={2}>
          <circle cx="11" cy="11" r="6" />
          <path d="m20 20-4.2-4.2" />
        </svg>
      </button>

      <button
        type="button"
        className="home-search__submit"
        aria-label="Clear dates"
        onClick={handleClear}
        style={{
          marginLeft: "8px",
          backgroundColor: "#ccc",
          color: "#333",
        }}
      >
        ✕
      </button>
    </form>
  );
}
