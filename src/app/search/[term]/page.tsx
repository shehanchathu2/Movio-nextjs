import { notFound } from "next/navigation"

type Props = {
  params: {
    term: string
  }
}

export default function SearchPage({ params: { term } }: Props) {
  if (!term) notFound()

  const termToUse = decodeURI(term)

  return (
    <div>
      {/* /welcome to the search page: {termToUse} */}
    </div>
  )
}
