import { addDoc, collection, deleteDoc, doc, onSnapshot, query, serverTimestamp, updateDoc, where } from "firebase/firestore";
import { createContext, useContext, useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { db } from "../firebaseInit";
import { useLoginContext } from "./loginContext";


const productContext = createContext();

function useProductContext(){
  const value = useContext(productContext)
  return value
}

function ProductContext({children}){
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const { currentUser } = useLoginContext();

  async function fetchProducts(){
    setIsLoading(true);
    try {
      const response = await fetch('https://fakestoreapi.com/products');
      const data = await response.json();
      setProducts(data);
      setIsLoading(false);
    } catch (err) {
      console.error('Error fetching products:', err);
    }
  }

  async function addToCart(product){
    const existingCartItem = cart.find(item => item.product_id === product.id);
    if(existingCartItem){
      const itemRef = doc(db, "cart", existingCartItem.id);
      await updateDoc(itemRef, {
        quantity: existingCartItem.quantity + 1
      });
      toast.success('Product quantity increased!');
    }else{
      const {id, ...rest} = product
      const newCartProduct = {...rest, quantity: 1, product_id: id};
      
      const docRef = collection(db, "cart");
      await addDoc(docRef, {...newCartProduct, user_id: currentUser.uid});
      toast.success('Product added successfully!');
    }
  }

  async function increaseQuantity(productId){
    const existingCartItem = cart.find(item => item.id === productId);

    if (existingCartItem) {
      const itemRef = doc(db, "cart", existingCartItem.id);
      await updateDoc(itemRef, { quantity: existingCartItem.quantity + 1 });
      toast.success('Product quantity increased!');
    }
  }

  async function decreaseQuantity(productId){
    const existingCartItem = cart.find(item => item.id === productId);
    if (existingCartItem) {
      const itemRef = doc(db, "cart", existingCartItem.id);
      if(existingCartItem.quantity > 1){
        await updateDoc(itemRef, { quantity: existingCartItem.quantity - 1 });
        toast.success('Product quantity decreased!');
      } else {
        await deleteDoc(itemRef);
        toast.success('Product removed from cart!');
      }
    }
  }

  async function removeFromCart(productId) {
    const itemRef = doc(db, "cart", productId);
    await deleteDoc(itemRef);
    toast.success('Product removed successfully!');
  }

  async function placeOrder(){
    try{
      const totalAmount = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
      const orderItems = cart.map(item => ({
        product_id: item.product_id,
        name: item.title,
        price: item.price,
        quantity: item.quantity,
        image: item.image
      }));

      const orderData = {
        user_id: currentUser.uid,
        items: orderItems,
        totalAmount: totalAmount,
        orderDate: serverTimestamp(),
      }

      await addDoc(collection(db, "orders"), orderData);
      
      const cartItemsToDelete = cart.map(item => deleteDoc(doc(db, 'cart', item.id)))
      await Promise.all(cartItemsToDelete);
      toast.success('Order placed successfully!');
    } catch(error){
      console.error("Error placing order:", error);
      toast.error("Failed to place order: " + error.message);
    }
  }

  const getCartItems = () => {
    const q = query(collection(db, 'cart'), where("user_id", '==', currentUser.uid));
    onSnapshot(q, snapShot => {
      const cartItems = snapShot.docs.map((doc) => {
        return {
          id: doc.id,
          ...doc.data()
        }
      })
      console.log(cartItems);
      setCart(cartItems)
    })
  };

  useEffect(() => {
    if(currentUser){
      getCartItems();
    }
  }, [currentUser]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const value = {
    products,
    cart,
    isLoading,
    addToCart,
    placeOrder,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
  };

  return (
    <productContext.Provider value={value}>
      {children}
    </productContext.Provider>
  )
}

export { productContext, useProductContext };
export default ProductContext;