import React from 'react'
import ProductCard from '../common/ProductCard'
import ProductCard2 from '../common/ProductCard2'

export default function Projects() {
  return (
    <section className='bg-lime-50 py-10'>
      <h2 className='text-3xl font-bold text-center'> Projects</h2>


      <div className='max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-2 lg-grid-cols-4 gap-6 mt-10'>

        <ProductCard/>
        <ProductCard2/>
      </div>
    </section>
  )
}
