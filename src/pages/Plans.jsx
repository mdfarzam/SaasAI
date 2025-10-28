import React from 'react'
import { Check, Minus } from 'lucide-react'

const Plans = () => {
  return (
    <div className='min-h-screen bg-white text-black py-16 px-20 font-medium'>
      <div className='bg-[#daeefd] w-full rounded-3xl flex p-8'>

        <div className='flex flex-col flex-1 space-y-4'>
          <p className='text-2xl text-[#2C73AD] font-medium leading-[120%] tracking-[-0.03em]'>Looking for an alternative?</p>
          <h2 className='text-4xl font-medium leading-[120%] tracking-[-0.03em] text-[#0F385A]'>
            Why Top Real Estate <br /> Professionals Choose Domoro
          </h2>

          <div className='flex flex-row justify-between pt-6'>

            {/* Features */}
            <div className='p-6 flex-1'>
              <h3 className='text-xl text-[#0F385A] font-medium mb-4'>Competition</h3>
              <div className='flex flex-col gap-3'>
                <p className='text-sm text-[#3D3D3D] font-medium text-left'>Ease of Use</p>
                <div className="border-[1px] border-[#C9E6FF] w-2/3"></div>
                <p className='text-sm text-[#3D3D3D] font-medium text-left'>Visual Quality</p>
                <div className="border-[1px] border-[#C9E6FF] w-2/3"></div>
                <p className='text-sm text-[#3D3D3D] font-medium text-left'>Cost Efficiency</p>
                <div className="border-[1px] border-[#C9E6FF] w-2/3"></div>
                <p className='text-sm text-[#3D3D3D] font-medium text-left'>Rendering Speed</p>
                <div className="border-[1px] border-[#C9E6FF] w-2/3"></div>
                <p className='text-sm text-[#3D3D3D] font-medium text-left'>Styling Variety</p>
              </div>
            </div>

            {/* Domoro */}
            <div className='bg-[#F8F8F8] rounded-2xl p-6 w-max'>
              <h3 className='text-xl text-[#2C73AD] font-medium mb-4'>Domoro</h3>
              <div className='flex flex-col gap-3'>
                <div className='flex items-start gap-2'>
                  <div className='w-5 h-5 bg-[#2C73AD] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5'>
                    <Check className='w-3 h-3 text-white' strokeWidth={3} />
                  </div>
                  <p className='text-sm text-[#0F385A]'>Ultra-realistic AI visuals</p>
                </div>
                <div className="border-[1px] border-[#C9E6FF] w-2/2"></div>
                <div className='flex items-start gap-2'>
                  <div className='w-5 h-5 bg-[#2C73AD] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5'>
                    <Check className='w-3 h-3 text-white' strokeWidth={3} />
                  </div>
                  <p className='text-sm text-[#0F385A]'>Upload and go no design skills needed</p>
                </div>
                <div className="border-[1px] border-[#C9E6FF] w-2/2"></div>
                <div className='flex items-start gap-2'>
                  <div className='w-5 h-5 bg-[#2C73AD] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5'>
                    <Check className='w-3 h-3 text-white' strokeWidth={3} />
                  </div>
                  <p className='text-sm text-[#0F385A]'>Affordable pay-per-render model</p>
                </div>
                <div className="border-[1px] border-[#C9E6FF] w-2/2"></div>
                <div className='flex items-start gap-2'>
                  <div className='w-5 h-5 bg-[#2C73AD] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5'>
                    <Check className='w-3 h-3 text-white' strokeWidth={3} />
                  </div>
                  <p className='text-sm text-[#0F385A]'>Minutes, not hours</p>
                </div>
                <div className="border-[1px] border-[#C9E6FF] w-2/2"></div>
                <div className='flex items-start gap-2'>
                  <div className='w-5 h-5 bg-[#2C73AD] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5'>
                    <Check className='w-3 h-3 text-white' strokeWidth={3} />
                  </div>
                  <p className='text-sm text-[#0F385A]'>20+ professional design themes</p>
                </div>
              </div>
            </div>

            {/* Competition */}
            <div className='p-6 flex-1'>
              <h3 className='text-xl text-[#0F385A] font-medium mb-4'>Competition</h3>
              <div className='flex flex-col gap-3'>
                <div className='flex items-start gap-2'>
                  <div className='w-5 h-5 bg-gray-400 rounded-full flex items-center justify-center flex-shrink-0'>
                    <Minus className='w-3 h-3 text-white' strokeWidth={3} />
                  </div>
                  <p className='text-sm text-[#0F385A]'>Generic or stylized renders</p>
                </div>
                <div className="border-[1px] border-[#C9E6FF] w-3/4"></div>
                <div className='flex items-start gap-2'>
                  <div className='w-5 h-5 bg-gray-400 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5'>
                    <Minus className='w-3 h-3 text-white' strokeWidth={3} />
                  </div>
                  <p className='text-sm text-[#0F385A]'>Complex setup & manual editing</p>
                </div>
                <div className="border-[1px] border-[#C9E6FF] w-3/4"></div>
                <div className='flex items-start gap-2'>
                  <div className='w-5 h-5 bg-gray-400 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5'>
                    <Minus className='w-3 h-3 text-white' strokeWidth={3} />
                  </div>
                  <p className='text-sm text-[#0F385A]'>Expensive subscriptions or agencies</p>
                </div>
                <div className="border-[1px] border-[#C9E6FF] w-3/4"></div>
                <div className='flex items-start gap-2'>
                  <div className='w-5 h-5 bg-gray-400 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5'>
                    <Minus className='w-3 h-3 text-white' strokeWidth={3} />
                  </div>
                  <p className='text-sm text-[#0F385A]'>Typically 24–48 hours</p>
                </div>
                <div className="border-[1px] border-[#C9E6FF] w-3/4"></div>
                <div className='flex items-start gap-2'>
                  <div className='w-5 h-5 bg-gray-400 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5'>
                    <Minus className='w-3 h-3 text-white' strokeWidth={3} />
                  </div>
                  <p className='text-sm text-[#0F385A]'>Few or inconsistent styles</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}

export default Plans
