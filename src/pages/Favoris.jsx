
import { useOutletContext } from 'react-router'
import ArticleCard from '../components/ArticleCard'

function Favoris() {
  const { favoris, setFavoris } = useOutletContext()

  const retirerFavori = (articleASupprimer) => {
    setFavoris((anciensFavoris) =>
      anciensFavoris.filter(
        (article) => article !== articleASupprimer
      )
    )
  }

  return (
    <main>
      <h1>Mes articles favoris</h1>

      {favoris.length === 0 ? (
        <p>Vous n'avez pas encore ajouté d'articles aux favoris.</p>
      ) : (
        favoris.map((article) => (
          <ArticleCard
            key={article.title}
            article={article}
            estFavori={true}
            onToggleFavori={() => retirerFavori(article)}
          />
        ))
      )}
    </main>
  )
}

export default Favoris
