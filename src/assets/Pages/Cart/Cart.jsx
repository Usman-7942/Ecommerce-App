import React,{ useContext, useState , useEffect } from 'react'
import { CartContext } from "./../CartContext/CartContext"
import styles from "./Cart.module.css"
import Navbar from '../../Components/Navbar/Navbar';
import Footer from '../../Components/Footer/Footer';
const Cart = () => {


  const { cart , removefromcart , updateqty } = useContext(CartContext);

  const [btnclicked, setbtnclicked] = useState(null);
  const [confirmbtn, setconfirmbtn] = useState(null);
  const [quantity, setquantity] = useState(1);
  const [subtotal, setsubtotal] = useState(null);
  const [shippingprice, setshippingprice] = useState(null);
  const [total, settotal] = useState(null);



  useEffect ( () => {

   let subsum = 0;
   let shipping_price = 10;
   let total = 0;
  

    subsum = cart.reduce( (acc, product) => 
      acc + product.qty * product.price, 0
    );

    setsubtotal(subsum);


    if(subsum < 200)
    {
      shipping_price = 10;
    }
    
    for(let taxprice = 200 ; taxprice < 10000 ; taxprice += 200)
    {
      if( subsum > taxprice )
      {
        shipping_price +=5;
      }
    }


    setshippingprice(shipping_price);
    
   
    total =  shipping_price + subsum;
    settotal(total.toFixed(2));
  },[cart])


  


  return (
    <div>
      <Navbar/>
      <div className={styles.cart_container}>
        Your Cart  🛒
      </div>

      <div className={styles.main_container}>

        <div className={styles.productscards_div}>

            {
              cart.map((pcard,index)=>(
          <div className={styles.card} key={pcard.id}>
            <div className={styles.prodimage_div}>
                <img src={pcard.thumbnail} alt={pcard.title} />
            </div>

            <div className={styles.prodinfo_div}>

                <div className={styles.btn}>
                    <p className={styles.btn_para}>
                        {pcard.title}
                    </p>
                </div>

                <div className={styles.btn}>
                    <p className={styles.btn_para}>
                        {`$ ${pcard.price}`}</p>
                </div>

                <div className={styles.btn}>
                    <p className={styles.btn_para}>
                        {pcard.rating}
                    </p>
                </div>

               <div className={styles.addtocart_div}>
                    
                    <button className={styles.subbtn}
                    onClick={() => updateqty( pcard.id , "dec" )}
                    >
                        -
                    </button>

                    <p className={styles.quantity}>
                        {pcard.qty}
                    </p>

                    <button className={styles.addbtn}
                    onClick={() => updateqty( pcard.id , "inc" )}
                    >
                        +
                    </button>

                </div>


                <div className={styles.remove_div}>
                    <button className={styles.removebtn}
                    onClick={() => removefromcart(pcard) }
                    >
                          Remove
                    </button>
                </div>
                                    
            </div>
        </div>
                ))
            }
        </div>

        <div className={styles.checkout_div}>
          
            <div className={styles.checkout_main}>
            
            <div className={styles.subtotal_price}>
              {`SubTotal Price : `} {subtotal}
            </div>     

             <div className={styles.shipping_price}>
              {`Shipping Price : `} {shippingprice}
            </div>

             <div className={styles.total_price}>
              {`Total Price : `} {total}
            </div>

            <button className={styles.checkoutbtn}>
              CheckOut
            </button>

            </div>
            
        </div>

      </div>
      <Footer/>
    </div>
  )
}
export default Cart
