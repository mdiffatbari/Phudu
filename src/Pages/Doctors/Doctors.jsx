import React, { Suspense, useState } from 'react';
import Doctor from '../Doctor/Doctor';

const Doctors = ({ data }) => {
    const [showAll, setShowAll] = useState(false);

    const visibleDoctors = showAll ? data : data.slice(0, 6);

    return (
        <div className="doctors-section bg-[#efefef] py-12">
            <div className="doctors-inner w-11/12 mx-auto">
                <h1 className='flex justify-center text-3xl font-bold'>Our Best Doctors</h1>
                <p className='flex justify-center text-center py-5 text-[#0F0F0F] mb-5'>
                    Our platform connects you with verified, experienced doctors across various specialties — all at your convenience.
                    Whether it's a <br /> routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.
                </p>
            </div>

            {/* ===========DOCTORS DYNAMIC DATA============= */}
            <div className="doctors-data">
                <Suspense fallback={<span>Loading...</span>}>
                    <div className="doctors-single-item grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-11/12 mx-auto">
                        {
                            visibleDoctors.map((singleDoctor) => (
                                <Doctor key={singleDoctor.id} singleDoctor={singleDoctor} />
                            ))
                        }
                    </div>
                </Suspense>
            </div>

            {!showAll && (
                <div className="view-all-btn w-11/12 mx-auto text-center mt-6">
                    <button className="btn btn-primary" onClick={() => setShowAll(true)}>Show All</button>
                </div>
            )}
        </div>
    );
};

export default Doctors;
