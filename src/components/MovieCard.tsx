
import getImagePath from '@/lib/getImagePath'
import { Movie } from '../../typings'
import Image from 'next/image'

function MovieCard({movie}:{movie:Movie}) {
  return (
    <div>
          <p>{movie.title}</p>
      <Image
        src={ getImagePath(movie.poster_path || '') }
        alt={movie.title}
        width={500}
        height={750}
      />
    </div>
  )
}

export default MovieCard
