import { SearchResults } from "../../typings";

async function fetchFromTMDB(url: URL, cacheTime?: number) {
    url.searchParams.set("include_adult", "false");
    url.searchParams.set("include_video", "false");
    url.searchParams.set("sort_by", "popularity.desc");
    url.searchParams.set("language", "en-US");
    url.searchParams.set("page", "1");


    const options: RequestInit = {
        method: "GET",
        headers: {
            accept: "application/json",
            Authorization: `Bearer ${process.env.TMDB_API_KEY!}`,
        },
        next: {
            revalidate: cacheTime ?? 86400, // Default cache time: 1 day
        }
    };
    
    const response = await fetch(url.toString(), options);
    const data = (await response.json()) as SearchResults;

    return data;
}


export async function getUpCommingMovie() {
    const url = new URL("https://api.themoviedb.org/3/movie/upcoming");
    return await fetchFromTMDB(url, 3600); // Cache for 1 hour  
 }


export async function getTopRatedMovie() {
    const url = new URL("https://api.themoviedb.org/3/movie/top_rated");
    return await fetchFromTMDB(url, 3600); // Cache for 1 hour  
 }

 export async function getPopularMovie() {
    const url = new URL("https://api.themoviedb.org/3/movie/popular");
    return await fetchFromTMDB(url, 3600); // Cache for 1 hour  
 }

export async function getDiscoverMovie(id?:string,keyword?:string) {
    const url = new URL("https://api.themoviedb.org/3/discover/movie");

    keyword && url.searchParams.set("with_keywords", keyword);
    id && url.searchParams.set("with_genres", id);

    const data = await fetchFromTMDB(url, 86400); // Cache for 1 day
    return data.results;
}


export async function getSearchdMovies(term:string) {
    const url = new URL("https://api.themoviedb.org/3/search/movies");

    url.searchParams.set("query", term);

    const data = await fetchFromTMDB(url, 3600); // Cache for 1 hour
    return data.results;
}











