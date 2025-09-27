import React, { useState } from 'react'; 
import { Link } from 'react-router-dom'; 
import signupImg from "../assets/images/signup.gif";

const Signup = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'patient',
        gender: ''
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };
    
    const submitHandler = async event => {
        event.preventDefault()
    }

    return (
        <section className='px-5 xl:px-0'>
            <div className='max-w-[1170px] mx-auto'>
                <div className='grid grid-cols-1 gap-8 lg:grid-cols-2'>
                    {/* Left Column (Image Section) */}
                    <div className='hidden rounded-l-lg lg:block bg-primaryColor-l'>
                        <figure className='rounded-l-lg'>
                            <img src={signupImg} alt="Signup Animation" className='w-full rounded-l-lg' />
                        </figure>
                    </div>

                    {/* Right Column (Signup Form) */}
                    <div className='py-10 rounded-l-lg lg:pl-16'>
                        <h3 className='text-headingColor text-[22px] leading-9 font-bold mb-10'>Create an <span>account</span></h3>
                        <form onSubmit={submitHandler}>
                            <div className="mb-5">
                                <input
                                    type="text"
                                    placeholder="Your Name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    className="w-full pr-3 py-3 border-b border-solid border-[#0066ff61] focus:outline-none focus:border-b-primaryColor text-[16px] leading-7 text-headingColor placeholder:text-textColor cursor-pointer"
                                    required
                                />
                            </div>

                            <div className="mb-5">
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    className="w-full pr-3 py-3 border-b border-solid border-[#0066ff61] focus:outline-none focus:border-b-primaryColor text-[16px] leading-7 text-headingColor placeholder:text-textColor cursor-pointer"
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
                                    className="w-full pr-3 py-3 border-b border-solid border-[#0066ff61] focus:outline-none focus:border-b-primaryColor text-[16px] leading-7 text-headingColor placeholder:text-textColor cursor-pointer"
                                    required
                                />
                            </div>

                            <div className='flex items-center justify-between mb-5'>
                                <label className='font-bold text-headingColor text-[16px] leading-7'>
                                    Are you a:
                                    <select
                                        name='role'
                                        value={formData.role}
                                        onChange={handleInputChange}
                                        className='font-semibold text-textColor text-[15px] leading-7 px-4 py-3 focus:outline-none'
                                    >
                                        <option value="patient">Patient</option>
                                        <option value="other">Other</option>
                                    </select>
                                </label>

                                <label className='font-bold text-headingColor text-[16px] leading-7'>
                                    Gender:
                                    <select
                                        name='gender'
                                        value={formData.gender}
                                        onChange={handleInputChange}
                                        className='font-semibold text-textColor text-[15px] leading-7 px-4 py-3 focus:outline-none'
                                    >
                                        <option value="">Select</option>
                                        <option value="male">Male</option>
                                        <option value="female">Female</option>
                                    </select>
                                </label>
                            </div>

                            <div className="mt-7">
                                <button type="submit" className="w-full text-white bg-primaryColor text-[18px] leading-[30px] rounded-lg py-3">
                                    Sign Up
                                </button>
                            </div>

                            <p className="mt-5 text-center text-textColor">
                                Already have an account? 
                                <Link to="/login" className="ml-1 font-medium text-primaryColor">Login</Link>
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Signup;
