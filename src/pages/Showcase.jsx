import React from 'react'

const Showcase = () => {
  return (
    <div className='min-h-screen bg-white text-black py-16 space-y-6'>
      <h1 className='text-4xl'>See The Difference AI Designs Make</h1>
      <p className='text-gray-700'>
        Explore stunning before-and-after transformations that turn empty
        <br />
        rooms into inspiring, move-in-ready spaces.
      </p>

      <div className='grid grid-cols-4 gap-6 pb-40'>
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className='rounded-xl bg-neutral-100 h-72 shadow-sm duration-300 border border-neutral-300'
          ></div>
        ))}
      </div>
    </div>
  )
}

export default Showcase
