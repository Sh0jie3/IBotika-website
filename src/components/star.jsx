const StarRating = ({ rating = 5, className = "" }) => {
  return (
    <div className={`flex gap-1 ${className}`}>
      {[...Array(rating)].map((_, index) => (
        <svg 
          key={index}
          width="20" 
          height="20" 
          viewBox="0 0 20 20" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <path 
            d="M10 1L12.9389 6.90983L19.5106 7.90983L14.7553 12.5902L15.8779 19.0902L10 16L4.12215 19.0902L5.24472 12.5902L0.489435 7.90983L7.06107 6.90983L10 1Z" 
            fill="#FCD34D"
          />
        </svg>
      ))}
    </div>
  );
};

export default StarRating;