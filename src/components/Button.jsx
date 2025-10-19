import Link from "next/link"
import React from "react"

function Button({ children, href, className = "", fullWidth = false, onClick, type = "button", ariaLabel, variant = "light" }) {
  const variants = {
    light: "bg-primary-500 text-base-50 hover:bg-primary-400",
  }
  const base = `rounded-full font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/20 transition ${variants[variant] || variants.light}`
  const sizing = "px-5 py-2 md:px-6 md:py-2"
  const width = fullWidth ? "w-full" : "w-auto"
  const classes = [base, sizing, width, className].join(" ")

  if (href) {
    return (
      <Link href={href} aria-label={ariaLabel} className={classes} onClick={onClick}>
        {children}
      </Link>
    )
  }

  return (
    <button type={type} aria-label={ariaLabel} className={classes} onClick={onClick}>
      {children}
    </button>
  )
}

export default Button


