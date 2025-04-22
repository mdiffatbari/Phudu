import React from 'react';
import bannerImage from '../../assets/banner-img-1.png'
import bannerImage2 from '../../assets/banner2.jpg'

const Banner = () => {
    return (
        <div className="banner-section bg-[#efefef] pb-6">
            <div className="banner-inner w-11/12 mx-auto text-center border-2 border-white rounded-2xl p-10 bg-gradient-to-b from-[#efefef] to-white">
                <h1 className='font-bold text-3xl'>Dependable Care, Backed by Trusted <br />Professionals.</h1>
                <p className='py-5'>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a <br /> routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.</p>
                <div className="search-area flex gap-3 justify-center mb-5">
                <input type="text" placeholder="Search any doctor..." className="input input-md w-[600px] bg-white rounded-4xl" />
                <button className="btn btn-active btn-primary rounded-4xl">Search Now</button>
                </div>
                <div className="banner-image flex gap-4 w-[400px] justify-center mx-auto">
                    <img className='' src={bannerImage} alt="" />
                    <img className='rounded-lg' src={bannerImage2} alt="" />
                </div>
            </div>
        </div>
    );
};

export default Banner;
