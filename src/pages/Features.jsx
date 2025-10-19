import React from 'react'

const Features = () => {
    return (
        <div className='min-h-screen bg-white text-black pt-80 px- space-y-4 '>
            <h1 className='text-4xl'>Transform your property in minutes, not days</h1>
            <p>From blank walls to styled interiors, bring your listing to life with AI. <br /> Here's how simple it is:</p>

            <div className='flex flex-row gap-4 pb-40'>

                {/* 1st */}
                <div className='w-1/4 space-y-4'>
                    <div className='rounded-xl bg-neutral-200 h-70'>
                    </div>
                    <h2 className='text-lg'>Upload your property image</h2>
                    <p>Start with an empty, unfinished, or outdated photo</p>
                </div>

                <div className='w-1/4 space-y-4'>
                    <div className='rounded-xl bg-neutral-200 h-70'>
                    </div>
                    <h2 className='text-lg'>Upload your property image</h2>
                    <p>Start with an empty, unfinished, or outdated photo</p>
                </div>

                <div className='w-1/4 space-y-4'>
                    <div className='rounded-xl bg-neutral-200 h-70'>
                    </div>
                    <h2 className='text-lg'>Upload your property image</h2>
                    <p>Start with an empty, unfinished, or outdated photo</p>
                </div>

                <div className='w-1/4 space-y-4'>
                    <div className='rounded-xl bg-neutral-200 h-70'>
                    </div>
                    <h2 className='text-lg'>Upload your property image</h2>
                    <p>Start with an empty, unfinished, or outdated photo</p>
                </div>


            </div>

        </div>
    )
}

export default Features