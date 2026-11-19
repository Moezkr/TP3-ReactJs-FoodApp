import React, { useState } from 'react';

function ProductCard({ product }) {
  const [isLiked, setIsLiked] = useState(false);

  return (
    <div className="col">
      <div className="card h-100 shadow-sm rounded-4 overflow-hidden border">
        <img
          src={product.image}
          alt={product.name}
          className="card-img-top-fixed"
        />

        <div className="card-body d-flex flex-column p-3">
          <div className="mb-2">
            <span className="badge rounded-pill bg-warning-subtle text-warning-emphasis">
              {product.category}
            </span>
          </div>

          <h5 className="card-title fw-bold fs-6 mb-1">
            {product.name}
          </h5>

          <p className="card-text text-secondary small flex-grow-1 mb-3">
            {product.description}
          </p>

          <div className="d-flex align-items-center justify-content-between pt-2 border-top">
            <span className="fw-bold fs-5">
              ${Number(product.price).toFixed(2)}
            </span>

            <button
              type="button"
              className="like-btn"
              onClick={() => setIsLiked(!isLiked)}
            >
              <i className={`bi ${isLiked ? 'bi-heart-fill text-danger' : 'bi-heart text-secondary'}`}></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
