import React from 'react'
import { Movie } from '../../typings'
import Image from 'next/image'

function MovieCard({movie}:{movie:Movie}) {
  return (
    <div>
          <p>{movie.title}</p>
          <Image src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} width={500} height={750} />
    </div>
  )
}

export default MovieCard
