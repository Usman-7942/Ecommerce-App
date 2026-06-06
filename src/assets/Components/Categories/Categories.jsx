import React,{ useContext, useState, useEffect } from 'react'
import { CartContext } from '../../Pages/CartContext/CartContext';
import styles from "./Categories.module.css"
import { FaHeart } from "react-icons/fa";
const Categories = () => {


    const {addtocart, addtowishlist} = useContext(CartContext);


    const [categorybtn, setcategorybtn] = useState("");
    const [btnclicked, setbtnclicked] = useState(null);
    const [confirmbtn, setconfirmbtn] = useState(null);
    
    const [btnindex, setbtnindex] = useState(0);
    const [index, setindex] = useState(0);
    const [productsImages, setproductsImages] = useState([]);
    
    useEffect(() => {
      fetch("https://dummyjson.com/products")
        .then((res) => res.json())
        .then((data) => {
          setproductsImages(data.products);
        });
    }, []);



    const filteredProducts =
        categorybtn === "all" || categorybtn === ""
        ? productsImages
        : productsImages.filter(
            (item) => item.category.toLowerCase() === categorybtn
        )


     let nextbtnfun = (()=>{
    setbtnindex( prev => prev + 1 );
 });




 let prevbtnfun = (()=>{
    if( btnindex != 0)
    {
        setbtnindex( prev => prev - 1 );
    }
 });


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
        <div className={styles.categoriesheading}>
            <p className={styles.heading_para}>
                Shop By Category
            </p>

            <p className={styles.para}>
                Explore Your Favourite Styles
            </p>
        
        </div>
        

        <div className={styles.btns_wrapper}>

              <button className={styles.prevbtns}
                onClick={prevbtnfun}
                >{"<"}</button>

            <div className={styles.btns_section}
            style={{
                transform: `translateX(-${btnindex * 7}vw)`
            }}
            >
                <button className={styles.btn}
                onClick={() => setcategorybtn("all")}
                >
                    All
                </button>
                
           {
                    [...new Set(productsImages.map((pcard) => pcard.category))]
                    .map((category, index) => (
                        <button
                        key={index}
                        className={styles.btn}
                        onClick={() => setcategorybtn(category.toLowerCase())}
                        >
                        {category}
                        </button>
                    ))
                    }
                    
            </div>

             <button className={styles.nextbtns}
                onClick={nextbtnfun}
             >{">"}</button>
        </div>



        <div className={styles.cards_wrapper}>

        <button className={styles.prevbtn}
        onClick={prevfun}
        >{"<"}</button>

        <div className={styles.cards_section}
        style={{ transform: `translateX(-${index * 20}vw)`}}
        >
            
            
                {
                 (
                    filteredProducts.map((pcard,index)=>(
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
                    )
                }
        </div>

        <button className={styles.nextbtn}
        onClick={nextfun}
        >{">"}</button>

        </div>


      
    </div>
  )
}
export default Categories
