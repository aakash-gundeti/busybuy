import { collection, onSnapshot, query, where } from "firebase/firestore";
import { useEffect, useState } from 'react';
import { useLoginContext } from '../contexts/loginContext';
import { db } from "../firebaseInit";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const { currentUser } = useLoginContext();

  const getOrderItems = () => {
    const q = query(collection(db, 'orders'), where("user_id", '==', currentUser.uid));
    onSnapshot(q, snapShot => {
      const orderItems = snapShot.docs.map((doc) => {
        return {
          id: doc.id,
          ...doc.data()
        }
      })
      console.log(orderItems)
      setOrders(orderItems);
    })
  };

  useEffect(() => {
    if(currentUser){
      getOrderItems();
    }
  }, [currentUser]);
  return(
    <>
      <div className="container mt-4 text-center">
        <h2 className="text-primary">Your Orders</h2>
        {orders.length > 0 ? (
          <>
            {orders.map((order) => (
              <>
                <h5 className="mt-4">Ordered On: {order.orderDate?.toDate().toLocaleDateString()}</h5>
                <table className="table table-light table-responsive">
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Price</th>
                      <th>Quantity</th>
                      <th>Total Price</th>
                    </tr>
                  </thead>
                  <tbody className="table-group-divider">
                    {order.items.map((item) => (
                      <tr>
                        <td>{item.name}</td>
                        <td>{item.price}</td>
                        <td>{item.quantity}</td>
                        <td>₹ {item.price * item.quantity}</td>
                      </tr>
                    ))}
                    <tr>
                      <td colSpan="4" className="text-end pe-4">₹ {order.totalAmount?.toFixed(2)}</td>
                    </tr>
                  </tbody>
                </table>
              </>
            ))}   
          </>
        ) : (
          <h3 className="text-center">No orders placed!</h3>
        )}
      </div>

      
    </>
  )
};

export default Orders;