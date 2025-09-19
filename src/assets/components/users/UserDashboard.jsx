import React, { useState } from 'react'
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { api_url } from '../helpers/apiHelper';

const UserDashboard = () => {
    const navigate = useNavigate();
    const userName = sessionStorage.getItem("userName");
    const userId = sessionStorage.getItem("userId");
    const [name, setName] = useState("")
    const [mobile, setMobile] = useState("")
    const [email, setEmail] = useState("")
    const [gender, setGender] = useState("")
    const [address, setAddress] = useState("")
    const [profile_image, setProfile_image] = useState("")
    const [refresh, setRefresh] = useState(false);
    const [userData, setUserData] = useState([]);
    const getSingleUser = async () => {
        const response = await fetch(`${api_url}/api/get-single-users/${userId}`);
        const result = await response.json();

        if (result.status === 201) {
            setUserData(result.data);  //  single object set
        } else {
            setUserData({});
        }
    };

    const updateUser = async () => {
        try {
            const formData = new FormData();
            formData.append("userId", userId);
            formData.append("name", name || userData.name);
            formData.append("mobile", mobile || userData.mobile);
            formData.append("email", email || userData.email);
            formData.append("address", address || userData.address);
            if (profile_image) {
                formData.append("profileImage", profile_image); //  match backend
            }

            const response = await fetch(`${api_url}/api/update-users`, {
                method: "POST",
                body: formData,
            });

            const result = await response.json();
            if (result.status === 201) {
                alert(result.message);
                setRefresh(true);
            } else {
                alert(result.message);
            }
        } catch (error) {
            alert(error);
        }
    };


    useEffect(() => {
        getSingleUser();
        // User not logged in
        if (!userName) {
            navigate("/login")
        }
        setRefresh(false)
    }, [refresh])
    const logout = () => {
        sessionStorage.clear();
        navigate("/login")
    }
    return (
        <div className='container py-5 mt-5'>
            <h1 className='text-center'>My Profile</h1>
            <div className="row">
                <div className="col-lg-6 m-auto">
                    <div className="card p-5">
                        <div className="row">
                            <div className="col-lg-4">
                                <img src={`${api_url}/uploads/${userData.profile_image}`} width={'100%'} alt="" />
                            </div>
                            <div className="col-lg-8">
                                <p className='mb-1'>Name : {userData.name}</p>
                                <p className='mb-1'>Email : {userData.email}</p>
                                <p className='mb-1'>Mobile No. : {userData.mobile}</p>
                                <p className='mb-1'>Address : {userData.address}</p>
                                <div className="d-flex justify-content-between">
                                    <button className='btn btn-primary btn-sm' data-bs-toggle="modal" data-bs-target="#exampleModal">Edit Profile</button>
                                    <button className='btn btn-danger' onClick={() => logout()}>Logout</button>
                                </div>


                                <div className="modal fade" id="exampleModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
                                    <div className="modal-dialog modal-lg">
                                        <div className="modal-content">
                                            <div className="modal-header">
                                                <h5 className="modal-title" id="exampleModalLabel">Modal title</h5>
                                                <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                                            </div>
                                            <div className="modal-body">
                                                <div className="row">
                                                    <div className="col-lg-12 mb-3">

                                                        <input type="text" name="name" placeholder="Full Name" className='form-control' defaultValue={userData.name} onChange={(e) => setName(e.target.value)} />
                                                    </div>

                                                    <div className="col-lg-6 mb-3">
                                                        <input type="tel" name="mobile" placeholder="Mobile No." className='form-control' defaultValue={userData.mobile} onChange={(e) => setMobile(e.target.value)} />
                                                    </div>

                                                    <div className="col-lg-6 mb-3">
                                                        <input type="email" name="email" placeholder="Email" className='form-control' defaultValue={userData.email} onChange={(e) => setEmail(e.target.value)} />
                                                    </div>
                                                    <div className="col-lg-5 mb-3">
                                                        <input type="file" name="profile_Image" className='form-control' onChange={(e) => setProfile_image(e.target.files[0])} />
                                                    </div>
                                                    <div className="col-lg-2 mb-3">
                                                        <img src={`${api_url}/uploads/${userData.profile_image}`} width={'100%'} alt="" />
                                                    </div>
                                                    <div className="col-lg-12 mb-3">
                                                        <input type="text" name="address" placeholder="Address" className='form-control' defaultValue={userData.address} onChange={(e) => setAddress(e.target.value)} />
                                                    </div>


                                                </div>
                                            </div>
                                            <div className="modal-footer">
                                                <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                                                <button type="button" className="btn btn-primary" onClick={() => updateUser()}>Update</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default UserDashboard