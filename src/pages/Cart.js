import AddCircleIcon from '@mui/icons-material/AddCircle';
import RemoveCircleIcon from '@mui/icons-material/RemoveCircle';
import Card from "../components/Card";
import { useProductContext } from "../contexts/productContext";

const Cart = () => {
  const { cart, removeFromCart, increaseQuantity, decreaseQuantity, placeOrder } = useProductContext();

  const RemoveFromCartButton = ({productId}) => {
    return(
      <button className="btn btn-danger mt-auto" onClick={() => removeFromCart(productId)}>Remove From Cart</button>
    )
  };

  const QuantityInput = ({product}) => {
    return(
      <div className="d-flex align-items-center">
        <button className="btn p-0" onClick={() => decreaseQuantity(product.id)}><RemoveCircleIcon/></button>
        <div className="mx-1">{product.quantity}</div>
        <button className="btn p-0" onClick={() => increaseQuantity(product.id)}><AddCircleIcon/></button>
      </div>
    )
  }

  const totalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  }

  return(  
    <>
      <div className="container-lg container-fluid mt-4">
        <h2 className="text-primary text-center">Your Cart</h2>
        {cart.length > 0 ? (
          <div className="row">
            <div className="col-md-4 col-lg-3 mb-4 mb-md-0">
              Cart Left Sidebar
              <div className="mb-2">Total Price: {totalPrice().toFixed(2)}</div>
              <button className="btn btn-primary" onClick={placeOrder}>Purchase</button>
            </div>
            <div className="col-md-8 col-lg-9">
              <div className="row">
                {cart.length > 0 && (
                  cart.map((prod) => (
                    <div className="col col-sm-6 col-lg-4 mb-4" key={prod.id}>
                      <Card
                        id={prod.id}
                        name={prod.name}
                        price={prod.price}
                        image={prod.image}
                        quantity={<QuantityInput product={prod}/>}
                        button={<RemoveFromCartButton productId={prod.id}/>}
                      />
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        ) : (
          <>
            <h3 className="text-center">No products added!</h3>
          </>
        )}
      </div>
    </>
  )
};

export default Cart;