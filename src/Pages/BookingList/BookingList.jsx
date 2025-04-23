import React from 'react';

const BookingList = ({singleDoctor}) => {
    const{name} = singleDoctor;
    return (
        <div>
            <div className="booking-list-inner">
                <h1>My Today Appointments</h1>
                <p>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience.</p>
                <div className="booking-serial">
                    
                </div>
            </div>
        </div>
    );
};

export default BookingList;