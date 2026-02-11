import { useState } from "react";

const Login = () => {

    const [userName, setUserName] = useState("");
    const [passWord, setPassWord] = useState("");

    const buttonClicked = (event) => {
        event.preventDefault();
        console.log(userName, passWord);
    }


    return (
        <>
            <form onSubmit={buttonClicked}>
            <h1>Login</h1>
            <input type="text"
                placeholder="Username..."
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
            ></input><br /><br />
            <input type="password"
                placeholder="Password..."
                value={passWord}
                onChange={(e) => setPassWord(e.target.value)}
            ></input><br /><br />
            <button >Login</button>
        </form>
        
        </>
    )
}

export default Login
