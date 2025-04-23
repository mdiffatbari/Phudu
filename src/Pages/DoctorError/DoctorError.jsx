import React from 'react';
import { NavLink } from 'react-router-dom';

const DoctorError = () => {
    return (
        <div className='p-20'>
            <div className="no-doctor-inner w-11/12 mx-auto text-center bg-white p-12 rounded-2xl">
            <h1 className='text-3xl font-bold mb-5'>No Doctor Found</h1>
            <NavLink to='/'><button className="btn btn-primary">View all doctor</button></NavLink>
            </div>
        </div>
    );
};

export default DoctorError;