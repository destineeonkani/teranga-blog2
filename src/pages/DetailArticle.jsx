
import { useState, useEffect } from 'react'
import { useParams } from 'react-router'
import EtatRequete from '../components/EtatRequete'

function DetailArticle() {
  const { id } = useParams()

  const [article, setArticle] = useState(null)
  const [auteur, setAuteur] = useState(null)
  const [commentaires, setCommentaires] = useState([])
  const [chargement, setChargement] = useState(true)
  const [erreur, setErreur] = useState(null)

  useEffect(() => {
    const controleur = new AbortController()

    async function recupererArticle() {
      setChargement(true)
      setErreur(null)
      setArticle(null)
      setAuteur(null)
      setCommentaires([])

      try {
        // Récupérer l'article
        const reponseArticle = await fetch(
          `https://jsonplaceholder.typicode.com/posts/${id}`,
          { signal: controleur.signal }
        )

        if (!reponseArticle.ok) {
          throw new Error('Article introuvable')
        }

        const donneesArticle = await reponseArticle.json()

        if (!donneesArticle.id) {
          throw new Error('Article introuvable')
        }

        setArticle(donneesArticle)

        // Récupérer les commentaires et l'auteur
        const [reponseCommentaires, reponseAuteur] = await Promise.all([
          fetch(
            `https://jsonplaceholder.typicode.com/posts/${id}/comments`,
            { signal: controleur.signal }
          ),
          fetch(
            `https://jsonplaceholder.typicode.com/users/${donneesArticle.userId}`,
            { signal: controleur.signal }
          )
        ])

        if (!reponseCommentaires.ok) {
          throw new Error('Impossible de récupérer les commentaires')
        }

        if (!reponseAuteur.ok) {
          throw new Error('Impossible de récupérer l’auteur')
        }

        const donneesCommentaires = await reponseCommentaires.json()
        const donneesAuteur = await reponseAuteur.json()

        setCommentaires(donneesCommentaires)
        setAuteur(donneesAuteur)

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

    recupererArticle()

    return () => controleur.abort()
  }, [id])

  return (
    <main>
      <EtatRequete chargement={chargement} erreur={erreur}>
        {article && (
          <>
            <h1>{article.title}</h1>
            <p>{article.body}</p>

            {auteur && (
              <section>
                <h2>Informations sur l'auteur</h2>
                <p>Nom : {auteur.name}</p>
                <p>Email : {auteur.email}</p>
              </section>
            )}

            <h2>Commentaires</h2>

            {commentaires.map((commentaire) => (
              <article key={commentaire.id}>
                <h3>{commentaire.name}</h3>
                <p>{commentaire.body}</p>
                <small>{commentaire.email}</small>
              </article>
            ))}
          </>
        )}
      </EtatRequete>
    </main>
  )
}

export default DetailArticle
