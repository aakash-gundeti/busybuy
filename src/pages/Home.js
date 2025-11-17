import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/Card';
import FilterComponent from "../components/FilterComponent";
import { useLoginContext } from '../contexts/loginContext';
import { useProductContext } from '../contexts/productContext';

const Home = () => {
  const navigate = useNavigate();
  const { products, addToCart, isLoading } = useProductContext();
  const { isLogged } = useLoginContext();
  const [search,setSearch] = useState('');
  const [filteredData, setFilteredData] = useState([products]);
  const [categories, setCategories] = useState();
  const [selectedCategories, setSelectedCategories] = useState([]);

  function handleSearch(e){
    setSearch(e.target.value);
    const tempData = products.filter(prd => prd.title.toLowerCase().includes(e.target.value));
    setFilteredData(tempData);
  }

  function handlePrice(e){
    if(e.target.value){
      const tempPrice = products.filter(item => item.price < e.target.value);
      setFilteredData(tempPrice);
    }else{
      setFilteredData(products);
    }
  }

  function handleFilter(e){
    const categoryId = e.target.id;
    const isChecked = e.target.checked;

    setSelectedCategories((prevCategories) => {
      if(isChecked){
        return [...prevCategories, categoryId];
      } else{
        return prevCategories.filter((id) => id !== categoryId);
      }
    })
  }

  const AddToCartButton = ({product}) => {
    return(
      <button className="btn btn-primary mt-auto" onClick={() => isLogged ? addToCart(product) : navigate('/signin')}>Add to Cart</button>
    )
  }

  useEffect(() => {
    if(products){
      setFilteredData(products);
      const uniqueCategories = [
        ...new Set(products.map((item) => item.category)),
      ];
      setCategories(uniqueCategories);
    }
  }, [products]);

  useEffect(() => {
    if (selectedCategories.length > 0) {
      const tempFilter = products.filter((item) =>
        selectedCategories.includes(item.category.replace(/\s+/g, '-').replace(/'/g, ''))
      );
      setFilteredData(tempFilter);
    } else {
      setFilteredData(products);
    }
  }, [selectedCategories, products]);

  return(
    <>
      <div className="container-lg container-fluid mt-4">
        <div className="d-flex justify-content-center mb-4">
          <input
            type="search"
            value={search}
            className="form-control w-50 py-2"
            placeholder="Search by name"
            onChange={handleSearch}
          />
        </div>
        <div className="row">
          <div className="col-md-4 col-lg-3 mb-4 mb-md-0">
            <FilterComponent categories={categories} handleFilter={handleFilter} handlePrice={handlePrice}/>
          </div>
          <div className="col-md-8 col-lg-9">
            <div className="row">
              {isLoading ? (
                <div className="col text-center">
                  <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                </div>
              ) : (
                <>
                  {filteredData.map((prod) => (
                    <div className="col col-sm-6 col-lg-4 mb-4" key={prod.id}>
                      <Card
                        id={prod.id}
                        name={prod.title}
                        price={prod.price}
                        image={prod.image}
                        button={<AddToCartButton product={prod}/>}
                      />
                    </div>
                  ))}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Home;