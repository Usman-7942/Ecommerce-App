import React,{ useContext, useState } from 'react'
import { CartContext} from "./../CartContext/CartContext"
import Navbar from "../../Components/Navbar/Navbar"
import Footer from "../../Components/Footer/Footer"
import styles from "./Wishlist.module.css"
import { FaHeart } from "react-icons/fa";
const Wishlist = () => {


    const {wishlist, removefromwishlist , addtocart} = useContext(CartContext);


    const [btnclicked, setbtnclicked] = useState(null);
    const [confirmbtn, setconfirmbtn] = useState(null);
    const [index, setindex] = useState(0);
    


      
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
        <Navbar/>
        <div className={styles.wishlist_container}>
          <FaHeart />  Wishlist
        </div>

       <div className={styles.cards_wrapper}>
             
                     <button className={styles.prevbtn}
                     onClick={prevfun}
                     >{"<"}</button>
             
                     <div className={styles.cards_section}
                     style={{ transform: `translateX(-${index * 20}vw)`}}
                     >
                        
                   
                   
       
                   {
                       wishlist.length > 0 ? (
                       wishlist.map((pcard,index)=>(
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
       
       
                                   <div className={styles.remove_div}>
                                       <button className={styles.removebtn}
                                       onClick={() => removefromwishlist(pcard.id)}
                                       >
                                        Remove
                                       </button>
                                   </div>
                           
                                   </div>
                               </div>
                                       ))
                       ) : (
                           <div className={styles.result_div}>
                               No Prdouct Is In The Wishlist
                           </div>
                       )
                   }
       
                       </div>
                   
                     <button className={styles.nextbtn}
                     onClick={nextfun}
                     >{">"}</button>
             
                   </div>
                   <Footer/>
    </div>
  )
}

export default Wishlist
