import React from 'react';
import Navbar from '../../Componants/Header/Navbar';

const ErrorLayout = ({ children }) => {
    return (
        <div>
            <Navbar></Navbar>
            {children}
        </div>
    );
};

export default ErrorLayout;
