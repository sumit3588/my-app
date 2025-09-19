import React from 'react'
import { Outlet,Link } from 'react-router-dom'

const UserLayouts = () => {
    return (
        <div>
            <div>

                <header id="header" className="header d-flex align-items-center fixed-top">
                    <div className="header-container container-fluid container-xl position-relative d-flex align-items-center justify-content-between">

                        <a href="index.html" className="logo d-flex align-items-center me-auto me-xl-0">
                            <img src="assets/img/logo.png" alt="" />
                            <h1 className="sitename">iLanding</h1>
                        </a>

                        <nav id="navmenu" className="navmenu">
                            <ul>
                                <li><a href="/" className="/">Home</a></li>
                                <li><a href="#about">About</a></li>
                                <li><a href="#features">Features</a></li>
                                <li><a href="#services">Services</a></li>
                                <li><a href="#pricing">Pricing</a></li>
                                <li className="dropdown"><a href="#"><span>Dropdown</span> <i className="bi bi-chevron-down toggle-dropdown"></i></a>
                                    <ul>
                                        <li><a href="#">Dropdown 1</a></li>
                                        <li className="dropdown"><a href="#"><span>Deep Dropdown</span> <i className="bi bi-chevron-down toggle-dropdown"></i></a>
                                            <ul>
                                                <li><a href="#">Deep Dropdown 1</a></li>
                                                <li><a href="#">Deep Dropdown 2</a></li>
                                                <li><a href="#">Deep Dropdown 3</a></li>
                                                <li><a href="#">Deep Dropdown 4</a></li>
                                                <li><a href="#">Deep Dropdown 5</a></li>
                                            </ul>
                                        </li>
                                        <li><a href="#">Dropdown 2</a></li>
                                        <li><a href="#">Dropdown 3</a></li>
                                        <li><a href="#">Dropdown 4</a></li>
                                    </ul>
                                </li>
                                <li><a href="#contact">Contact</a></li>
                            </ul>
                            <i className="mobile-nav-toggle d-xl-none bi bi-list"></i>
                        </nav>
                        <Link className="btn-getstarted" to={"/login"}>Login</Link>
                    </div>
                </header>

                <footer id="footer" className="footer ">
                    <Outlet />
                    <div className="container footer-top ">
                        <div className="row gy-4">
                            <div className="col-lg-4 col-md-6 footer-about">
                                <a href="index.html" className="logo d-flex align-items-center">
                                    <span className="sitename">iLanding</span>
                                </a>
                                <div className="footer-contact pt-3">
                                    <p>A108 Adam Street</p>
                                    <p>New York, NY 535022</p>
                                    <p className="mt-3"><strong>Phone:</strong> <span>+1 5589 55488 55</span></p>
                                    <p><strong>Email:</strong> <span>info@example.com</span></p>
                                </div>
                                <div className="social-links d-flex mt-4">
                                    <a href=""><i className="bi bi-twitter-x"></i></a>
                                    <a href=""><i className="bi bi-facebook"></i></a>
                                    <a href=""><i className="bi bi-instagram"></i></a>
                                    <a href=""><i className="bi bi-linkedin"></i></a>
                                </div>
                            </div>

                            <div className="col-lg-2 col-md-3 footer-links">
                                <h4>Useful Links</h4>
                                <ul>
                                    <li><a href="#">Home</a></li>
                                    <li><a href="#">About us</a></li>
                                    <li><a href="#">Services</a></li>
                                    <li><a href="#">Terms of service</a></li>
                                    <li><a href="#">Privacy policy</a></li>
                                </ul>
                            </div>

                            <div className="col-lg-2 col-md-3 footer-links">
                                <h4>Our Services</h4>
                                <ul>
                                    <li><a href="#">Web Design</a></li>
                                    <li><a href="#">Web Development</a></li>
                                    <li><a href="#">Product Management</a></li>
                                    <li><a href="#">Marketing</a></li>
                                    <li><a href="#">Graphic Design</a></li>
                                </ul>
                            </div>

                            <div className="col-lg-2 col-md-3 footer-links">
                                <h4>Hic solutasetp</h4>
                                <ul>
                                    <li><a href="#">Molestiae accusamus iure</a></li>
                                    <li><a href="#">Excepturi dignissimos</a></li>
                                    <li><a href="#">Suscipit distinctio</a></li>
                                    <li><a href="#">Dilecta</a></li>
                                    <li><a href="#">Sit quas consectetur</a></li>
                                </ul>
                            </div>

                            <div className="col-lg-2 col-md-3 footer-links">
                                <h4>Nobis illum</h4>
                                <ul>
                                    <li><a href="#">Ipsam</a></li>
                                    <li><a href="#">Laudantium dolorum</a></li>
                                    <li><a href="#">Dinera</a></li>
                                    <li><a href="#">Trodelas</a></li>
                                    <li><a href="#">Flexo</a></li>
                                </ul>
                            </div>

                        </div>
                    </div>

                    <div className="container copyright text-center mt-4">
                        <p>© <span>Copyright</span> <strong className="px-1 sitename">iLanding</strong> <span>All Rights Reserved</span></p>
                        <div className="credits">
                            All the links in the footer should remain intact.
                            You can delete the links only if you've purchased the pro version.
                            Licensing information: https://bootstrapmade.com/license/
                            Purchase the pro version with working PHP/AJAX contact form: [buy-url]
                            Designed by <a href="https://bootstrapmade.com/">BootstrapMade</a>
                        </div>
                    </div>

                </footer>
            </div>
        </div>
    )
}

export default UserLayouts