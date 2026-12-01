import { useState, useEffect } from 'react'
import { Link } from 'react-router'
import EtatRequete from '../components/EtatRequete'

function Auteurs() {
  const [auteurs, setAuteurs] = useState([])
  const [chargement, setChargement] = useState(true)
  const [erreur, setErreur] = useState(null)

  useEffect(() => {
    const controleur = new AbortController()

    async function recupererAuteurs() {
      setChargement(true)
      setErreur(null)

      try {
        const reponse = await fetch(
          'https://jsonplaceholder.typicode.com/users',
          { signal: controleur.signal }
        )

        if (!reponse.ok) {
          throw new Error('Impossible de récupérer les auteurs')
        }

        const donnees = await reponse.json()
        setAuteurs(donnees)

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

    recupererAuteurs()

    return () => controleur.abort()
  }, [])

  return (
    <main>
      <h1>Nos auteurs</h1>

      <EtatRequete chargement={chargement} erreur={erreur}>
        {auteurs.map((auteur) => (
          <article key={auteur.id}>
            <h2>{auteur.name}</h2>
            <p>Nom d'utilisateur : {auteur.username}</p>
            <p>Email : {auteur.email}</p>
            <p>Entreprise : {auteur.company.name}</p>

            <Link to={`/auteur/${auteur.id}`}>
              Voir le profil et les articles
            </Link>
          </article>
        ))}
      </EtatRequete>
    </main>
  )
}

export default Auteurs
