import React from 'react';
import CountUp from 'react-countup';
import iconOne from '../../assets/success-doctor.png';
import iconTwo from '../../assets/success-review.png';
import iconThree from '../../assets/success-patients.png';
import iconFour from '../../assets/success-staffs.png';


const Counter = () => {
    return (
        <div className='counter-area bg-[#efefef] py-10'>
            <div className="couner-inner max-w-11/12 text-center mx-auto">
                <h1 className='font-bold text-2xl mb-3'>We Provide Best Medical Services</h1>
                <p>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. </p>
                <div className="counter-boxes mt-5 flex gap-4 items-center justify-center">

                    <div className="counter-box bg-white rounded-md p-5 w-[180px] text-left">
                        <img className='w-10' src={iconOne} alt="" />
                        <h1 className='text-4xl font-bold py-2'>
                        <CountUp start={0} end={199} />
                        +
                        </h1>
                        <p>Total Doctors</p>
                    </div>

                    <div className="counter-box bg-white rounded-md p-5 w-[180px] text-left">
                        <img className='w-10' src={iconTwo} alt="" />
                        <h1 className='text-4xl font-bold py-2'>
                        <CountUp start={0} end={467} />
                        +
                        </h1>
                        <p>Total Reviews</p>
                    </div>

                    <div className="counter-box bg-white rounded-md p-5 w-[180px] text-left">
                        <img className='w-10' src={iconThree} alt="" />
                        <h1 className='text-4xl font-bold py-2'>
                        <CountUp start={0} end={1900} />
                        +
                        </h1>
                        <p>Patients</p>
                    </div>

                    <div className="counter-box bg-white rounded-md p-5 w-[180px] text-left">
                        <img className='w-10' src={iconFour} alt="" />
                        <h1 className='text-4xl font-bold py-2'>
                        <CountUp start={0} end={300} />
                        +
                        </h1>
                        <p>Total Stuffs</p>
                    </div>
                    

                </div>
            </div>
        </div>
    );
};

export default Counter;