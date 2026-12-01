import ArticleCard from './ArticleCard'

function ListeArticles({ articles }) {
  return (
    <section>
      {articles.map((article) => (
        <ArticleCard key={article.id} article={article} />
      ))}
    </section>
  )
}

export default ListeArticles