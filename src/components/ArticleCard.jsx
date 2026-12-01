function ArticleCard({ article, estFavori, onToggleFavori }) {
  const images = {
    'La richesse de la culture sénégalaise':
      'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=800&q=85',

    'Les nouvelles technologies au Sénégal':
      'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&q=85',

    'La cuisine traditionnelle sénégalaise':
      'https://images.unsplash.com/photo-1547592180-85f173990554?w=800&q=85'
  }

  return (
    <article className="article-card">
      <img
        src={images[article.title]}
        alt={article.title}
        className="article-image"
      />

      <div className="article-content">
        <h2>{article.title}</h2>
        <p>{article.body}</p>

        <button onClick={onToggleFavori}>
          {estFavori ? "Retirer des favoris" : "Ajouter aux favoris"}
        </button>
      </div>
    </article>
  )
}

export default ArticleCard
