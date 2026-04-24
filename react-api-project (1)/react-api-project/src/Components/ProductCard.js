import React from 'react';

function ProductCard({ product }) {
  const stars = Math.round(product.rating?.rate || 0);

  return (
    <div className="card">
      <div className="card-img-wrap">
        <img src={product.image} alt={product.title} className="card-img" />
        <span className="card-category">{product.category}</span>
      </div>
      <div className="card-body">
        <h3 className="card-title">{product.title}</h3>
        <p className="card-desc">{product.description}</p>
        <div className="card-footer">
          <span className="card-price">${product.price}</span>
          <span className="card-rating">
            {'★'.repeat(stars)}{'☆'.repeat(5 - stars)}
            <span className="rating-count">({product.rating?.count})</span>
          </span>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
