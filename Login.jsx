import { useState } from "react";
import { signInWithEmail } from "./firebase";
import "./style.css";
import { useNavigate } from "react-router-dom";

function Login() {

    let [email, setEmail] = useState("");
    let [password, setPassword] = useState("");
    const navigate = useNavigate();

    function handleEmailChange(e) {
        setEmail(e.target.value);
    }

    function handlePasswordChange(e) {
        setPassword(e.target.value);
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        try 
        {
            const userCredential = await signInWithEmail(email, password);
            console.log("User logged in successfully:", userCredential.user);
            navigate("/profile");
        }
        catch (error)
        {
            console.error("Error logging in:", error.message);
        }
    }

    return (
        <div className="style">
            <h3>Login to Continue</h3>
            <br/>
            <form onSubmit={handleSubmit}>
                <label>Email:</label><br/>
                <input type="email" placeholder="Enter your Email" onChange={handleEmailChange} required></input>

                <br/>

                <label>Password:</label><br/>
                <input type="password" placeholder="Enter your Password" onChange={handlePasswordChange} required></input>

                <br/>

                <button type="submit">Login</button>

                <button type="button" onClick={() => {window.location.href="/signup"}}>Sign Up</button>
                
            </form>
        </div>
    )
}

export default Login;
