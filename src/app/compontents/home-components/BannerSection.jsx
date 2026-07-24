"use client";
import React, {useState} from "react";
import { IoClose } from "react-icons/io5";
export default function BannerSection() {

  let [modal,setModal] = useState(false);


  let openEnquireModal = () => {
    console.log("Enquire Now button clicked");
  };
  return (
    <>
      <div
        className={`z-50 w-[calc(100%-2rem)] max-w-[380px] duration-300 fixed ${modal ? 'top-[50%]' : 'top-[-1000px]'} left-1/2 -translate-x-1/2 -translate-y-1/2`}
      >
        

        <form className="bg-white p-6 rounded shadow-md">
          
          <h2 className="text-2xl font-bold relative mb-4">
            More Details
            <button type="button" 
            onClick={()=>setModal(false)}
            className="absolute top-0 right-0 text-gray-500 hover:text-gray-700 cursor-pointer focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2">
              
              <IoClose />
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

      <section className="relative flex min-h-[560px] w-full items-center justify-center overflow-hidden bg-[url('https://imageye.net/extension/onboarding_1.jpg')] bg-cover bg-center px-4 py-20">
        <div className="absolute inset-0 bg-slate-950/60"></div>
        <div className="relative flex max-w-3xl flex-col items-center text-center">
          <p className="mb-4 rounded-full border border-white/30 bg-white/10 px-4 py-1 text-sm font-medium text-white backdrop-blur-sm">
            Welcome to my portfolio
          </p>
          <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl">
            Hello, I&apos;m Yash — a web developer
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-100 sm:text-lg">
            I create clean, responsive websites that help ideas and businesses look professional online.
          </p>

          <button
            onClick={() => setModal(true)}
            className="mt-8 rounded-lg bg-white px-6 py-3 font-semibold text-slate-900 shadow-lg transition hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-slate-900"
          >
            Let&apos;s Connect
          </button>
          <div className="mt-10 grid w-full max-w-xl grid-cols-3 gap-3 text-white">
            <div className="rounded-lg border border-white/20 bg-white/10 p-3 backdrop-blur-sm"><p className="text-lg font-bold">Clean</p><p className="text-xs text-slate-200">Design</p></div>
            <div className="rounded-lg border border-white/20 bg-white/10 p-3 backdrop-blur-sm"><p className="text-lg font-bold">Responsive</p><p className="text-xs text-slate-200">Layout</p></div>
            <div className="rounded-lg border border-white/20 bg-white/10 p-3 backdrop-blur-sm"><p className="text-lg font-bold">Focused</p><p className="text-xs text-slate-200">Work</p></div>
          </div>
        </div>
      </section>
    </>
  );
}
