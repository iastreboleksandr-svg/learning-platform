import Link from 'next/link'
import React from 'react'

export default function NavBar() {
  return (
    <nav className='flex items-center gap-2 bg-emerald-300 min-h-24 ld-300 justify-center'>
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/profile">Profile</Link>
    </nav>
  )
}
