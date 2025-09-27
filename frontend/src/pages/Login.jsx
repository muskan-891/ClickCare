import React, { useState } from 'react';
import { Link } from 'react-router-dom';  // Import Link for navigation

const Login = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const handleInputChange = e => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = e => {
        e.preventDefault();
        // Handle login logic here (e.g., validate user credentials, call API, etc.)
        console.log('Logging in with:', formData);
    };

    return (
        <section className="px-5 lg:px-0">
            <div className="w-full max-w-[570px] mx-auto rounded-lg shadow-md md:p-10">
                <h3 className="text-headingColor text-[22px] leading-9 font-bold mb-10">
                    Hello, <span className="text-primaryColor">welcome</span> Back!
                </h3>
                
                <form onSubmit={handleSubmit} className="py-4 mb:py-0">
                    <div className="mb-5">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            className="w-full  py-3 border border-b border-solid-[#0066ff61] focus:outline-none focus:border-b-primaryColor text-[16px] leading-7 text-headingColor placeholder:text-textColor  cursor-pointer"
                            required
                        />
                    </div>
                    <div className="mb-5">
                        <input
                            type="password"
                            placeholder="Password"
                            name="password"
                            value={formData.password}
                            onChange={handleInputChange}
                            className="w-full  py-3 border border-b border-solid-[#0066ff61] focus:outline-none focus:border-b-primaryColor text-[16px] leading-7 text-headingColor placeholder:text-textColor  cursor-pointer"
                            required
                        />
                    </div>
                    <div className="mt-7">
                        <button type="submit" className="w-full text-white bg-primaryColor text-[18px] leading-[30px] rounded-lg  py-3">
                            Login
                        </button>
                    </div>
                    <p className="mt-5 text-center text-textColor">
                        Don't have an account? 
                        <Link to="/register" className="ml-1 font-medium text-primaryColor">Register</Link>
                    </p>
                </form>
            </div>
        </section>
    );
};

export default Login;
