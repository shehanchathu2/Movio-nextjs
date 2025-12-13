import { Button } from '@/components/ui/button'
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
      {/* welcome to the genre page: {id} - {genre} */}
      {/* <Button className='mt-4'>Click Me</Button> */}
    </div>
  )
}

export default genrePage
