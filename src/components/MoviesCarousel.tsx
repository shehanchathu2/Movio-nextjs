import React from 'react'
import { Movie } from '../../typings';
import MovieCard from './MovieCard';

type Props = {
    title?: string;
    movies: Movie[]
    isVerticle?: boolean;
}



function MoviesCarousel({ title, movies, isVerticle }: Props) {
    
  return (
    <div className='z-50'>
          <h2>{title}</h2>
          
          {movies?.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
          ))}
    </div>
  )
}

export default MoviesCarousel
