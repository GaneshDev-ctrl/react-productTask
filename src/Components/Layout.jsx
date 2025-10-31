import React, { useEffect, useState } from 'react';
import Navbar from './Navbar';
import ProductsList from './ProductsList';
import axios from 'axios';

const Layout = () => {

    const [product, setProduct] = React.useState([]);
    const [cartItems, setCartItems] = useState([]);

    useEffect(() => {
        fetchProducts();
    }, []);


    const fetchProducts = async () => {
      try {
        const res = await axios.get("https://fakestoreapi.com/products");
        setProduct(res.data);
      } catch (err) {
        console.error("Error fetching products:", err);
      }
    };

    const addCartItem = (item) => {
      console.log(cartItems);
      const exists = cartItems.find((cartItem) => cartItem.id === item.id);
      if (exists) {
        alert("Item already in cart");
        return;
      };
        setCartItems([...cartItems, item]);
    }

    const removeCartItem = (item) =>{
      console.log("remove", item);
      const updatedCart = cartItems.filter((cartItem) => cartItem.id !== item);
      setCartItems(updatedCart);
    }

    return (
        <div>
           <Navbar cartItem={cartItems} removeItem={removeCartItem}/>
           <ProductsList product={product} addCartItem={addCartItem}/>
        </div>
    );
};

export default Layout;