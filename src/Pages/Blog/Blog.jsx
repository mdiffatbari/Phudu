import React from 'react';

const Blog = ({singleBlog}) => {
    return (
        <div className='bg-white mb-5 p-11 rounded-2xl'>
            <h1 className='text-2xl font-bold'>{singleBlog.question}</h1>
            <div className="w-full border-t-2 border-dashed border-gray-200 mx-auto my-2"></div>
            <p>Ans: {singleBlog.answer}</p>
        </div>
    );
};

export default Blog;