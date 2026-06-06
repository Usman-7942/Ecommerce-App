import React from 'react'
import { FaFacebook } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaTiktok } from "react-icons/fa";
import styles from "./Footer.module.css"
const Footer = () => {
  return (
    <div>
      <div className={styles.footercontainer}>

        <div className={styles.details_div}>

            <div className={styles.logo_div}>
                <div className={styles.logo_heading}>
                    ShopX
                </div>
                <div className={styles.logo_images}>
                   <spn className={styles.logo_image}> Logo</spn>
                </div>
            </div>

            <div className={styles.link_div}>
              <div className={styles.link_heading}>
                Links
              </div>

              <div className={styles.btns_div}>
                <button className={styles.btn}>Home</button>
                <button className={styles.btn}>Products</button>
                <button className={styles.btn}>Categories</button>
                <button className={styles.btn}>Offers</button>
              </div>
            </div>


            <div className={styles.help_div}>

              <div className={styles.help_heading}>
                Support
              </div>

              <div className={styles.help_btns}>
                <button className={styles.btn}>Help</button>
                <button className={styles.btn}>Support</button>
                <button className={styles.btn}>Contact</button>
              </div>
            </div>


            <div className={styles.socails_div}>

              <div className={styles.socails_heading}>
                Social Media
              </div>

              <div className={styles.socails_paras}>
                <p className={styles.socails_para}><FaFacebook />
                  Facebook</p>

                <p className={styles.socails_para}><FaInstagram />
                  Instagram</p>

                <p className={styles.socails_para}><FaXTwitter />
                  Twitter</p>

                <p className={styles.socails_para}><FaTiktok />
                  TikTok</p>

              </div>
            </div>
        </div>

        <div className={styles.info_div}>
            @ 2026 ShopX | All Rights Reserved
        </div>
      </div>
    </div>
  )
}

export default Footer
