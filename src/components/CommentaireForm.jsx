import { useState } from 'react'

function CommentaireForm({ ajouterCommentaire }) {
  const [nom, setNom] = useState('')
  const [commentaire, setCommentaire] = useState('')

  function handleSubmit(e) {
    e.preventDefault()

    if (!nom.trim() || !commentaire.trim()) {
      alert('Veuillez remplir tous les champs')
      return
    }

    ajouterCommentaire({ nom, commentaire })

    setNom('')
    setCommentaire('')
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={nom}
        onChange={(e) => setNom(e.target.value)}
        placeholder="Votre nom"
      />

      <textarea
        value={commentaire}
        onChange={(e) => setCommentaire(e.target.value)}
        placeholder="Votre commentaire..."
      />

      <button type="submit">Envoyer le commentaire</button>
    </form>
  )
}

export default CommentaireForm