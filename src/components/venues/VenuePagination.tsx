interface VenuePaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function VenuePagination({
  currentPage,
  totalPages,
  onPageChange,
}: VenuePaginationProps) {
  if (totalPages <= 1) return null;

  const firstPage = Math.max(1, Math.min(currentPage - 2, totalPages - 4));

  const pages = Array.from(
    { length: Math.min(5, totalPages) },
    (_, index) => firstPage + index,
  );

  return (
    <nav className="mt-5 mb-4" aria-label="Venue pagination">
      <ul className="pagination venue-pagination justify-content-center align-items-center gap-2 mb-2">

        <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
          <button
            type="button"
            className="page-link rounded-circle d-flex align-items-center justify-content-center"
            disabled={currentPage === 1}
            onClick={() => onPageChange(currentPage - 1)}
            aria-label="Previous page"
          >
            <i className="bi bi-chevron-left" aria-hidden="true" />
          </button>
        </li>

        {pages.map((page) => (
          <li
            key={page}
            className={`page-item ${currentPage === page ? "active" : ""}`}
          >
            <button
              type="button"
              className="page-link rounded-circle d-flex align-items-center justify-content-center"
              onClick={() => onPageChange(page)}
              aria-current={currentPage === page ? "page" : undefined}
            >
              {page}
            </button>
          </li>
        ))}

        <li
          className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}
        >
          <button
            type="button"
            className="page-link rounded-circle d-flex align-items-center justify-content-center"
            disabled={currentPage === totalPages}
            onClick={() => onPageChange(currentPage + 1)}
            aria-label="Next page"
          >
            <i className="bi bi-chevron-right" aria-hidden="true" />
          </button>
        </li>
      </ul>

      <p className="text-center text-body-secondary small mb-0">
        Page {currentPage} of {totalPages}
      </p>
    </nav>
  );
}
