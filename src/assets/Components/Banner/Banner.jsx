import React from 'react'
import styles from "./Banner.module.css"
const Banner = () => {
  return (
    <div>
       <div className={styles.bannerheading}>
                  <p className={styles.heading_para}>
                      Up To 50% Off
                  </p>
      
                  <p className={styles.para}>
                      Limited Time Special Offers
                  </p>

                  <button className={styles.shopbtn}>
                    Shop now
                  </button>
              
              </div>
    </div>
  )
}

export default Banner
