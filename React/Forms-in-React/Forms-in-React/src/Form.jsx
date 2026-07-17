import { useState } from "react"

export default function Form() {

    let [formData, setformData] = useState({
        fullName: "",
        username: "",
        password: "",
    })

    let handleInputChange = (event) => {
        setformData((currData) => {
            return { ...currData, [event.target.name]: event.target.value};
        });
    };

    let handleSubmit = (event) => {
        event.preventDefault();
        console.log(formData);
        setformData({
            fullName: "",
            username: "",
            password: "",
        });
    };

    return(
        <form onSubmit={handleSubmit}>
            <label htmlFor="fullname">Full name : </label>
            <input 
                placeholder="Enter your full name" 
                type="text" 
                value={formData.fullName} 
                onChange={handleInputChange} 
                id="fullName" 
                name="fullName" 
            /> 
            <br></br>
            <label htmlFor="username">Username : </label>
            <input 
                placeholder="Enter username" 
                type="text" 
                value={formData.username} 
                onChange={handleInputChange} 
                id="username" 
                name="username" 
            /> 
            <br></br>
            <label htmlFor="password">Password : </label>
            <input 
                placeholder="Enter username" 
                type="password" 
                value={formData.password}
                onChange={handleInputChange} 
                id="password" 
                name="password" 
            /> 
            <br></br>
            <button>Submit</button>
        </form>
    )
}