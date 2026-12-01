
function ListeCommentaires({ commentaires, supprimerCommentaire }) {
  return (
    <section>
      <h2>Commentaires</h2>

      {commentaires.map((commentaire) => (
        <article key={commentaire.id}>
          <h3>{commentaire.nom}</h3>
          <p>{commentaire.commentaire}</p>

          <button
            onClick={() => supprimerCommentaire(commentaire.id)}
          >
            Supprimer
          </button>
        </article>
      ))}
    </section>
  )
}

export default ListeCommentaires
