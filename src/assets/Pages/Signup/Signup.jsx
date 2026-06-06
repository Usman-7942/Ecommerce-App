import React,{ useState} from 'react'
import { useNavigate } from "react-router-dom"
import styles from "./Signup.module.css"
const Signup = () => {


    const [inputemail, setinputemail] = useState("");
    const [inputpassword, setinputpassword] = useState("");
    const [emailcheck, setemailcheck] = useState(null);
    const [textcheck, settextcheck] = useState(null);
    const [passwordcheck, setpasswordcheck] = useState(null);
    const [logincheck, setlogincheck] = useState(null);
    const navigate = useNavigate();
  
    let handlecheck = ()=>{
  
      const users = JSON.parse(localStorage.getItem("Users")) || [];
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        // Minimum 2 uppercase, 2 lowercase, 2 numbers, 2 special characters
      const passwordRegex =
      /^(?=(?:.*[A-Z]){2,})(?=(?:.*[a-z]){2,})(?=(?:.*\d){2,})(?=(?:.*[@$!%*?&]){2,}).{8,}$/;

      let email = inputemail.trim();
      let password = inputpassword.trim();
      let error = null;
      if(email === "")
      {
        settextcheck(true);
        error = true;
      }
  
     
  
       if(password === "")
      {
        setpasswordcheck(true);
        error = true;
      }
  
      if(error)
      {
        return;
      }
  
      const user = users.find((user) => 
        user.email === email
      );
  
        
       if(user)
      {
        settextcheck(false);
      }
      
  
     
      
      if(!emailRegex.test(email))
      {
        setemailcheck(false);
      }

      if(emailRegex.test(email))
      {
        setemailcheck(true);
      }


      if(!passwordRegex.test(password))
      {
        setpasswordcheck(false);
      }

      if(emailRegex.test(email) && passwordRegex.test(password) && !user)
      {
        const newUser = {
          email: email,
          password: password,
          cart: [],
          wishlist: []
        }

        users.push(newUser)

        localStorage.setItem("Users", JSON.stringify(users));

        setlogincheck(true)

      }
      
    }



  return (
    <div>
        <div className={styles.signup_container}>
        <p className={styles.heading}>
            Signup
        </p>

        <input className={styles.signup_text}   type="text" 
        placeholder="Enter your email..."
        value={inputemail}
        onChange={(dets) => {
          setinputemail(dets.target.value);
          settextcheck(null);
          setemailcheck(null);
          setlogincheck(null);
        }}
        />

        <div className={styles.text_message}>
          {
            textcheck === true &&(
              "Enter Your Email..."
            )
          }
          {
            textcheck === false &&(
              "Email Already Exists..."
            )
          }
          {
            emailcheck === false &&(
              "Check Your Email Add Characters and @ "
            )
          }
        </div>



        <input className={styles.signup_password}   type="password" 
        placeholder="Enter your password..."
        value={inputpassword}
        onChange={(dets) => {
          setinputpassword(dets.target.value);
          setpasswordcheck(null);
          setlogincheck(null);
        }}
        />

         <div className={styles.password_message}>
           {
            passwordcheck === true &&(
              "Enter Your Password..."
            )
          }
          {
            passwordcheck !== true &&(
              "Add Minimum 2 uppercase, 2 lowercase, 2 numbers, 2 special characters"
            )
          }
        </div>



        <div className={styles.signup_message}>
          {
             logincheck === true &&(
              " logged In Successfully ✅ "
             ) 
          }

           {
             logincheck === false &&(
              " Invalid Email or Password ❌ "
             ) 
          }
        </div>

        <button className={styles.signup_btn}
        onClick={handlecheck}
        >
            Signup
        </button>

        <div className={styles.signup_message}> 
          <button className={styles.loginbtn}
          onClick={() => navigate("/login")}
          >
            Login
          </button>
        </div>
      </div>
      
    </div>
  )
}

export default Signup
