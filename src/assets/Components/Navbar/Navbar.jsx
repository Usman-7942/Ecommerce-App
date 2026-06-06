import React from 'react'
import { useNavigate } from 'react-router-dom';
import { CiSearch } from "react-icons/ci";
import { IoIosHome } from "react-icons/io";
import { MdOutlineProductionQuantityLimits } from "react-icons/md";
import { MdOutlineLocalOffer } from "react-icons/md";
import { BiCategory } from "react-icons/bi";
import { FaRegHeart } from "react-icons/fa";
import { FaCartPlus } from "react-icons/fa";
import { IoIosLogIn } from "react-icons/io";
import styles from "./Navbar.module.css"
const Navbar = () => {

  const navigate = useNavigate();


  return (
    <div>
      <div className={styles.navbar_container}>

        <div className={styles.logo_div}>
            <span className={styles.logo}>Logo</span>
        </div>


        <div className={styles.btns_div}>
            <button className={styles.btn}
            onClick={ () => navigate("/")}
            >
              <IoIosHome />
              Home</button>

            <button className={styles.btn}
            onClick={() => navigate("/product")}
            >
              <MdOutlineProductionQuantityLimits />
              Products</button>

            <button className={styles.btn}
            onClick={() => navigate("/categoriespage")}
            >
              <BiCategory />
              Categories</button>

            <button className={styles.btn}
            onClick={() => navigate("/offers")}
            >
              <MdOutlineLocalOffer />
              Offers</button>
            <button className={styles.search_btn}
            onClick={() => navigate("/search")}
            ><CiSearch /></button>
        </div>




        <div className={styles.login_div}>
            <button className={styles.login_btn}
            onClick={() => navigate("/wishlist")}
            >
              <FaRegHeart />
              Wishlist</button>

            <button className={styles.login_btn}
            onClick={() => navigate("/cart")}
            >
              <FaCartPlus />
              Cart</button>
              
            <button className={styles.login_btn}
            onClick={() => navigate("/login")}
            >
              <IoIosLogIn />
              Login</button>
        </div>
        
      </div>
    </div>
  )
}

export default Navbar
