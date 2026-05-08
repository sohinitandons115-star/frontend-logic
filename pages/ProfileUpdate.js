import React, {useState} from "react";

const ProfileUpdate = () => {
    const[formData, setFormData] = useState({
        username:'',
        phone:'',
        bio:''
    });
    const[errors,setErrors] = useState({});
    const validate = (name,value)=>{
        let msg = '';
        if(name==='username' && !value.trim()) msg = 'Username is required';
        if(name==='phone' && !/^\d{10}$/.test(value)) msg = 'Phone numbers must be 10 digits';
        if(name==='bio' && value.length < 20) msg = 'Bio must be 20 words';
        setErrors(prev => ({...prev,[name]: msg}));
    };

    const isInvalid = !formData.username || !!errors.username || !!errors.phone || !!errors.bio;

    return(
        <form>
            <input name="username" onChange={handleChange}/>
            <span className="error-text">{errors.username}</span>
            <input name="phone" onChange={handleChange}/>
            <span className="error-text">{errors.phone}</span>
            <button disabled={isInvalid}>Update profile</button>
        </form>
    );
};