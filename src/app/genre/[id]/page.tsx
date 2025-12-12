import React from 'react'

type Props = {
    params: {
        id:string
    }
    searchParams: {
        genre:string
    }
}


function genrePage({params:{id}, searchParams:{genre}}:Props) {
  return (
    <div>
        welcome to the genre page: {id} - {genre}
    </div>
  )
}

export default genrePage
