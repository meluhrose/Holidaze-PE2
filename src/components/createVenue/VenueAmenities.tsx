import type { VenueAmenities as VenueAmenitiesData } from "../../types/venue";

interface VenueAmenitiesProps {
  amenities: VenueAmenitiesData;
  onChange: (amenity: keyof VenueAmenitiesData, checked: boolean) => void;
}

const amenityOptions: {
  key: keyof VenueAmenitiesData;
  label: string;
}[] = [
  { key: "wifi", label: "Wifi" },
  { key: "parking", label: "Free parking" },
  { key: "pets", label: "Pet friendly" },
  { key: "breakfast", label: "Breakfast included" },
];

export default function VenueAmenities({
  amenities,
  onChange,
}: VenueAmenitiesProps) {
  // Count selected amenities
  const selectedCount = amenityOptions.filter(
    ({ key }) => amenities[key],
  ).length;

  return (
    <section className="create-venue-card w-100 bg-white border rounded-3 p-3 p-md-4">
      <h2 className="create-venue-section-title">Available amenities</h2>

      <p className="create-venue-helper">
        Select everything guests can enjoy during their stay.
      </p>

      <div className="d-flex flex-column gap-2">
        {amenityOptions.map(({ key, label }) => (
          <div className="form-check" key={key}>
            <input
              type="checkbox"
              className="form-check-input venue-amenity-checkbox"
              id={`amenity-${key}`}
              checked={amenities[key]}
              onChange={(event) => onChange(key, event.target.checked)}
            />

            <label
              className="form-check-label venue-amenity-label"
              htmlFor={`amenity-${key}`}
            >
              {label}
            </label>
          </div>
        ))}
      </div>

      <p className="create-venue-helper mt-4 mb-0" aria-live="polite">
        {selectedCount} {selectedCount === 1 ? "amenity" : "amenities"} selected
      </p>
    </section>
  );
}
