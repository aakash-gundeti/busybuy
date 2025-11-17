import React from 'react';

const Card = ({ name, image, price, button, quantity }) => {
  return(
    <div className="card h-100 d-flex flex-column">
      <div className="d-flex align-items-center justify-content-center my-2" style={{ height: "200px" }}>
        <img 
          src={image} 
          className="card-img-top img-fluid"
          style={{ maxHeight: "100%", maxWidth: "100%", objectFit: "contain" }}
          alt={name} 
        />
      </div>
      <div className="card-body d-flex flex-column">
        <h5 className="card-title text-truncate">{name}</h5>
        <div className="d-flex align-items-center justify-content-between mb-3">
          <p className="card-text mb-0">₹ {price?.toFixed(2)}</p>
          {quantity}
        </div>
        {button}
      </div>
    </div>
  )
}

export default Card;