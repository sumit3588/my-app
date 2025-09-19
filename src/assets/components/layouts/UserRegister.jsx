import React from 'react'
import { useState } from 'react'
import { api_url } from '../helpers/apiHelper'
import { Link, useNavigate } from 'react-router-dom'

const UserRegister = () => {
    const navigate = useNavigate();
    const [name, setName] = useState("")
    const [mobile, setMobile] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [cpassword, setCPassword] = useState("")
    const [gender, setGender] = useState("")
    const [address, setAddress] = useState("")
    const [profile_image, setProfile_image] = useState("")

    const createUser = async () => {
        try {
            if (password !== cpassword) {
                alert("Password not match with confirm password");
                return
            }
            // if (!name ||
            //     !mobile ||
            //     !email ||
            //     !password ||
            //     !gender ||
            //     !address) {
            //     alert("Fill all mandatory fields");
            //     return
            // }
            const formData = new FormData();
            formData.append("name", name);
            formData.append("mobile", mobile);
            formData.append("email", email);
            formData.append("password", password);
            formData.append("gender", gender);
            formData.append("address", address);
            formData.append("profile_Image", profile_image);

            const response = await fetch(`${api_url}/api/user-registration`, {
                method: "POST",
                body: formData // with file / image /doc send data 

                // without image send data
                // body: JSON.stringify({
                //     name,
                //     mobile,
                //     email,
                //     password,
                //     gender,
                //     address,
                // }),
                // headers: {
                //     "Content-Type": "application/json"
                // }
            });
            const result = await response.json();
            if (result.status === 201) {
                alert(result.message);
                navigate("/login")
            } else {
                alert(result.message)
            }

        } catch (error) {
            console.error("Registration Error:", error);
            alert("Something went wrong. Please try again later.");

        }
    }
    return (
        <section className="gradient-custom">
            <div className="container py-5 h-100">
                <div className="row justify-content-center align-items-center h-100">
                    <div className="col-12 col-lg-9 col-xl-7">
                        <div className="card shadow-2-strong card-registration" style={{ borderradius: '15px' }}>
                            <div className="card-body p-4 p-md-5">
                                <h3 className="mb-4 pb-2 pb-md-0 mb-md-5">Registration Form</h3>
                                <form>

                                    <div className="row">
                                        <div className="col-md-6 mb-4">

                                            <div data-mdb-input-init className="form-outline">
                                                <input type="text" name="name" className="form-control form-control-lg" onChange={(e) => setName(e.target.value)} />
                                                <label className="form-label" htmlFor="firstName" >Full Name</label>
                                            </div>

                                        </div>
                                        <div className="col-md-6 mb-4">

                                            <div data-mdb-input-init className="form-outline">
                                                <input type="tel" name="mobile" className="form-control form-control-lg" onChange={(e) => setMobile(e.target.value)} />
                                                <label className="form-label" htmlFor="phoneNumber">Phone Number</label>
                                            </div>

                                        </div>
                                    </div>

                                    <div className="row">
                                        <div className="col-md-6 mb-4 d-flex align-items-center">

                                            <div data-mdb-input-init className="form-outline"><span><i aria-hidden="true" className="fa fa-envelope"></i></span>
                                                <input type="email" name="email" className="form-control form-control-lg" onChange={(e) => setEmail(e.target.value)} />
                                                <label className="form-label" htmlFor="emailAddress">Email</label>
                                            </div>

                                        </div>
                                        <div className="col-md-6 mb-4 pb-2">

                                            <div data-mdb-input-init className="form-outline"><span><i aria-hidden="true" className="fa fa-lock"></i></span>
                                                <input type="password" name="password" className="form-control form-control-lg" onChange={(e) => setPassword(e.target.value)} />
                                                <label className="form-label" htmlFor="password">Password</label>
                                            </div>

                                        </div>
                                    </div>

                                    <div className="row">
                                        <div className="col-md-6 mb-4 pb-2">

                                            <div data-mdb-input-init className="form-outline"><span><i aria-hidden="true" className="fa fa-lock"></i></span>
                                                <input type="password" name="cpassword" className="form-control form-control-lg" onChange={(e) => setCPassword(e.target.value)} />
                                                <label className="form-label" htmlFor="cpassword">Re-type Password</label>
                                            </div>
                                        </div>
                                        <div className="col-md-6 mb-4 pb-2">

                                            <select
                                                className='form-control form-control-lg'
                                                value={gender}
                                                onChange={(e) => setGender(e.target.value)}
                                            >
                                                <option value="">Select Gender</option>
                                                <option value="Male">Male</option>
                                                <option value="Female">Female</option>
                                            </select>
                                            <div className="select_arrow"></div>

                                        </div>
                                    </div>

                                    <div className="row">
                                        <div className="col-lg-6">

                                            <div className="col-lg-12 mb-3"> 
                                                <input type="file" name="profile_Image" className='form-control form-control-lg' onChange={(e) => setProfile_image(e.target.files[0])} />
                                            </div>
                                        </div>

                                        <div className="col-lg-6">

                                            <div className="col-lg-12 mb-3"> 
                                                <input type="text" name="address" placeholder="Address" className='form-control form-control-lg' onChange={(e) => setAddress(e.target.value)} />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-lg-6 mb-3 m-auto">
                                        Already have an account? <Link to={"/login"}>Login</Link>
                                    </div>
                                </form>
                                <div className="col-lg-12 mb-3 m-auto">
                                    <button className="btn btn-primary w-100" onClick={() => createUser()}>Register</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default UserRegister