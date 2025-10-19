import React from 'react'
import { ArrowRight } from 'lucide-react'
import Button from '@/components/Button'

const Hero = () => {
  return (
    <div className='overflow-hidden relative flex flex-col items-center justify-center pt-50 text-black text-center space-y-8'>
      <h1 className='text-5xl'>
        Transform Empty Properties <br /> into Move-In-Ready Visuals.
      </h1>
      <p className=''>
        Show buyers the full potential of any space with realistic interiors <br />
        and exteriors generated in seconds.
      </p>
      <div className='flex items-center gap-4'>
        <Button className='flex items-center gap-2'>
          Start for free <ArrowRight className='w-4 h-4' />
        </Button>
        <span className='underline cursor-pointer hover:text-gray-600'>View demo</span>
      </div>

      {/* Floating card on the right */}
      <div className='absolute right-6 top-2/3 transform -translate-y-1/2 rotate-14'>
        <div className='bg-white shadow-xl rounded-2xl p-6 w-80 h-95 flex items-center justify-center border border-gray-200'>

        </div>
      </div>

      {/* LEFT CARD */}

      <div className='absolute left-2 top-3/3 transform -translate-y-1/2 -rotate-14'>
        <div className='bg-white shadow-xl rounded-2xl p-6 w-80 h-95 flex items-center justify-center border border-gray-200'>

        </div>
      </div>



    </div>
  )
}

export default Hero
