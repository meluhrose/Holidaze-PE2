import { useState } from "react";
import { DateRange } from "react-date-range";
import type { Range, RangeKeyDict } from "react-date-range";
import { format } from "date-fns";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";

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
  onClear,
}: SearchBarProps) {
  const [showCalendar, setShowCalendar] = useState(false);

  const handleClear = () => {
    onSearchChange({
      location: "",
      checkIn: null,
      checkOut: null,
      guests: "",
    });

    setShowCalendar(false);

    if (onClear) {
      onClear();
    }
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

    return `${format(searchParams.checkIn, "MMM dd")} - ${format(
      searchParams.checkOut,
      "MMM dd",
    )}`;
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
        <i className="bi bi-geo-alt home-search__icon" aria-hidden="true" />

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

      <div className="home-search__field position-relative">
        <i className="bi bi-calendar3 home-search__icon" aria-hidden="true" />

        <label htmlFor="home-dates">
          <span className="home-search__label">When</span>
          <input
            id="home-dates"
            type="text"
            className="home-search__date-input"
            placeholder="Check in - Check out"
            value={formatDateDisplay()}
            readOnly
            onClick={() => setShowCalendar(!showCalendar)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                setShowCalendar(!showCalendar);
              }
            }}
          />
        </label>

        {showCalendar && (
          <div className="home-search__calendar position-absolute top-100 start-0 mt-2">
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
        <i className="bi bi-people home-search__icon" aria-hidden="true" />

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

      {/* Search actions */}
      <div className="home-search__actions d-flex flex-column flex-md-row align-items-center gap-2">
        <button
          type="submit"
          className="home-search__submit"
          aria-label="Search venues"
        >
          <i className="bi bi-search" aria-hidden="true" />
        </button>

        <button
          type="button"
          className="home-search__submit home-search__clear"
          aria-label="Clear dates"
          onClick={handleClear}
          disabled={
            !searchParams.location &&
            !searchParams.checkIn &&
            !searchParams.checkOut &&
            !searchParams.guests
          }
        >
          <i className="bi bi-x-lg" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
