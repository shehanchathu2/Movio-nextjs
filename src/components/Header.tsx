import { Headset } from 'lucide-react'
import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ModeToggle } from './ModeToggle'
import SearchInput from './SearchInput'
import GenreDropdown from './GenreDropdown'

function Header() {
    return (
        <header className='fixed w-full z-20 top-0 flex items-center justify-between p-5
        bg-gradient-to-t from-gray-200/0 via-gray-900/25 to-gray-900'>
            <Link href="/" className='mr-10'>
                {/* <Image
                    src="/logo1.png"
                    alt='Movio Logo'
                    width={150}
                    height={50}
                    className='cursor-pointer'
                /> */}
                <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500 tracking-wide z-50">Movio</h1>

            </Link>
            <div className='flex space-x-2'>
                <GenreDropdown/>
                <SearchInput />
                <ModeToggle />
            </div>
        </header>
    )
}

export default Header
