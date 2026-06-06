import React,{ useState } from 'react'
import { FaHeart } from "react-icons/fa";
import styles from "./Email.module.css"
const Email = () => {

    const [input, setinput] = useState("");
    const [btnclicked, setbtnclicked] = useState(false);


    let togglebtn = (()=>{
        setbtnclicked(!btnclicked);
    }); 

  return (
    <div>
      <div className={styles.emailcontainer}>
            <div className={styles.emailheading}>
                <p className={styles.heading_para}>
                    Up To 50% Off
                </p>
    
                <p className={styles.para}>
                    Limited Time Special Offers
                </p>
            
            </div>


        <div className={styles.input_div}>
            <input className={styles.input_box} type="text"
            placeholder="Enter Your Email..."
            value={input}
            onChange={(dets) => setinput(dets.target.value)}
            />


            <button className={styles.subsbtn}
            onClick={togglebtn}
            style={{ color: btnclicked == true ? "red"
                : "white"
             }}
            >
            {
                (
                    btnclicked == false ?
                    "" : <FaHeart />
                )
            }
                {
                   (
                    btnclicked == false ?
                    "Subcribe" :
                    "Subcribed"
                   )
                }
            </button>
            
        </div>
      </div>
    </div>
  )
}

export default Email
