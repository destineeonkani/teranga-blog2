
import { useParams, Link } from 'react-router'
import articles from '../data/articles'

function DetailArticle() {
  const { id } = useParams()

  const article = articles.find(
    (element) => element.id === Number(id)
  )

  if (!article) {
    return (
      <main>
        <h1>Article introuvable</h1>
        <Link to="/articles">Retour aux articles</Link>
      </main>
    )
  }

  return (
    <main>
      <h1>{article.title}</h1>

      <p>{article.body}</p>

      <p>
        <strong>Catégorie :</strong> {article.category}
      </p>

      <section>
        <h2>Informations sur l'auteur</h2>
        <p>Nom : {article.author}</p>
      </section>

      <Link to="/articles">Retour aux articles</Link>
    </main>
  )
}

export default DetailArticle
