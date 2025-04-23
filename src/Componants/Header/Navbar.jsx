import React from 'react';
import Logo from '../../assets/logo.png';
import { NavLink } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
    return (
        <nav className='bg-[#efefef] py-3'>
            <div className="nav-inner w-11/12 mx-auto flex items-center justify-between">
                <div className="nav-logo flex items-center">
                    <img className='w-11' src={Logo} alt="Logo" />
                    <h1 className='ml-2 font-bold text-2xl'>Phudu</h1>
                </div>
                <div className="nav-menu">
                    <ul className='flex items-center gap-7'>
                        <NavLink to='/' className="nav-link">
                            <li>Home</li>
                        </NavLink>
                        <NavLink to='/myBookings' className="nav-link">
                            <li>My-Bookings</li>
                        </NavLink>
                        <NavLink to='/blogs' className="nav-link">
                            <li>Blogs</li>
                        </NavLink>
                        <NavLink to='/Contact' className="nav-link">
                            <li>Contact Us</li>
                        </NavLink>
                    </ul>
                </div>
                <div className="nav-button">
                    <button className="btn btn-active btn-primary rounded-4xl">Emergency</button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
