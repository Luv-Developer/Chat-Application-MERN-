import {Link} from "react-router-dom"
const Homepage = () =>{
    return(
        <>
         <div class="bubbles" id="bubbles"></div>
    
    <div class="container">
        <h1>Welcome to LuvToChat</h1>
        <div class="btn-container">
            <Link to = "/login">
            <button class="btn login-btn">Login</button>
            </Link>
            <Link to = "/register">
            <button class="btn register-btn">Register</button>
            </Link>
            <Link to = "/profile">
            <button class="btn profile-btn">Profile</button>
            </Link>
        </div>
    </div>
        </>
    )
}
export default Homepage