export default function VenueCardSkeleton() {
  return (
    <div className="venue-card card h-100 overflow-hidden" aria-hidden="true">
      <div className="venue-card__image placeholder-glow">
        <div className="placeholder w-100 h-100" />
      </div>

      <div className="card-body d-flex flex-column placeholder-glow">
        <h2 className="card-title m-0">
          <span className="placeholder col-8 rounded" />
        </h2>

        <p className="my-1">
          <span className="placeholder col-6 rounded" />
        </p>

        <p className="mb-0">
          <span className="placeholder col-12 rounded" />
          <span className="placeholder col-10 rounded" />
          <span className="placeholder col-8 rounded" />
        </p>

        <p className="mt-auto pt-3 mb-0 text-end">
          <span className="placeholder col-4 rounded" />
        </p>
      </div>
    </div>
  );
}
