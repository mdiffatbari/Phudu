import React from 'react';
import { useLoaderData, useParams } from 'react-router';

const DoctorDetails = () => {
    const {id} = useParams();
    const doctorId = parseInt(id)
    const data = useLoaderData()
    const singleDoctor = data.find(doctor=>doctor.id === doctorId)

    const {image} = singleDoctor;
    return (
        <div className='doctor-profile'>
            <div className="doctor-profile-inner">

                <div className="top-heading w-11/12 bg-white mx-auto rounded-2xl p-7 text-center">
                    <h1>Doctor’s Profile Details</h1>
                    <p>Our team of highly skilled and compassionate doctors are dedicated to providing the best medical care and treatment tailored to your needs. Each doctor specializes in various fields, ensuring that you receive the highest quality care for your health concerns.</p>
                </div>

            </div>
        </div>
    );
};

export default DoctorDetails;