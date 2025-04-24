import React from 'react';

const LoadingSpinner = () => {
    return (
        <div className="fixed top-0 left-0 w-full h-full bg-white bg-opacity-70 flex justify-center items-center z-50">
            <span className="loading loading-bars loading-xl text-primary"></span>
        </div>
    );
};

export default LoadingSpinner;
