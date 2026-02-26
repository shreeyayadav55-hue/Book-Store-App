import React from 'react';
import list from '../assets/list.json';
import Cards from './Cards';
import { Link } from 'react-router-dom';

function Course() {
  return (
    <>
    <div className="max-w-screen-2xl container mx-auto md:px-20 px-4"> 
      <div className="mt-28 items-center justify-center text-center">

        <h1 className="text-2xl font-semibold md:text-4xl">
          We're delighted to have you <span className="text-pink-500">Here</span>! :) 
        </h1>
        <p className="mt-12">
          We are thrilled to have you join us on this exciting journey of learning and growth. At our platform, 
          we are committed to providing you with the best educational experience possible. 
          Whether you're here to acquire new skills, explore new subjects, or connect with like-minded individuals, 
          we are here to support you every step of the way.
           Get ready to embark on a rewarding and enriching learning adventure with us!
        </p>

        <Link to="/">
        <button className="bg-pink-500 hover:bg-pink-700 duration-300 text-white font-bold py-2 px-4 rounded-md mt-6">
          Back
        </button>
        </Link>

      </div>
      <div className="mt-12 grid grid-cols-1 md:grid-cols-4 ">
        {
          list.map((item) => (
            <Cards key={item.id} item={item} />
          ))  
        }

      </div>
    </div>
    </>
  );
}

export default Course;
