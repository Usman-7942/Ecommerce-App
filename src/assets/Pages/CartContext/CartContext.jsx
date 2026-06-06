import { createContext, useState, useEffect } from 'react'

export const CartContext = createContext();


const CartProvider = ({children}) => {

  const [user, setuser] = useState(null);
  const [cart, setcart] = useState([]);
  const [wishlist, setwishlist] = useState([]);

  useEffect (() => {

    const saveduser = JSON.parse(localStorage.getItem("current_User"));


    if(saveduser)
    {
        setuser(saveduser);
        setcart(saveduser.cart || []);
        setwishlist(saveduser.wishlist || []);
    }
  }, [])


  const synstorage = (newcart, newwishlist) => {

    if(!user) return;

    const users = JSON.parse(localStorage.getItem("Users")) || [];

    const newuser = users.map((u)=>
        u.email === user.email ? { ...u , cart: newcart, wishlist: newwishlist } : u
    );
    
    localStorage.setItem("Users",JSON.stringify(newuser));

    const newUpdatedUser = { ...user, cart: newcart, wishlist: newwishlist};

    localStorage.setItem("current_User", JSON.stringify(newUpdatedUser));

    setuser(newUpdatedUser);
  }



  let addtocart = (product) => {
    const exists = cart.find((prod) => prod.id === product.id);

    let newcart;

    if(exists)
    {
      newcart = cart.map((prod) => 
      prod.id === product.id ?
      { ...prod, qty: prod.qty + 1} :
      prod
      );
    }
    else
    {
      newcart =[ ...cart, { ...product, qty: 1 }]
    }

    setcart(newcart);
    synstorage(newcart, wishlist);
  }


  let addtowishlist = (product) => {
    const exists = wishlist.find((prod) => prod.id === product.id);
    let newwishlist;


    if(exists) return;

    if(!exists)
    {
     newwishlist =[ ...wishlist, { ...product, qty: 1 }]
    }
    
    setwishlist(newwishlist);

    synstorage(cart, newwishlist);
  }


  let removefromcart = (id) => {
    const newcart = cart.filter((product) => product.id !== id)
    setcart(newcart);
    synstorage(newcart, wishlist);
  }


  
  let removefromwishlist = (id) => {
    const newwishlist = wishlist.filter((product) => product.id !== id)
    setwishlist(newwishlist);
    synstorage(cart, newwishlist);
  }


  let updateqty = (id, type) =>{
    let newcart = cart.map((product) =>{
      if(product.id === id)
      {
        return {
        ...product,
        qty: type === "inc" ?
        product.qty + 1 :
        Math.max(product.qty - 1, 1)
        };
      }

      return product;
    });

    setcart(newcart);
    synstorage(newcart, wishlist);
  }
  return (
    <CartContext.Provider value= {{
      user,
      setuser,
      cart,
      wishlist,
      addtocart,
      addtowishlist,
      removefromcart,
      removefromwishlist,
      updateqty
    }}>
      { children } 
    </CartContext.Provider>
  )
}

export default CartProvider
