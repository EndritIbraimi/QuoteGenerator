import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../context/UserContext";
import { useContext } from "react";

export const Login = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState(null);

    const navigate = useNavigate();
    const {setUser} = useContext(UserContext);

    const handleUsernameChange = (e) => {
        setUsername(e.target.value);
    }
    const handlePasswordChange = (e) => {
        setPassword(e.target.value);
    }
    const handleSubmit = (e) => {
        e.preventDefault()
        if (username === "endrit" && password === "911") {
            setUser({name:username})
            navigate("/home")
        }
        else {
            setError("Invalid username or password. Please try again.")
        }
    }
    
    return (
        <>
            <form onSubmit={handleSubmit}>
                Username:
                <input type="text" value={username} onChange={handleUsernameChange} />
                Password:
                <input type="password" value={password} onChange={handlePasswordChange} />
                <button type="submit">Login</button>
                {error && <p style={{color: "red"}}>{error}</p>}
            </form>
        </>
    )
}