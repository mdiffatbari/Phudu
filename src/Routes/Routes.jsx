import React, { Component } from 'react';
import {
    createBrowserRouter,
} from "react-router";
import Root from '../Pages/Root/Root';
import ErrorPage from '../Pages/ErrorPage/ErrorPage';
import Home from '../Pages/Home/Home';
import MyBookings from '../Pages/MyBookings/MyBookings';
import DoctorDetails from '../Pages/DoctorDetails/DoctorDetails';

export const router = createBrowserRouter([
    {
        path: "/",
        Component: Root,
        errorElement: <ErrorPage></ErrorPage>,
        children: [
            {
                index: true,
                loader: () => fetch('doctorData.json'),
                path: "/",
                Component: Home
            },
            {
                path: "/myBookings",
                loader: () => fetch('doctorData.json'),
                Component: MyBookings
            },
            {
                path: "/doctorDetails/:id",
                loader: () => fetch('doctorData.json'),
                Component: DoctorDetails
            }

        ]
    },
]);