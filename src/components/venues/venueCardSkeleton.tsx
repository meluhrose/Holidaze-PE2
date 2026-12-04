export default function VenueCardSkeleton() {
  return (
    <div className="venue-card card h-100 overflow-hidden" aria-hidden="true">
      <div className="venue-card__image">
        <div className="placeholder d-block w-100 h-100" />
      </div>

      <div className="card-body d-flex flex-column">
        <h2 className="card-title m-0">
          <span className="placeholder col-8 rounded" />
        </h2>

        <p className="venue-card__location my-1">
          <span className="placeholder col-6 rounded" />
        </p>

        <p className="venue-card__description mb-0">
          <span className="placeholder col-12 rounded" />
          <span className="placeholder col-8 rounded" />
        </p>

        <p className="venue-card__price mt-auto pt-3 mb-0 text-end">
          <strong>
            <span className="placeholder col-4 rounded" />
          </strong>
        </p>
      </div>
    </div>
  );
}
