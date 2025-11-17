import React, { useState } from 'react';

const FilterComponent = ({categories, handleFilter, handlePrice}) => {
  const [price, setPrice] = useState('1000');

  function toTitleCase(str){
    return str.replace(/\w\S*/g, (word) =>
      word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
    );
  }

  function handlePriceRange(e){
    setPrice(e.target.value)
    handlePrice(e)
  }

  return(
    <>
      <div className="sticky-top">
        <div className="bg-primary bg-opacity-50 rounded-3 p-4">
          <div className="text-center">Filter</div>
          <div className="">
            <label htmlFor="price-range" className="form-label">Price: {price}</label>
            <input
              type="range"
              className="form-range"
              min="0"
              max="1000"
              step="10"
              value={price}
              onChange={(e) => handlePriceRange(e)}
              id="price-range"
            />
          </div>
          <div className="">
            <div className="text-center">Category</div>
            {categories && categories.map((cat, index) => {
              const id = cat.replace(/\s+/g, '-').replace(/'/g, '')
              return(
                <div className="form-check" key={index + cat}>
                  <input className="form-check-input" type="checkbox" value="" id={id} onChange={(e) => handleFilter(e)}/>
                  <label className="form-check-label" htmlFor="mens-clothing">
                    {toTitleCase(cat)}
                  </label>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </>
  )
}

export default FilterComponent;