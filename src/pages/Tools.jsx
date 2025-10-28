import Button from '@/components/Button'
import { ArrowRight } from 'lucide-react'
import React from 'react'

const Tools = () => {
    return (
        <div className='min-h-screen bg-white text-black py-16 space-y-6 px-20'>

            <h1 className='text-4xl font-medium leading-[120%] tracking-[-0.03em] text-[#0F385A]'>All-in-One AI Design Tools for <br /> Rendering, Styling, & Staging. </h1>

            <div className='flex items-center gap-4 font-medium leading-[120%] tracking-[-0.03em] text-[#3d3d3d] '>
                <Button>AI Rendering</Button>
                <span>Masking with precision</span>
                <span>Style Transfer</span>
                <span>AI Virtual Staging</span>
                <span>Collage to Render</span>
            </div>

            <div className='bg-[#4aadff] w-full h-105 rounded-3xl flex p-6'>
                <div className='flex flex-col flex-1'>
                    <h2 className='text-3xl font-medium leading-[120%] tracking-[-0.03em] text-[#EDF7FF]'>
                        Transform spaces instantly with <br /> fast, realistic AI-powered rendering.
                    </h2>

                    {/* Push button to bottom */}
                    <div className='mt-auto'>
                        <button className='w-max text-[#3d3d3d] text-sm flex items-center gap-2 bg-[#f8f8f8] px-5 py-2 rounded-full font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/20 transition'>
                            Explore now <ArrowRight className='w-4 h-4' />
                        </button>
                    </div>
                </div>

                <div className='bg-[#f8f8f8] flex-1 rounded-xl ml-40'></div>
            </div>


        </div>
    )
}

export default Tools