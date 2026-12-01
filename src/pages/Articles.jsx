
import { useState, useEffect } from 'react'
import { Link } from 'react-router'
import EtatRequete from '../components/EtatRequete'

function Articles() {
  const [articles, setArticles] = useState([])
  const [chargement, setChargement] = useState(true)
  const [erreur, setErreur] = useState(null)

  useEffect(() => {
    const controleur = new AbortController()

    fetch('https://jsonplaceholder.typicode.com/posts?_limit=12', {
      signal: controleur.signal
    })
      .then((reponse) => {
        if (!reponse.ok) {
          throw new Error('Impossible de récupérer les articles')
        }
        return reponse.json()
      })
      .then((donnees) => {
        setArticles(donnees)
        setChargement(false)
      })
      .catch((erreur) => {
        if (erreur.name !== 'AbortError') {
          setErreur(erreur.message)
          setChargement(false)
        }
      })

    return () => controleur.abort()
  }, [])

  return (
    <main>
      <h1>Liste des articles</h1>

      <EtatRequete chargement={chargement} erreur={erreur}>
        {articles.map((article) => (
          <article key={article.id}>
            <h2>{article.title}</h2>
            <p>{article.body}</p>

            <Link to={`/article/${article.id}`}>
              Lire l'article
            </Link>
          </article>
        ))}
      </EtatRequete>
    </main>
  )
}

export default Articles
