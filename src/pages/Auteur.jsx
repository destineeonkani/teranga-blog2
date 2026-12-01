
import { useState, useEffect } from 'react'
import { useParams } from 'react-router'
import EtatRequete from '../components/EtatRequete'

function Auteur() {
  const { id } = useParams()

  const [auteur, setAuteur] = useState(null)
  const [articles, setArticles] = useState([])
  const [chargement, setChargement] = useState(true)
  const [erreur, setErreur] = useState(null)

  useEffect(() => {
    const controleur = new AbortController()

    async function recupererAuteur() {
      setChargement(true)
      setErreur(null)
      setAuteur(null)
      setArticles([])

      try {
        // Récupérer les informations de l'auteur
        const reponseAuteur = await fetch(
          `https://jsonplaceholder.typicode.com/users/${id}`,
          { signal: controleur.signal }
        )

        if (!reponseAuteur.ok) {
          throw new Error('Auteur introuvable')
        }

        const donneesAuteur = await reponseAuteur.json()

        if (!donneesAuteur.id) {
          throw new Error('Auteur introuvable')
        }

        setAuteur(donneesAuteur)

        // Récupérer les articles de cet auteur
        const reponseArticles = await fetch(
          `https://jsonplaceholder.typicode.com/posts?userId=${id}`,
          { signal: controleur.signal }
        )

        if (!reponseArticles.ok) {
          throw new Error('Impossible de récupérer les articles')
        }

        const donneesArticles = await reponseArticles.json()
        setArticles(donneesArticles)

      } catch (erreur) {
        if (erreur.name !== 'AbortError') {
          setErreur(erreur.message)
        }
      } finally {
        if (!controleur.signal.aborted) {
          setChargement(false)
        }
      }
    }

    recupererAuteur()

    return () => controleur.abort()
  }, [id])

  return (
    <main>
      <EtatRequete chargement={chargement} erreur={erreur}>
        {auteur && (
          <>
            <h1>{auteur.name}</h1>

            <p>Nom d'utilisateur : {auteur.username}</p>
            <p>Email : {auteur.email}</p>
            <p>Téléphone : {auteur.phone}</p>
            <p>Entreprise : {auteur.company.name}</p>

            <h2>Ses articles</h2>

            {articles.length === 0 ? (
              <p>Cet auteur n'a pas encore d'articles.</p>
            ) : (
              articles.map((article) => (
                <article key={article.id}>
                  <h3>{article.title}</h3>
                  <p>{article.body}</p>
                </article>
              ))
            )}
          </>
        )}
      </EtatRequete>
    </main>
  )
}

export default Auteur
