import React from 'react';
import Logo from '../../assets/logo.png';
import { Link } from 'react-router';

const Navbar = () => {
    return (
        <nav className='bg-[#efefef] py-3'>
            <div className="nav-inner w-11/12 mx-auto flex items-center justify-between">
                <div className="nav-logo flex items-center">
                    <img className='w-11' src={Logo} alt="" />
                    <h1 className='ml-2 font-bold text-2xl'>Phudu</h1>
                </div>
                <div className="nav-menu">
                    <ul className='flex items-center gap-7'>
                        <Link to='/'>
                            <li>
                                Home
                            </li>
                        </Link>
                        <Link to='/myBookings'>
                            <li>
                                My-Bookings
                            </li>
                        </Link>
                        <li>
                            Blogs
                        </li>
                        <li>
                            Contact Us
                        </li>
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