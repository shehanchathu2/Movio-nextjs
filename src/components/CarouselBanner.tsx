
'use client'
import { Movie } from '../../typings'
import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'
import { useEffect, useRef } from 'react'
import Image from 'next/image'
import getImagePath from '@/lib/getImagePath'
import { cn } from '@/lib/utils'

type Props = {
    movies: Movie[]
}

Autoplay.globalOptions = {
    delay: 4000,
}

function CarouselBanner({ movies }: Props) {

    const [emblaRef] = useEmblaCarousel({ loop: true ,duration:200 }, [Autoplay()])

    return (
        <div
            ref={emblaRef}
            className='overflow-hidden relative h-96 md:h-[500px] lg:h-[600px] xl:h-[700px] 2xl:h-[800px]'
        >
            <div>
                {movies.map((movie) => (
                    <div key={movie.id}>
                        hello
                    </div>
                ))}
            </div>
        </div>
    )
}

export default CarouselBanner
