import React from 'react';
import Logo from '../../assets/logo.png';
import Facebook from '../../assets/facebook.png'
import X from '../../assets/twitter.png'
import LinkedIn from '../../assets/linkedin.png'
import Youtube from '../../assets/youtube.png'
import { NavLink } from 'react-router-dom';
import './Footer.css'

const Footer = () => {
    return (
        <div className="footer bg-white py-11">
            <div className="footer-inner w-11/12 flex flex-col items-center">
                <div className="footer-logo pb-4">
                    <div className="nav-logo flex items-center">
                        <img className='w-11' src={Logo} alt="" />
                        <h1 className='ml-2 font-bold text-2xl'>Phudu</h1>
                    </div>
                </div>
                <div className="footer-menu">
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

                {/* ===========divider======= */}
                <div className="flex justify-center py-6">
                    <div className="w-[650px] bg-gray-300 h-[1px]"></div>
                </div>

                <div className="footer-social-icons flex justify-center gap-4">
                    <a href="https://www.facebook.com/mdiffatbari" target='blank'><img className='w-7' src={Facebook} alt="" /></a>
                    <a href="https://x.com/mdiffatbari" target='blank'><img className='w-7' src={X} alt="" /></a>
                    <a href="https://www.linkedin.com/in/mdiffatbari/" target='blank'><img className='w-7' src={LinkedIn} alt="" /></a>
                    <a href="https://www.youtube.com/" target='blank'><img className='w-7' src={Youtube} alt="" /></a>
                </div>
            </div>
        </div>
    );
};

export default Footer;