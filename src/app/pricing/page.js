import React from 'react'
import ProductCard from '@/app/compontents/common/ProductCard'
import ProductCard2 from '@/app/compontents/common/ProductCard2'

export default function page() {
  return (
     <div>

      <h2 className='text-3xl py-10 text-center'>Pricing</h2>
      <h4 className='text-lg text-gray-800 text-center mb-10'>
        Choose a pricing plan that fits your needs and budget. We offer affordable, transparent, and flexible packages for individuals, startups, and businesses. Every plan includes high-quality development, responsive design, and dedicated support to ensure the best value for your investment.
      </h4>

      <div className='max-w-[1320px] mx-auto m-10'>
        <div className='grid grid-cols-4 gap-4 justify-items-center-center'>
        <ProductCard/>
        <ProductCard2/>
        </div>
      </div>
    </div>
  )
}
