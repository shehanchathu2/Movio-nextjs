import MoviesCarousel from "@/components/MoviesCarousel"
import { getPopularMovie, getSearchdMovies } from "@/lib/getMovie"
import { notFound } from "next/navigation"

type Props = {
  params: {
    term: string
  }
}

async function SearchPage({ params: { term } }: Props) {
  if (!term) notFound();
  

  const termToUse = decodeURI(term)
  console.log(termToUse)

  const searchMovies = await getSearchdMovies(termToUse)
  const popularMovie = await getPopularMovie();

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col space-y-4 mt-32 xl:mt-24">
        <h1 className="text-6xl space-y-4 mt-32 xl:mt-42">Result for { termToUse}</h1>
        <MoviesCarousel title="Movies" movies={searchMovies} isVerticle />
        <MoviesCarousel title="You may also like" movies={popularMovie.results} />
      </div>
    </div>
  )
}

export default SearchPage