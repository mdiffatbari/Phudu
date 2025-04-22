import React from 'react';
import Logo from '../../assets/logo.png';
import Facebook from '../../assets/facebook.png'
import X from '../../assets/twitter.png'
import LinkedIn from '../../assets/linkedin.png'
import Youtube from '../../assets/youtube.png'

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
                        <li>
                            <a href="#" className="text-[rgba(15,15,15,0.7)]">Home</a>
                        </li>
                        <li>
                            <a href="#" className="text-[rgba(15,15,15,0.7)]">My-Bookings</a>
                        </li>
                        <li>
                            <a href="#" className="text-[rgba(15,15,15,0.7)]">Blogs</a>
                        </li>
                        <li>
                            <a href="#" className="text-[rgba(15,15,15,0.7)]">Contact Us</a>
                        </li>
                    </ul>
                </div>

                {/* ===========divider======= */}
                <div className="flex justify-center py-6">
                    <div className="w-[650px] bg-gray-300 h-[1px]"></div>
                </div>

                <div className="footer-social-icons flex justify-center gap-4">
                    <a href="https://www.google.com/" target='blank'><img className='w-7' src={Facebook} alt="" /></a>
                    <a href="https://www.google.com/" target='blank'><img className='w-7' src={X} alt="" /></a>
                    <a href="https://www.google.com/" target='blank'><img className='w-7' src={LinkedIn} alt="" /></a>
                    <a href="https://www.google.com/" target='blank'><img className='w-7' src={Youtube} alt="" /></a>
                </div>
            </div>
        </div>
    );
};

export default Footer;