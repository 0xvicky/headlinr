import NewsCard from './NewsCard.jsx'

export default function NewsList({ results }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {results.map((item, index) => (
        <NewsCard key={item.url || item.link || `${index}`} item={item} index={index} />
      ))}
    </div>
  )
}
