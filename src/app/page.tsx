import CarouseBannerWrapper from '@/components/CarouseBannerWrapper';
import MoviesCarousel from '@/components/MoviesCarousel'
import { getDiscoverMovie, getPopularMovie, getTopRatedMovie, getUpCommingMovie } from '@/lib/getMovie'
import { Car } from 'lucide-react';

export default async function Home() {

  const upCommingMovie = await getUpCommingMovie();
  const topRatedMovie = await getTopRatedMovie();
  const popularMovie = await getPopularMovie();
  // const discoverMovie = await getDiscoverMovie();





  return (
   
    <main className=''>

      <CarouseBannerWrapper />
      <div className='flex flex-col space-y-2 xl:-mt-48'>
        <MoviesCarousel movies={upCommingMovie.results} title="UpComming"  />
        <MoviesCarousel movies={topRatedMovie.results} title="Top Rated" />
        <MoviesCarousel movies={popularMovie.results} title="Popular" />
        {/* <MoviesCarousel movies={discoverMovie.results} title="Discover" />   */}
      </div>
    </main>
  )
}



