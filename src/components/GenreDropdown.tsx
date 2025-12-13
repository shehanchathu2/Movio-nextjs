import React from 'react'
import { Genres } from '../../typings'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ChevronDown } from 'lucide-react';
import Link from 'next/link';

async function GenreDropdown() {

    const url = 'https://api.themoviedb.org/3/genre/movie/list?language=en-US';
    const options = {
        method: 'GET',
        headers: {
            accept: 'application/json',
            Authorization: `Bearer ${process.env.TMDB_API_KEY}`
        },

        next: {
            revalidate: 60 * 60 * 24,
        }
    };

    const res = await fetch(url, options);
    const data = (await res.json()) as Genres;
    console.log(data.genres);

    return (
        <DropdownMenu>
            <DropdownMenuTrigger className='text-white flex justify-center items-center'>Genres <ChevronDown className='ml-1' /></DropdownMenuTrigger>
            <DropdownMenuContent>
                <DropdownMenuLabel>Genres</DropdownMenuLabel>
                <DropdownMenuSeparator />
               
                    {data.genres.map((genre) => (
                        <DropdownMenuItem key={genre.id}>
                            <Link href={`/genre/${genre.id}?genre=${genre.name}`} className='w-full'>
                                {genre.name}
                            </Link>
                        </DropdownMenuItem>
                    ))}
           
            </DropdownMenuContent>
        </DropdownMenu>
    )
}

export default GenreDropdown

