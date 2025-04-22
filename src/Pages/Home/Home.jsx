import React from 'react';
import Banner from '../../Componants/Banner/Banner';
import Counter from '../../Componants/Counter/Counter';
import Doctors from '../Doctors/Doctors';
import { useLoaderData } from 'react-router';

const Home = () => {
    const data = useLoaderData();
    return (
        <div>
            <Banner></Banner>
            <Doctors data={data}></Doctors>
            <Counter></Counter>
        </div>
    );
};

export default Home;