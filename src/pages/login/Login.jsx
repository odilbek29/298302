import styles from './login.module.css'
import heroImg from "../../../public/a.png"
function Login() {
  return (
    <div className={styles.body}>
         {/* <img src={heroImg} alt="hero-img" /> */}
         <img src="../../../public/a.png" alt="" />
         <div className={styles.loginBox}>
               <h1>Login</h1>
               <input type="text" placeholder='Username' />
               <input type="password" placeholder='Password' /> <br />
               <input type="checkbox" className={styles.check} /> <label htmlFor="ch"> Remember password</label><br />
               <button className={styles.btn}>Login</button>  <br />
               <p>Forgot Password?</p>
               <p>Don’t have account? <a href="/auth/register">Register</a></p>
         </div>
    </div>
  )
}

export default Login