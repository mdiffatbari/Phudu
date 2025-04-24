import React from 'react';
import errorJpg from '../../assets/error-page.jpg'
import { NavLink } from 'react-router-dom';

const ErrorPage = () => {
    return (
        <div className='p-12 '>
            <div className="f-inner w-11/12 mx-auto text-center">
            <img className='rounded-2xl mx-auto w-[500px]' src={errorJpg} alt="" />
            <h1 className='py-5 font-bold'>Page Not Found</h1>
            <NavLink to='/'><button className="btn btn-primary">Back To Home</button></NavLink>
            </div>
        </div>
    );
};

export default ErrorPage;