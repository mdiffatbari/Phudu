import React from 'react';
import Navbar from '../../Componants/Header/Navbar';
import Footer from '../../Componants/Footer/Footer';
import { Outlet, useNavigation } from 'react-router-dom';
import LoadingSpinner from '../../Componants/Loading/LoadingSpinner';

const Root = () => {
    const navigation = useNavigation();
    const isLoading = navigation.state === "loading";

    return (
        <div>
            <Navbar />
            {isLoading && <LoadingSpinner></LoadingSpinner>}
            <Outlet />
            <Footer />
        </div>
    );
};

export default Root;
