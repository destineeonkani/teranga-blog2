
import { Link } from 'react-router'
import articles from '../data/articles'

function Articles() {
  return (
    <main>
      <h1>Nos articles</h1>

      {articles.map((article) => (
        <article key={article.id}>
          <h2>{article.title}</h2>

          <p>{article.body}</p>

          <p>
            <strong>Catégorie :</strong> {article.category}
          </p>

          <p>
            <strong>Auteur :</strong> {article.author}
          </p>

          <Link to={`/article/${article.id}`}>
            Lire l'article
          </Link>
        </article>
      ))}
    </main>
  )
}

export default Articles
