import MoviesCarousel from '@/components/MoviesCarousel'
import { Button } from '@/components/ui/button'
import { getDiscoverMovie } from '@/lib/getMovie'
import React from 'react'

type Props = {
  params: {
    id: string
  }
  searchParams: {
    genre: string
  }
}


async function genrePage({ params: { id }, searchParams: { genre } }: Props) {

  const discoverMovies = await getDiscoverMovie(id);

  return (
    <div className='max-w-7xl mx-auto'>
      <div className='flex flex-col space-y-5 mt-32 xl:mt-42'>
        <h1 className='text-5xl font-bold px-10'>Result for {genre}</h1>
        <MoviesCarousel title={'genres'} movies={discoverMovies} isVerticle />
      </div>
    </div>
  )
}

export default genrePage
