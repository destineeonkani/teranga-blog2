function EtatRequete({ chargement, erreur, children }) {
  if (chargement) {
    return <p>Chargement en cours...</p>
  }

  if (erreur) {
    return <p>Erreur : {erreur}</p>
  }

  return children
}

export default EtatRequete