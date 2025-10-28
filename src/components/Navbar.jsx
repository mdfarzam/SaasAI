'use client'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import { ChevronDown, TextAlignJustify, X } from 'lucide-react'
import Button from './Button'

// Reusable NavLink component
const NavLink = ({ href, children, hasDropdown = false, isMobile = false, onClick }) => {
  const pathname = usePathname()
  
  const isActive = () => {
    if (href === '/') {
      return pathname === '/'
    }
    return pathname.startsWith(href)
  }

  const getClassName = () => {
    const baseClasses = "transition-colors duration-200"
    const activeClasses = isMobile 
      ? "text-base-900 font-medium" 
      : "text-base-900 font-medium"
    const inactiveClasses = isMobile 
      ? "text-brand-text-light hover:text-base-300" 
      : "text-base-600 hover:text-base-800"
    
    return `${baseClasses} ${isActive() ? activeClasses : inactiveClasses}`
  }

  return (
    <Link 
      href={href} 
      className={getClassName()}
      onClick={onClick}
    >
      {hasDropdown ? (
        <span className="flex items-center gap-1">
          {children}
          <ChevronDown className="w-5 h-5" />
        </span>
      ) : (
        children
      )}
    </Link>
  )
}

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div
      className={`w-full h-fit flex flex-col z-50 transition-colors duration-500 fixed top-0 ${
        isMenuOpen || scrolled ? 'bg-brand-bg-dark/90 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      {/* Main Navbar */}
      <div className="w-full flex items-center justify-between py-4 md:py-6 px-6 md:px-18">
        {/* Logo */}
        <div className="w-fit h-fit flex items-center gap-2">
          <Image src="/assets/logo.svg" alt="logo" width={30} height={30} />
          <span className="text-primary-500 text-xl font-medium">Domoro</span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center text-sm lg:text-base font-medium gap-4 lg:gap-6 leading-[120%]">
          <NavLink href="/">Home</NavLink>
          <NavLink href="/about">About</NavLink>
          <NavLink href="/contact" hasDropdown>Work</NavLink>
          <NavLink href="/contact" hasDropdown>Services</NavLink>
          {/* <NavLink href="/contact">Services</NavLink> */}
          <NavLink href="/contact">Contact</NavLink>
        </div>

        {/* Join Button */}
        <div className="hidden md:flex items-center gap-4">
          <span className='text-black'>Login</span>
          <Button href="/contact" variant="light">Start for Free</Button>
        </div>

        {/* Mobile Menu Icon with transition */}
        <div
          className="md:hidden text-brand-text-light cursor-pointer transition-transform duration-300"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <div className="relative w-7 h-7 flex items-center justify-center">
            <TextAlignJustify
              className={`absolute transition-all duration-300 ${
                isMenuOpen ? 'opacity-0 scale-75 rotate-90' : 'opacity-100 scale-100 rotate-0'
              }`}
            />
            <X
              className={`absolute transition-all duration-300 ${
                isMenuOpen ? 'opacity-100 scale-100 rotate-0' : 'opacity-0 scale-75 -rotate-90'
              }`}
            />
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`flex flex-col gap-6 px-6 pb-6 md:hidden transition-all duration-500 overflow-hidden ${
          isMenuOpen ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="flex flex-col items-start text-xl font-medium gap-5 leading-[120%]">
          <NavLink href="/" isMobile onClick={() => setIsMenuOpen(false)}>Meet Reiss</NavLink>
          <NavLink href="/about" isMobile onClick={() => setIsMenuOpen(false)}>Client Success</NavLink>
          <NavLink href="/contact" hasDropdown isMobile onClick={() => setIsMenuOpen(false)}>Coaching</NavLink>
          <NavLink href="/contact" hasDropdown isMobile onClick={() => setIsMenuOpen(false)}>Resources</NavLink>
          <NavLink href="/contact" isMobile onClick={() => setIsMenuOpen(false)}>Contact</NavLink>
        </div>

        <Button href="/contact" variant="light" fullWidth>
          Join Community
        </Button>
      </div>
    </div>
  )
}

export default Navbar
