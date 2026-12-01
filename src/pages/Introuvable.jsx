import { Link } from 'react-router'

function Introuvable() {
  return (
    <main>
      <h1>Erreur 404</h1>

      <h2>Page introuvable</h2>

      <p>
        Désolé, la page que vous recherchez n'existe pas.
      </p>

      <Link to="/">
        Retour à l'accueil
      </Link>
    </main>
  )
}

export default Introuvable
