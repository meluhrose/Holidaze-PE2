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
      className="home-search d-flex flex-column flex-lg-row align-items-stretch align-items-lg-center gap-3 gap-lg-4 text-start"
      onSubmit={(event) => {
        event.preventDefault();
        setShowCalendar(false);
        onSearch();
      }}
    >
      {/* Location Field */}
      <div className="home-search__field d-flex align-items-center gap-2">
        <i
          className="bi bi-geo-alt home-search__icon flex-shrink-0"
          aria-hidden="true"
        />

        <label htmlFor="home-where" className="d-flex flex-column flex-grow-1">
          <span className="home-search__label fw-bold">Where</span>

          <input
            id="home-where"
            type="search"
            placeholder="Search venues"
            value={searchParams.location}
            onChange={(e) => handleChange("location", e.target.value)}
          />
        </label>
      </div>

      {/* Date Field */}
      <div className="home-search__field d-flex align-items-center gap-2 position-relative">
        <i
          className="bi bi-calendar3 home-search__icon flex-shrink-0"
          aria-hidden="true"
        />

        <label htmlFor="home-dates" className="d-flex flex-column flex-grow-1">
          <span className="home-search__label fw-bold">When</span>

          <input
            id="home-dates"
            type="text"
            className="home-search__date-input"
            placeholder="Check in - Check out"
            value={formatDateDisplay()}
            readOnly
            aria-expanded={showCalendar}
            aria-controls={showCalendar ? "home-search-calendar" : undefined}
            onClick={() => setShowCalendar((open) => !open)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                setShowCalendar((open) => !open);
              }

              if (event.key === "Escape") {
                setShowCalendar(false);
              }
            }}
          />
        </label>

        {showCalendar && (
          <div
            id="home-search-calendar"
            className="home-search__calendar position-absolute top-100 start-0 mt-2"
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

      {/* Guests Field */}
      <div className="home-search__field d-flex align-items-center gap-2">
        <i
          className="bi bi-people home-search__icon flex-shrink-0"
          aria-hidden="true"
        />

        <label htmlFor="home-guests" className="d-flex flex-column flex-grow-1">
          <span className="home-search__label fw-bold">Guests</span>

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

      {/* Search Actions */}
      <div className="d-flex flex-column flex-lg-row align-items-center gap-2 flex-shrink-0">
        <button
          type="submit"
          className="btn home-search__submit d-flex align-items-center justify-content-center rounded-pill p-0"
          aria-label="Search venues"
        >
          <i className="bi bi-search" aria-hidden="true" />
        </button>

        <button
          type="button"
          className="btn home-search__submit home-search__clear d-flex align-items-center justify-content-center rounded-pill p-0"
          aria-label="Clear search"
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
