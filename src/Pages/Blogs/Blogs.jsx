import React from 'react';
import Blog from '../Blog/Blog';
import { useLoaderData } from 'react-router';

const Blogs = () => {
    const data = useLoaderData();
    return (
        <div>
            <div className="blog-inner w-11/12 mx-auto py-12">
                <h1 className='text-3xl font-bold text-center mb-6'>Blogs</h1>
                {
                    data.map((singleBlog)=><Blog singleBlog={singleBlog}></Blog>)
                }
            </div>
        </div>
    );
};

export default Blogs;