import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import Button from './Button'
import NavItem from '@/client_components/NavItem'

const Navbar = () => {
    const navLinks = [
        { href: '/explore', label: 'Explorer' },
        { href: '/architecture', label: 'Architecture' },
        { href: '/reviews', label: 'Reviews' },
        { href: '/integrations', label: 'Integrations' },
        { href: '/docs', label: 'Documentation' },
    ]
    return (
        <nav className='flex justify-between items-center bg-[#050816] text-white px-10 min-h-20'>
            <div className='flex items-center justify-center'>
                <Image src="/logo.png" alt="Logo" width={50} height={50} />
                <Link href={'/'} className=''>
                    <h1 className='text-[#a78bf9] text-2xl font-bold'>CodeSenseAI</h1>
                </Link>
            </div>
            <div className='flex items-center justify-center gap-10'>
                {navLinks.map((link) => (
                    <NavItem key={link.href} href={link.href} label={link.label} />
                ))}
            </div>
            <div className='flex items-center justify-center gap-5'>
                <Link href={'/login'}>
                    <Button text={'Get Started'} className={'cursor-pointer '} />
                </Link>
                <Link href={'/reviews'}>
                    <Button text={'Start Review'} className={'cursor-pointer p-1 bg-linear-to-r from-[#a78bf9] to-[#785ef1] rounded-sm text-black font-semibold px-3'}/>
                </Link>
            </div>
        </nav>
    )
}

export default Navbar