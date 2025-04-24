import React from 'react';
import { toast } from 'react-toastify';

const BookingList = ({ singleDoctor, onCancel }) => {
    const { name, fee, education, id, speciality } = singleDoctor;

    const handleCancel = () => {
        onCancel(id);
        toast.error(`${name}'s appointment has been canceled!`);
    };

    return (
        <div>
            <div className="booking-list-inner p-10 mb-5 w-11/12 mx-auto rounded-2xl bg-white">
                <div className="booking-serial flex justify-between items-center">
                    <div className="doctor-name">
                        <h1 className='font-bold'>{name}</h1>
                        <p>{education}-{speciality}</p>
                    </div>
                    <div className="fee">
                        <p className=' text-gray-500'>Appointment Fee : {fee} Taka + Vat</p>
                    </div>
                </div>
                <div className="w-full border-t-2 border-dashed border-gray-200 mx-auto my-5"></div>
                <button onClick={handleCancel} className="btn btn-outline btn-error w-full rounded-4xl">
                    Cancel Appointment
                </button>
            </div>
        </div>
    );
};

export default BookingList;
