import React, { useEffect, useState } from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';

const AdminLayouts = () => {
  const [toggleSidebar, setToggleSidebar] = useState(false);
  const [mobToggleSidebar, setMobToggleSidebar] = useState(false);
  const navigate = useNavigate();
  const adminName = sessionStorage.getItem("adminName");
  const adminEmail = sessionStorage.getItem("adminEmail");

  useEffect(() => {
    // User not logged in
    if (!adminName) {
      navigate("/admin-login");
    }
  }, [adminName, navigate]); 

  const logout = () => {
    sessionStorage.clear();
    navigate("/admin-login");
  };

  return (
    <div className="d-flex">
      {/* Sidebar */}
      <div className="sidebar pe-4 pb-3">
        <nav className="navbar bg-light navbar-light">
          <Link to="/" className="navbar-brand mx-4 mb-3">
            <h3 className="text-primary">
              <i className="fa fa-hashtag me-2"></i>DASHMIN
            </h3>
          </Link>
          <div className="d-flex align-items-center ms-4 mb-4">
            <div className="position-relative">
              <img
                className="rounded-circle"
                src="/assets/img/user.jpg"
                alt=""
                style={{ width: '40px', height: '40px' }}
              />
              <div className="bg-success rounded-circle border border-2 border-white position-absolute end-0 bottom-0 p-1"></div>
            </div>
            <div className="ms-3">
              <h6 className="mb-0">{adminName || "Admin"}</h6>
              <span>Admin</span>
            </div>
          </div>
          <div className="navbar-nav w-100">
            <Link to="/admins" className="nav-item nav-link active">
              <i className="fa fa-tachometer-alt me-2"></i>Dashboard
            </Link>
            <Link to="/admins/users-management" className="nav-item nav-link">
              <i className="fa fa-keyboard me-2"></i>Users info
            </Link>
            <button onClick={logout} className="nav-item nav-link btn btn-link text-start">
              <i className="fa fa-sign-out-alt me-2"></i>Logout
            </button>
          </div>
        </nav>
      </div>

      {/* Content */}
      <div className="content flex-grow-1">
        {/* Navbar */}
        <nav className="navbar navbar-expand bg-light navbar-light sticky-top px-4 py-0">
          <Link to="/" className="navbar-brand d-flex d-lg-none me-4">
            <h2 className="text-primary mb-0">
              <i className="fa fa-hashtag"></i>
            </h2>
          </Link>
          <button className="sidebar-toggler flex-shrink-0" onClick={() => setToggleSidebar(!toggleSidebar)}>
            <i className="fa fa-bars"></i>
          </button>
          <form className="d-none d-md-flex ms-4">
            <input className="form-control border-0" type="search" placeholder="Search" />
          </form>

          <div className="navbar-nav align-items-center ms-auto">
            <div className="nav-item dropdown">
              <a href="#" className="nav-link dropdown-toggle" data-bs-toggle="dropdown">
                <i className="fa fa-bell me-lg-2"></i>
                <span className="d-none d-lg-inline-flex">Notifications</span>
              </a>
              <div className="dropdown-menu dropdown-menu-end bg-light border-0 rounded-0 rounded-bottom m-0">
                <a href="#" className="dropdown-item">
                  <h6 className="fw-normal mb-0">Profile updated</h6>
                  <small>15 minutes ago</small>
                </a>
                <hr className="dropdown-divider" />
                <a href="#" className="dropdown-item text-center">See all notifications</a>
              </div>
            </div>

            <div className="nav-item dropdown">
              <a href="#" className="nav-link dropdown-toggle" data-bs-toggle="dropdown">
                <img
                  className="rounded-circle me-lg-2"
                  src="/assets/img/user.jpg"
                  alt=""
                  style={{ width: '40px', height: '40px' }}
                />
                <span className="d-none d-lg-inline-flex">{adminName || "John Doe"}</span>
              </a>
              <div className="dropdown-menu dropdown-menu-end bg-light border-0 rounded-0 rounded-bottom m-0">
                <a href="#" className="dropdown-item">My Profile</a>
                <a href="#" className="dropdown-item">Settings</a>
                <button onClick={logout} className="dropdown-item">Log Out</button>
              </div>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <div className="p-4">
          <Outlet />
        </div>
      </div>
    </div>
  )
}

export default AdminLayouts;
