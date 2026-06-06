import React,{ useState, useEffect } from 'react'
import styles from "./Search.module.css"
import { FaHeart } from "react-icons/fa";
import Navbar from "../../Components/Navbar/Navbar"
import Footer from "../../Components/Footer/Footer"
const Search = () => {

   

    const [search, setsearch] = useState("");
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

    
    const filteredsearch =  productsImages.filter(
        (pcard) => Object.entries(pcard).some(([key,value]) =>
        key.toLowerCase().includes(search.toLowerCase()) ||
        String(value).toLowerCase().includes(search.toLowerCase())));

    const digitalProducts =
        search ==="" ? productsImages :
        filteredsearch
    
    
    
    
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
      <div className={styles.search_container}>
        <input className={styles.searchbox} type="search"
        placeholder="Search..." value={search}
        onChange={(dets) => setsearch(dets.target.value)}
        />
      </div>


      <div className={styles.cards_wrapper}>
      
              <button className={styles.prevbtn}
              onClick={prevfun}
              >{"<"}</button>
      
              <div className={styles.cards_section}
              style={{ transform: `translateX(-${index * 20}vw)`}}
              >
                 
            
            

            {
                digitalProducts.length > 0 ? (
                digitalProducts.map((pcard,index)=>(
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
                                <button className={styles.wishlistbtn}>
                                 <FaHeart />  Wishlist
                                </button>
                            </div>
                    
                            </div>
                        </div>
                                ))
                ) : (
                    <div className={styles.result_div}>
                        No Prdouct Is Founded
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

export default Search
