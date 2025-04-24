import React from 'react';
import { useLoaderData, useNavigate, useParams } from 'react-router';
import { AiOutlineExclamationCircle } from "react-icons/ai";
import { addToDB } from '../../utility/addToDB';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const DoctorDetails = () => {
    const { id } = useParams();
    const doctorId = parseInt(id);
    const data = useLoaderData();
    const singleDoctor = data.find(doctor => doctor.id === doctorId);

    const { image, name, education, workingHospital, registrationNumber, fee, availableDays, speciality, designation } = singleDoctor;
    const navigate = useNavigate();

    const handleBooking = (id) => {
        const result = addToDB(id);

        if (!result.success) {
            toast.error(result.message || "Already booked!");
            return;
        }

        toast.success(`${name}'s appointment has been booked!`);
        setTimeout(() => {
            navigate("/myBookings");
        }, 900);
    };

    return (
        <div className='doctor-profile'>
            <div className="doctor-profile-inner py-12 w-11/12 mx-auto">
                <div className="top-heading w-11/12 bg-white mx-auto rounded-2xl py-12 px-60 text-center">
                    <h1 className='font-bold text-3xl pb-4'>Doctor’s Profile Details</h1>
                    <p>Our team of highly skilled and compassionate doctors are dedicated to providing the best medical care and treatment tailored to your needs.</p>
                </div>

                <div className="doctor-details-section flex items-center w-11/12 mx-auto bg-white rounded-2xl mt-10 p-10">
                    <div className="left-image w-[40%] rounded-2xl mr-5">
                        <img className='rounded-2xl' src={image} alt="" />
                    </div>
                    <div className="right-content w-[60%]">
                        <h1 className='text-3xl font-semibold'>{name} <span className='text-gray-400 font-normal'>({designation})</span></h1>
                        <p className='text-gray-400 mb-3'><span>{education}</span> - <span>{speciality}</span></p>
                        <p className='text-gray-400'>Working at </p>
                        <h1 className='font-bold'>{workingHospital}</h1>
                        <div className="w-full border-t-2 border-dashed border-gray-200 mx-auto my-2"></div>

                        <div className="registration-number flex items-center">
                            <span className='text-2xl'>®</span>
                            <p>Reg No: {registrationNumber}</p>
                        </div>

                        <div className="w-full border-t-2 border-dashed border-gray-200 mx-auto my-2"></div>
                        <div className="available-day flex items-center py-2">
                            <h1 className='font-bold mr-2'>Availability</h1>
                            {
                                availableDays.map((day) => (
                                    <button key={day} className='btn btn-outline btn-warning mr-3 rounded-4xl btn-sm bg-orange-50'>{day}</button>
                                ))
                            }
                        </div>
                        <p className='font-bold'>Consultation Fee: <span className='font-bold text-[#176AE5]'>Taka: {fee} </span><span className='text-gray-400 font-normal'>(incl. Vat)</span> <span className=' text-[#176AE5] font-normal'>Per consultation</span></p>
                    </div>
                </div>

                <div className="booking-section w-11/12 mx-auto bg-white p-12 mt-10 rounded-2xl">
                    <h1 className='text-2xl pb-2 font-bold text-center'>Book an Appointment</h1>
                    <div className="w-full border-t-2 border-dashed border-gray-200 mx-auto my-2"></div>
                    <div className="availability flex justify-between items-center py-3">
                        <h1 className='font-bold'>Availability</h1>
                        <button className='btn btn-outline bg-green-100 border-green-500 text-green-500 rounded-4xl btn-sm'>Doctor Available Today</button>
                    </div>
                    <div className="w-full border-t-1 border-gray-200 mx-auto my-2"></div>

                    <div className="warning-message flex items-center gap-2 bg-[#ffa2002c] rounded-2xl p-1 justify-center mt-4">
                        <AiOutlineExclamationCircle color="#FFA000" />
                        <p className='text-[#FFA000]'>Due to high patient volume, we are currently accepting appointments for today only. We appreciate your understanding and cooperation.</p>
                    </div>

                    <ToastContainer
                        position="top-right"
                        autoClose={2000}
                        hideProgressBar={false}
                        newestOnTop={false}
                        closeOnClick
                        rtl={false}
                        pauseOnFocusLoss
                        draggable
                        pauseOnHover
                        theme="colored"
                    />
                    <button onClick={() => handleBooking(id)} className="btn btn-primary w-full rounded-4xl mt-5">Book Appointment Now</button>
                </div>
            </div>
        </div>
    );
};

export default DoctorDetails;
