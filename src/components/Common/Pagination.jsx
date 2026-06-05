import React from 'react';
import './Pagination.css';

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;

  const handlePrev = () => {
    if (currentPage > 1) onPageChange(currentPage - 1);
  };

  const handleNext = () => {
    if (currentPage < totalPages) onPageChange(currentPage + 1);
  };

  // Generate page numbers to display
  const getPages = () => {
    const pages = [];
    const delta = 2; // Number of pages to show before and after current page

    for (let i = 1; i <= totalPages; i++) {
      if (
        i === 1 ||
        i === totalPages ||
        (i >= currentPage - delta && i <= currentPage + delta)
      ) {
        pages.push(i);
      } else if (
        i === currentPage - delta - 1 ||
        i === currentPage + delta + 1
      ) {
        pages.push('...');
      }
    }

    // Filter out duplicates (like consecutive ellipses)
    return pages.filter((page, index, self) => self.indexOf(page) === index);
  };

  const pages = getPages();

  return (
    <nav className="pagination-container" aria-label="Pagination Navigation">
      <button 
        className="pagination-arrow-btn" 
        onClick={handlePrev} 
        disabled={currentPage === 1}
        aria-label="Previous Page"
      >
        <span className="arrow-left"></span>
        PREV
      </button>

      <div className="pagination-numbers">
        {pages.map((page, index) => {
          if (page === '...') {
            return <span key={`ellipsis-${index}`} className="pagination-ellipsis">&hellip;</span>;
          }
          return (
            <button
              key={page}
              onClick={() => onPageChange(page)}
              className={`pagination-number-btn ${currentPage === page ? 'active' : ''}`}
              aria-label={`Go to page ${page}`}
              aria-current={currentPage === page ? 'page' : undefined}
            >
              {String(page).padStart(2, '0')}
            </button>
          );
        })}
      </div>

      <button 
        className="pagination-arrow-btn" 
        onClick={handleNext} 
        disabled={currentPage === totalPages}
        aria-label="Next Page"
      >
        NEXT
        <span className="arrow-right"></span>
      </button>
    </nav>
  );
};

export default Pagination;
