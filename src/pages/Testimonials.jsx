import React from 'react'
import { Star } from 'lucide-react'

const Testimonials = () => {
    const testimonials = [
        {
            rating: 5,
            text: "I was blown away by how complete this UI Kit is. It has everything I need, from assets to components.",
            author: "Mirana Marci",
            date: "2 Days ago",
            avatar: ""
        },
        {
            rating: 5,
            text: "I was blown away by how complete this UI Kit is. It has everything I need, from assets to components.",
            author: "Mirana Marci",
            date: "2 Days ago",
            avatar: ""
        },
        {
            rating: 5,
            text: "I was blown away by how complete this UI Kit is. It has everything I need, from assets to components.",
            author: "Mirana Marci",
            date: "2 Days ago",
            avatar: ""
        },
        {
            rating: 5,
            text: "I was blown away by how complete this UI Kit is. It has everything I need, from assets to components.",
            author: "Mirana Marci",
            date: "2 Days ago",
            avatar: ""
        },
        {
            rating: 5,
            text: "I was blown away by how complete this UI Kit is. It has everything I need, from assets to components.",
            author: "Mirana Marci",
            date: "2 Days ago",
            avatar: ""
        },
        {
            rating: 5,
            text: "I was blown away by how complete this UI Kit is. It has everything I need, from assets to components.",
            author: "Mirana Marci",
            date: "2 Days ago",
            avatar: ""
        }
    ]

    return (
        <div className='min-h-screen bg-gray-50 text-black py-16 px-8 px-18'>
            <div className='max-w-7xl mx-auto'>
                <h1 className='text-4xl font-medium leading-[120%] tracking-[-0.03em] text-[#0F385A] mb-3'>
                    See the Difference AI Designs Make
                </h1>
                <p className='font-medium leading-[120%] tracking-[-0.03em] text-[#3d3d3d]'>
                    Explore stunning before-and-after transformations that turn empty <br /> 
                    rooms into inspiring, move-in-ready spaces.
                </p>

                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12'>
                    {testimonials.map((testimonial, index) => (
                        <TestimonialCard key={index} {...testimonial} />
                    ))}
                </div>
            </div>
        </div>
    )
}

const TestimonialCard = ({ rating, text, author, date, avatar }) => {
    return (
        <div className='bg-[#ffffff] rounded-2xl p-6 '>
            <div className='flex gap-1 mb-4'>
                {[...Array(rating)].map((_, i) => (
                    <Star key={i} className='w-5 h-5 fill-orange-500 text-orange-500' />
                ))}
            </div>
            
            <p className='font-medium leading-[120%] tracking-[-0.03em]'>
                {text}
            </p>

            <div className="w-full h-[1px] bg-[#e9eff5] my-4"></div>

            
            <div className='flex items-center gap-3 mt-2'>
                <div className='w-14 h-14 rounded-full bg-green-200 flex items-center justify-center overflow-hidden'>
                    <span className='text-2xl'>{avatar}</span>
                </div>
                <div className='flex-1'>
                    <h4 className='text-gray-900 font-medium text-lg'>{author}</h4>
                </div>
                <div className='font-medium leading-[120%] tracking-[-0.03em] text-sm text-[#717276] '>
                    {date}
                </div>
            </div>
        </div>
    )
}



export default Testimonials