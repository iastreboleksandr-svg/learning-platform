import Link from 'next/link'
import React from 'react'

export default function NavBar() {
  return (
    <nav className='flex flex-wrap items-center gap-2 bg-emerald-300 min-h-24 ld-300 justify-center'>
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/profile">Profile</Link>
        <Link href="/categories">Categories</Link>
        <Link href="/grids">Grids</Link>
        <Link href="/products">Products</Link>
        <Link href="/courses">Courses</Link>
    </nav>
  )
}
