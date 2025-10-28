"use client"
import React from 'react'

import { useState, useRef } from "react";

const BeforeAfterSlider = ({ beforeSrc, afterSrc }) => {
  const ref = useRef(null);
  const [pos, setPos] = useState(50);

  const updatePos = (clientX) => {
    const rect = ref.current.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(100, Math.max(0, x)));
  };

  return (
    <div
      ref={ref}
      className="relative w-full h-full overflow-hidden cursor-col-resize select-none"
      onMouseMove={(e) => e.buttons === 1 && updatePos(e.clientX)}
      onTouchMove={(e) => updatePos(e.touches[0].clientX)}
    >
      {/* Before */}
      <img
        src={beforeSrc}
        alt="Before"
        className="absolute top-0 left-0 w-full h-full object-cover"
      />
      {/* After */}
      <img
        src={afterSrc}
        alt="After"
        className="absolute top-0 left-0 w-full h-full object-cover transition-all duration-100"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      />
      {/* Divider */}
      <div
        className="absolute top-0 h-full w-[1px] bg-white"
        style={{ left: `${pos}%`, transform: "translateX(-50%)" }}
      />
      {/* Handle */}
      <div
        className="absolute top-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center border border-gray-300"
        style={{ left: `${pos}%`, transform: "translate(-50%, -50%)" }}
      >
        <span className="text-gray-600 font-semibold text-lg">↔</span>
      </div>
    </div>
  );
};


const Showcase = () => {
  return (
    <div className='min-h-screen bg-white text-black py-16 px-18 space-y-4'>
      <h1 className='text-4xl font-medium leading-[120%] tracking-[-0.03em] text-[#0F385A]'>See the Difference AI Designs Make</h1>

      <p className='font-medium leading-[120%] tracking-[-0.03em] text-[#3d3d3d] '>Explore stunning before-and-after transformations that turn empty <br /> rooms into inspiring, move-in-ready spaces.</p>

      <div className='grid grid-cols-3 gap-4 pb-40 pt-2'>
        {[
          { before: "/images/room-before1.jpg", after: "/images/room-after1.jpg" },
          { before: "/images/room-before2.jpg", after: "/images/room-after2.jpg" },
          { before: "/images/room-before3.jpg", after: "/images/room-after3.jpg" },
          { before: "/images/room-before4.jpg", after: "/images/room-after4.jpg" },
          { before: "/images/room-before5.jpg", after: "/images/room-after5.jpg" },
          { before: "/images/room-before6.jpg", after: "/images/room-after6.jpg" },
        ].map((pair, i) => (
          <div
            key={i}
            className='rounded-xl bg-[#dfdfdf]/50 h-66 border border-1px border-[#dfdfdf]'
          >
            <BeforeAfterSlider
              beforeSrc={pair.before}
              afterSrc={pair.after}
            />
          </div>
        ))}
      </div>

    </div>
  )
}

export default Showcase
