import Link from 'next/link'
import React from 'react'

const Navbar = () => {
  return (
    <div className='flex justify-between items-center bg-blue-700 text-blue p-4'>
      
        <Link href="/">home</Link>
        <Link href="/about">About</Link>
        <Link href="/cotact">Contact</Link>
    </div> 
  )
}

export default Navbar
