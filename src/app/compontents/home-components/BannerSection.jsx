"use client";
import React, {useState} from "react";
import { IoIosClose } from "react-icons/io";
export default function BannerSection() {

  let [modal,setModal] = useState(false);


  let openEnquireModal = () => {
    console.log("Enquire Now button clicked");
  };
  return (
    <>
      <div
        className={`w-[350px]  duration-300 fixed ${modal ? 'top-[50%]' : 'top-[-1000px]'} left-1/2  -translate-x-1/2-translate-y-1/2`}
      >
        

        <form className="bg-white p-6 rounded shadow-md">
          
          <h2 className="text-2xl font-bold relative mb-4">
            More Details
            <button type="button" 
            onClick={()=>setModal(false)}
            className="absolute top-0 right-0 text-gray-500 hover:text-gray-700 cursor-pointer focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2">
              
              <IoIosClose />
            </button>
          </h2>
          <div className="mb-4">
            <label
              htmlFor="name"
              className="block text-sm font-medium text-gray-700"
            >
              Name
            </label>
            <input
              type="text"
              id="name"
              className="mt-1 block w-full border border--grey rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <div className="mb-4">
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              className="mt-1 block w-full border border--grey rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <div className="mb-4">
            <label
              htmlFor="name"
              className="block text-sm font-medium text-gray-700"
            >
              Message
            </label>

            <textarea
              id="message"
              rows="2"
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500 "
            ></textarea>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus: ring-offset-2"
            >
              Submit
            </button>
          </div>
        </form>
      </div>

      <section className="bg-[url('https://imageye.net/extension/onboarding_1.jpg')] bg-cover bg-center h-screen w-full flex justify-center items-center">
        <div className="flex flex-col items-center text-center">
          <h1 className="text-5xl font-bold text-white">
            Welcome to Yash-Firstweb Profile
          </h1>

          <p className="text-white mt-4">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
          </p>

          <button
            onClick={() => setModal(true)}
            className="bg-white text-black px-6 py-3 mt-6 rounded-lg"
          >
            More Details
          </button>
        </div>
      </section>
    </>
  );
}
