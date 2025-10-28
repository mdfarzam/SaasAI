import React from 'react'
import { ArrowRight } from 'lucide-react'
import Button from '@/components/Button'

const Hero = () => {
  return (
    <div className='overflow-hidden min-h-[120vh] relative flex flex-col items-start justify-center pt- text-black text-center space-y-6 pb-20 px-18'>
      <div className='border-[#CECFCE] border-1 bg-[#EFEFEF] rounded-xl py-1 text-sm px-4  '>
        <p className='font-medium bg-[radial-gradient(50.59%_175.21%_at_52.82%_0%,#4AADFF_0%,#0F385A_100%)] bg-clip-text text-transparent'>Built for Real Estate Agents</p>
      </div>
      <h1 className='text-5xl font-medium leading-[120%] tracking-[-0.03em] text-[#0F385A]'>
        Transform Empty Properties <br /> into Move-In-Ready Visuals.
      </h1>
      <p className='font-medium leading-[120%] tracking-[-0.03em] text-[#3d3d3d] text-left'>
        Show buyers the full potential of any space with realistic interiors <br />
        and exteriors generated in seconds.
      </p>
      <div className='flex items-center gap-4'>
        <Button className='flex items-center gap-2 font-medium leading-[120%] tracking-[-0.03em] text-[#fafafa]'>
          Start for free <ArrowRight className='w-4 h-4' />
        </Button>
        <span className='underline cursor-pointer text-[#3d3d3d] font-medium leading-[120%] tracking-[-0.03em]'>View demo</span>
      </div>

    </div>
  )
}

export default Hero