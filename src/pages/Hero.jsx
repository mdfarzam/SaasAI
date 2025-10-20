import Image from 'next/image'
import React from 'react'
import { ArrowRight } from 'lucide-react'
import Button from '@/components/Button'

const Hero = () => {
  return (
    <div className='overflow-hidden min-h-[120vh] relative flex flex-col items-center justify-center pt- text-black text-center space-y-4 pb-20'>
      <h1 className='text-5xl font-medium leading-[120%] tracking-[-0.03em] text-[#0F385A]'>
        Transform Empty Properties <br /> into Move-In-Ready Visuals.
      </h1>
      <p className='font-medium leading-[120%] tracking-[-0.03em] text-[#3d3d3d]'>
        Show buyers the full potential of any space with realistic interiors <br />
        and exteriors generated in seconds.
      </p>
      <div className='flex items-center gap-4'>
        <Button className='flex items-center gap-2 font-medium leading-[120%] tracking-[-0.03em] text-[#fafafa]'>
          Start for free <ArrowRight className='w-4 h-4' />
        </Button>
        <span className='underline cursor-pointer text-[#3d3d3d] font-medium leading-[120%] tracking-[-0.03em]'>View demo</span>
      </div>

      {/* right card */}

      <div className='absolute right-16 top-2/4 transform -translate-y-1/2 rotate-14'>
        <div className='relative bg-white shadow-xl rounded-2xl w-70 h-90 overflow-hidden border border-gray-200 flex flex-col'>

          <div className='relative flex-1'>
            <Image
              src="/assets/right.jpg"
              alt="Right preview"
              fill
              className="object-cover"
            />
          </div>

          <div className='bg-white p-4 text-center border-t border-gray-200'>
            <h3 className='text-lg font-medium leading-[120%] tracking-[-0.03em] text-[#3d3d3d]'>
              House Exterior Renovation
            </h3>
          </div>
        </div>
      </div>


      {/* Left card */}
      <div className='absolute left-14 top-4/6 transform -translate-y-1/2 -rotate-14'>
        <div className='relative bg-white shadow-xl rounded-2xl w-70 h-90 overflow-hidden border border-gray-200 flex flex-col'>

          <div className='relative flex-1'>
            <Image
              src="/assets/left.png"
              alt="Left preview"
              fill
              className="object-cover"
            />
          </div>

          <div className='bg-white p-4 text-center border-t border-gray-200'>
            <h3 className='text-lg font-medium leading-[120%] tracking-[-0.03em] text-[#3d3d3d]'>Kitchen Interior Renovation</h3>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hero