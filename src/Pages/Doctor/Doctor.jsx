import React from 'react';
import { Link } from 'react-router';

const Doctor = ({ singleDoctor }) => {
    const { name, image, education, experience, registrationNumber, id, speciality } = singleDoctor;
    return (
        <div className='doctor-item'>

            <div className="doctor-inner">

                <div className=" bg-white shadow-sm p-6 rounded-2xl">
                    <figure className="">
                        <img
                            src={image}
                            alt="Doctor"
                            className="rounded-xl h-[250px] w-full" />
                    </figure>
                    <div className="card-body items-start text-left">
                        <div className="buttons-div z-50">
                        <button className="btn btn-outline btn-success rounded-4xl btn-sm bg-green-50">Available</button>
                        <button className="btn btn-outline btn-primary rounded-4xl ml-2 btn-sm bg-blue-50 hover:text-blue-700">{experience} experience</button>
                        </div>
                        <h2 className="card-title font-bold">{name}</h2>
                        <p><span>{education}</span> - <span>{speciality}</span></p>
                        {/* ==========border========== */}
                        <div className="w-full border-t-2 border-dashed border-gray-200 mx-auto my-2"></div>

                        <div className="registration-number flex items-center justify-center">
                            <span className='text-2xl'>®</span>
                            <p>Reg No: {registrationNumber}</p>
                        </div>
                        <div className="card-actions w-full">
                            <Link to={`/doctorDetails/${id}`} className='w-full'><button className="btn btn-outline btn-primary w-full rounded-4xl">View Details</button></Link>
                        </div>
                    </div>
                </div>

            </div>

        </div>
    );
};

export default Doctor;