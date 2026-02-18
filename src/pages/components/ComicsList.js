import ComicsCard from "./ComicsCard"

export default function ComicsList ({comics}) {

  return <div>
    <h2>Current Series:</h2>
    <div className="flex gap-1">
    {comics.map(comic => <ComicsCard title={comic.title} thumb={comic.thumb} />)}
    </div>
  </div>

}