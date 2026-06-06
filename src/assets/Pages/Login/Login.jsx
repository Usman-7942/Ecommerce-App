import React,{ useState } from 'react'
import { useNavigate } from "react-router-dom"
import styles from "./Login.module.css"
const Login = () => {

  const [inputemail, setinputemail] = useState("");
  const [inputpassword, setinputpassword] = useState("");
  const [textcheck, settextcheck] = useState(null);
  const [passwordcheck, setpasswordcheck] = useState(null);
  const [logincheck, setlogincheck] = useState(null);
  const navigate = useNavigate();

  let handlecheck = ()=>{

    const Users = JSON.parse(localStorage.getItem("Users")) || [];
    let currentuser = {};

    if(inputemail === "")
    {
      settextcheck(true);
    }

   

     if(inputpassword === "")
    {
      setpasswordcheck(true);
    }


    const user = Users.find((user) => 
      user.email === inputemail && user.password === inputpassword
    );


     if(inputemail !== "" &&  !user)
    {
      settextcheck(false);
    }

   

     if(inputpassword !== "" &&  !user)
    {
      setpasswordcheck(false);
    }


    if(user)
    {
      currentuser ={
        email: inputemail,
        password: inputpassword
      }
      localStorage.setItem("current_User", JSON.stringify(currentuser));
      setlogincheck(true);
      setTimeout(() => {
        navigate("/");
      }, 2000);
    }

    else if(!user)
    {
      setlogincheck(false);
    }

  }
  return (
    <div>
      <div className={styles.login_container}>
        <p className={styles.heading}>
            Login
        </p>

        <input className={styles.login_text}   type="text" 
        placeholder="Enter your email"
        value={inputemail}
        onChange={(dets) => {
          setinputemail(dets.target.value);
          settextcheck(null);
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
              "Enter Correct Email..."
            )
          }
        </div>



        <input className={styles.login_password}   type="password" 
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
            passwordcheck === false &&(
              "Enter Correct Password..."
            )
          }
        </div>



        <div className={styles.login_message}>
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

        <button className={styles.loginbtn}
        onClick={handlecheck}
        >
            Login
        </button>

        <div className={styles.signup_message}>
          Do not Have any account? 
          <button className={styles.signupbtn}
          onClick={() => navigate("/signup")}
          >
            Sign Up
          </button>
        </div>
      </div>
    </div>
  )
}

export default Login
