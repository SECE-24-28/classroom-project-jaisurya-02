import { useState , useRef } from "react";

const LoginForm=()=>{
    const [username,setUsername]=useState("");
    const handleNameChange =(e)=>{
        setUsername(e.target.value);
    }
    const passwordRef=useRef('');

    const handleSubmit =async (e)=>{
        e.preventDefault();
        console.log(username,passwordRef.current.value);
        const {data} = await axios.post("http://localhost:3000/auth/login",{
            email : username,
            password : passwordRef.current.value
        })
        console.log("Login Response:",data);
        toast.success(data.message);
        sessionStorage.setItem("token",data.token);
        sessionStorage.setItem('isLoggedIn',true);
        navigate('/');
       
    }
    console.log(username,passwordRef.current.value)
    return(
        <div className="w-[300px] mx-auto p-5 flex flex-col gap-4 bg-green-50 rounded-md mt-10 shadow-xl shadow-gray-500">
            <h1 className="text-3xl underline font-bold mb-4">Login</h1>
            <input type="username" 
                   placeholder="Enter Username"
                   className="p-2 rounded-md shadow-xl shadow-gray-300"
                   value={username}
                   onChange={handleNameChange}/>
            <input type="password" 
                   placeholder="Enter Password" 
                   className="p-2 rounded-md shadow-xl shadow-gray-300"
                   ref={passwordRef}/>
            <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded-md w-full hover:bg-blue-600" onClick={handleSubmit}>Submit</button>
        </div>
    )
}
export default LoginForm