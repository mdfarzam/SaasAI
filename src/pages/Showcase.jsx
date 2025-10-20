import React from 'react'

const Showcase = () => {
  return (
    <div className='min-h-screen bg-white text-black py-16 px-18 space-y-6'>
      <h1 className='text-4xl font-medium leading-[120%] tracking-[-0.03em] text-[#0F385A]'>See the Difference AI Designs Make</h1>

      <p className='font-medium leading-[120%] tracking-[-0.03em] text-[#3d3d3d] '>Explore stunning before-and-afer transformations that turn empty <br/> rooms into inspiring, move-in-ready spaces.</p>

      <div className='grid grid-cols-4 gap-4 pb-40'>
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className='rounded-xl bg-[#dfdfdf]/50 h-66 border border-1px border-[#dfdfdf]'
          ></div>
        ))}
      </div>
    </div>
  )
}

export default Showcase
