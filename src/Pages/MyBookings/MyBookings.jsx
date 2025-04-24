import React, { useEffect, useState } from 'react';
import { Link, useLoaderData } from 'react-router';
import { getStroedItem, removeFromDB } from '../../utility/addToDB';
import BookingList from '../BookingList/BookingList';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from 'recharts';


const getPath = (x, y, width, height) => (
  `M${x},${y + height}
   C${x + width / 3},${y + height} ${x + width / 2},${y + height / 3} ${x + width / 2}, ${y}
   C${x + width / 2},${y + height / 3} ${x + 2 * width / 3},${y + height} ${x + width}, ${y + height}
   Z`
);

const TriangleBar = (props) => {
  const { fill, x, y, width, height } = props;
  return <path d={getPath(x, y, width, height)} stroke="none" fill={fill} />;
};

const MyBookings = () => {
  const [myBookings, setMyBookings] = useState([]);
  const data = useLoaderData();

  useEffect(() => {
    const stroedItemData = getStroedItem();
    const convertedItemData = stroedItemData.map(id => parseInt(id));
    const myBookingList = data.filter(item => convertedItemData.includes(item.id));
    setMyBookings(myBookingList);
  }, []);

  const handleCancel = (id) => {
    removeFromDB(id);
    setMyBookings(prev => prev.filter(item => item.id !== id));
  };

  // Generate chart data
  const chartData = myBookings.map(item => ({
    name: item.name,
    fee: parseInt(item.fee),
  }));

  return (
    <div>
      <ToastContainer />

      {myBookings.length === 0 ? (
        <div className="mybookings-section p-40">
          <div className="my-bookings-inner w-11/12 mx-auto text-center">
            <h1 className='text-3xl font-bold'>You have not booked any appointment yet</h1>
            <p className='py-6 text-gray-400'>
              Our team of highly skilled and compassionate doctors are dedicated to providing the best medical care and treatment tailored to your needs.
            </p>
            <Link to='/'><button className="btn btn-active btn-primary">Book an Appointment</button></Link>
          </div>
        </div>
      ) : (
        <>
          <div className="w-11/12 mx-auto mt-10 bg-white p-8 rounded-2xl">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <XAxis dataKey="name" />
                <YAxis />
                <Bar dataKey="fee" fill="#8884d8" shape={<TriangleBar />} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <h1 className='text-3xl font-semibold mb-4 text-center mt-8'>My Today Appointments</h1>
          <p className='text-gray-500 mb-6 text-center'>
            Our platform connects you with verified, experienced doctors across various specialties — all at your convenience.
          </p>

          {myBookings.map(b => (
            <BookingList key={b.id} singleDoctor={b} onCancel={handleCancel} />
          ))}
        </>
      )}
    </div>
  );
};

export default MyBookings;
