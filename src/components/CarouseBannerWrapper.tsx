import { getDiscoverMovie } from '@/lib/getMovie';
import React from 'react'
import CarouselBanner from './CarouselBanner';

type Props = {
    id?: string;
    keywords?:string
}

async function CarouseBannerWrapper({ id, keywords }: Props) {
    
    const movies = await getDiscoverMovie(id, keywords);

  return (
   <CarouselBanner movies={movies} />
  )
}

export default CarouseBannerWrapper
