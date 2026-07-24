import React from 'react'
import ProductCard from '../common/ProductCard'
import ProductCard2 from '../common/ProductCard2'

export default function Projects() {
  return (
    <section className='bg-lime-50 px-4 py-14'>
      <p className='text-center text-sm font-semibold uppercase tracking-wider text-slate-600'>My work</p>
      <h2 className='mt-2 text-3xl font-bold text-center text-slate-900'> Projects</h2>


      <div className='max-w-[1000px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 mt-10'>

        <ProductCard/>
        <ProductCard2/>
      </div>
    </section>
  )
}
