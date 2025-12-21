import React from 'react'
import { Movie } from '../../typings';
import MovieCard from './MovieCard';
import { cn } from '@/lib/utils';
import { is } from 'zod/locales';

type Props = {
  title?: string;
  movies: Movie[]
  isVerticle?: boolean;
}



function MoviesCarousel({ title, movies, isVerticle }: Props) {

  return (
    <div className='z-50'>
      <h2 className='text-xl font-bold px-10 py-2'>{title}</h2>

      <div className={cn("flex space-x-4 overflow-scroll px-5 lg:px-10 py-5 scrollbar-hide", isVerticle && "flex-col space-x-0 space-y-12")}>
        {isVerticle ?
          movies.map((movie) => (
            <div
              key={movie.id}
              className={cn(isVerticle &&
                "flex flex-col space-y-5 mb-5 items-center lg:flex-row max-w-5xl"
              )}>
              <MovieCard key={movie.id} movie={movie} />
              <div>
                <p className='ml-8 mb-4'>
                  {movie.title} ({movie.release_date?.slice(0, 4)})
                </p>
                <hr  className='ml-8 mb-2'/>
                <p className='ml-8 mb-4'>{ movie.overview}</p>
              </div>
            </div>
          ))
          :   
          movies?.map((movie) => <MovieCard key={movie.id} movie={movie} />
          )}

      </div>
    </div>
  )
}

export default MoviesCarousel
