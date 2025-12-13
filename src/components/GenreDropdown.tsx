import React from 'react'
import {Genres} from '../../typings'

async function GenreDropdown() {

    const url = 'https://api.themoviedb.org/3/trending/movie/day?language=en-US';
    const options = {
        method: 'GET',
        headers: {
            accept: 'application/json',
            Authorization: `Bearer ${process.env.TMDB_API_KEY}`
        },

        next: {
            revalidate: 60 * 60 * 24, // 24 hours
        }
    };

    const res = await fetch(url, options);
    const data = (await res.json()) as Genres;
    console.log(data.genres);

    return (
        <div>

        </div>
    )
}

export default GenreDropdown

