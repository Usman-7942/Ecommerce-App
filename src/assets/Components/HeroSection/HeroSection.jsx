import React,{ useState, useEffect } from 'react'
import styles from "./HeroSection.module.css"
const HeroSection = () => {

 const [index, setindex] = useState(0);
 const productsImages = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518",
    title: "Modern Fashion",
    desc: "Discover trendy outfits for every season",
  },

  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    title: "New Sneakers",
    desc: "Comfortable and stylish shoes collection",
  },

  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f",
    title: "Summer Collection",
    desc: "Fresh arrivals with amazing discounts",
  },

  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1523381210434-271e8be1f52b",
    title: "Casual Wear",
    desc: "Simple and clean everyday fashion",
  },
 ];


 useEffect(()=>{
    let interval = setInterval(() => {
        if( index === productsImages.length - 1)
        {
            setindex(0);
        }
        else
        {
            setindex(prev => prev + 1);
        }
    }, 2000);

    return () => clearInterval(interval);
 },[productsImages]);


  return (
    <div className={styles.hero_container}>
        <img src={productsImages[index].image} alt={productsImages[index].title} />
        <div className={styles.heading_div}>
            <h2>Discover Modern fashion</h2>
            <p>Best products with amazing discounts.</p>
            <div className={styles.btns_div}>
                <button className={styles.shopebtn}>Shop Now</button>
                <button className={styles.explorebtn}>Explore</button>
            </div>
        </div>
    </div>
  )
}

export default HeroSection
