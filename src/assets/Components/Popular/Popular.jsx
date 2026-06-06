import React,{ useContext, useState, useEffect } from 'react'
import { CartContext } from '../../Pages/CartContext/CartContext';
import styles from "./Popular.module.css"
import { FaHeart } from "react-icons/fa";
const Popular = () => {

  
  const {addtocart, addtowishlist} = useContext(CartContext);



  const [btnclicked, setbtnclicked] = useState(null);
  const [confirmbtn, setconfirmbtn] = useState(null);


  const [index, setindex] = useState(0);
  const [productsImages, setproductsImages] = useState([]);

   
  useEffect(() => {
     fetch("https://dummyjson.com/products")
       .then((res) => res.json())
       .then((data) => {
         setproductsImages(data.products);
       });
   }, []);


 let nextfun = (()=>{
    setindex( prev => prev + 1 );
 });




 let prevfun = (()=>{
    if( index != 0)
    {
        setindex( prev => prev - 1 );
    }
 });

  return (
    <div>

         <div className={styles.popularheading}>
            <p className={styles.heading_para}>
                Trending Product
            </p>

            <p className={styles.para}>
                Most Trending Products Of Today
            </p>

            
        
        </div>



      <div className={styles.cards_wrapper}>
      
              <button className={styles.prevbtn}
              onClick={prevfun}
              >{"<"}</button>
      
              <div className={styles.cards_section}
              style={{ transform: `translateX(-${index * 20}vw)`}}
              >
                 
                     {
                      productsImages.filter((pcard)=> pcard.rating >= 4.5)
                      .map((pcard,index)=>(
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
                                     {
                                      btnclicked != index &&(
                                        <button className={styles.addtocartbtn}
                                          onClick={() => setbtnclicked(index)}
                                          >
                                              Add To Cart
                                        </button>
                                      )
                                     }
      
                                      {
                                        btnclicked == index && confirmbtn == null &&(
                                          <div className={styles.result}>
      
                                            <p className={styles.confirm_message}>
                                              Confirm it:
                                            </p>
      
                                            <div className={styles.buttons_div}>
                                              <button className={styles.yesbtn}
                                              onClick={() => {

                                                addtocart(pcard);


                                                setconfirmbtn(true);
                                                
                                                setTimeout(() => {
                                                  setbtnclicked(null);
                                                  setconfirmbtn(null);
                                                }, 2000);
                                              }}
                                              >
                                                Yes
                                              </button>
      
                                              <button className={styles.nobtn}
                                              onClick={() => {
                                                setconfirmbtn(false);
      
                                                 setTimeout(() => {
                                                  setbtnclicked(null);
                                                  setconfirmbtn(null);
                                                }, 2000);
                                              }}
                                              >
                                                No
                                              </button>
                                            </div>
                                          </div>
                                        )
                                      }
      
                                      
                                        <p className={styles.confirm_message}>
                                          {
                                            btnclicked == index && confirmbtn != null &&(
                                              confirmbtn == true ? 
                                              "Added ✔" :
                                              "Not Added ❌"
                                            )
                                          }
                                        </p>
      
                                      
                                  </div>
      
      
                                  <div className={styles.wishlist_div}>
                                      <button className={styles.wishlistbtn}
                                      onClick={() => addtowishlist(pcard) }
                                      >       
                                        <FaHeart />   Wishlist 
                                      </button>
                                  </div>
                          
                      </div>
                  </div>
                          ))
                     }
              </div>
      
              <button className={styles.nextbtn}
              onClick={nextfun}
              >{">"}</button>
      
            </div>
    </div>
  )
}

export default Popular
