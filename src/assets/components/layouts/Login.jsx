import React, { useState, useEffect } from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { api_url } from '../helpers/apiHelper';

const Login = () => {
    const navigate = useNavigate();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const getLogin = async () => {
        try {
            const response = await fetch(`${api_url}/api/user-login`, {
                method: "POST",
                body: JSON.stringify({ username, password }),
                headers: { "Content-Type": "application/json" }
            });
            const result = await response.json();
            console.log("Login Response:", result);

            if (result.status === 201) {
                alert(result.message);
                // MongoDB uses _id
                sessionStorage.setItem("userId", result.data._id);
                sessionStorage.setItem("userName", result.data.name);
                navigate("/users"); // dashboard route
            } else {
                alert(result.message);
            }
        } catch (error) {
            alert(error);
        }
    };

    // If user already logged in
    useEffect(() => {
        const userName = sessionStorage.getItem("userName");
        if (userName) navigate("/users");
    }, [navigate]);

    return (
        <div>
            <Outlet />
            <section className="vh-100 gradient-custom">
                <div className="container py-5 h-100">
                    <div className="row d-flex justify-content-center align-items-center h-100">
                        <div className="col-12 col-md-8 col-lg-6 col-xl-5">
                            <div className="card bg-dark text-white" style={{ borderRadius: '1rem' }}>
                                <div className="card-body p-5 text-center">
                                    <div className="mb-md-5 mt-md-4 pb-5">
                                        <h2 className="fw-bold mb-2 text-light">Login</h2>
                                        <p className="text-white-50 mb-5">Please enter your login and password!</p>

                                        <input
                                            type="text"
                                            placeholder="Username"
                                            className="form-control mb-3"
                                            onChange={(e) => setUsername(e.target.value)}
                                        />
                                        <input
                                            type="password"
                                            placeholder="Password"
                                            className="form-control mb-3"
                                            onChange={(e) => setPassword(e.target.value)}
                                        />

                                        <button
                                            className="btn btn-outline-light btn-lg px-5"
                                            onClick={getLogin}
                                        >
                                            Login
                                        </button>

                                        <p className="mt-4">
                                            Don't have an account?{' '}
                                            <Link to={'/user-register'} className="text-white-50 fw-bold">
                                                Register
                                            </Link>
                                        </p>

                                        <div className="d-flex justify-content-center text-center mt-4 pt-1">
                                            <a href="#!" className="text-white"><i className="fab fa-facebook-f fa-lg"></i></a>
                                            <a href="#!" className="text-white"><i className="fab fa-twitter fa-lg mx-4 px-2"></i></a>
                                            <a href="#!" className="text-white"><i className="fab fa-google fa-lg"></i></a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Login;
