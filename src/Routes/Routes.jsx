import {
    createBrowserRouter,
} from "react-router-dom";
import Root from '../Pages/Root/Root';
import ErrorPage from '../Pages/ErrorPage/ErrorPage';
import Home from '../Pages/Home/Home';
import MyBookings from '../Pages/MyBookings/MyBookings';
import DoctorDetails from '../Pages/DoctorDetails/DoctorDetails';
import Blogs from '../Pages/Blogs/Blogs';
import Contact from '../Pages/Contact/Contact';
import DoctorError from "../Pages/DoctorError/DoctorError";
import ErrorLayout from "../Pages/ErrorLayout/ErrorLayout";


const renderWithErrorLayout = (element) => (
    <ErrorLayout>
        {element}
    </ErrorLayout>
);

const loadDoctorData = async () => {
    try {
        const res = await fetch('/doctorData.json');
        if (!res.ok) throw new Error("Failed to fetch");
        return await res.json();
    } catch (err) {
        console.error("Error fetching doctor data:", err.message);
        throw new Response("Doctor data not found", { status: 500 });
    }
};

const loadBlogData = async () => {
    try {
        const res = await fetch('/blogData.json');
        if (!res.ok) throw new Error("Failed to fetch");
        return await res.json();
    } catch (err) {
        throw new Response("Blog data not found", { status: 500 });
    }
};

export const router = createBrowserRouter([
    {
        path: "/",
        Component: Root,
        errorElement: renderWithErrorLayout(<ErrorPage />),
        children: [
            {
                index: true,
                loader: loadDoctorData,
                Component: Home
            },
            {
                path: "/myBookings",
                loader: loadDoctorData,
                Component: MyBookings
            },
            {
                path: "/blogs",
                loader: loadBlogData,
                Component: Blogs
            },
            {
                path: "/contact",
                loader: loadBlogData,
                Component: Contact
            },
            {
                path: "/doctorDetails/:id",
                loader: loadDoctorData,
                Component: DoctorDetails,
                errorElement: <DoctorError></DoctorError>
            }
        ]
    }
]);
