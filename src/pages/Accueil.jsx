import { useState } from 'react'
import { useOutletContext } from 'react-router'
import ArticleCard from '../components/ArticleCard'
import CommentaireForm from '../components/CommentaireForm'
import ListeCommentaires from '../components/ListeCommentaires'

const articles = [
  {
    title: 'La richesse de la culture sénégalaise',
    body: 'Le Sénégal est un pays riche en traditions, en diversité culturelle et en valeurs de partage. Découvrez ses danses, ses tenues traditionnelles, ses fêtes et ses coutumes qui font sa beauté.'
  },
  {
    title: 'Les nouvelles technologies au Sénégal',
    body: 'Le numérique prend une place importante dans la vie quotidienne au Sénégal. Découvrez comment Internet, les applications et les nouvelles technologies facilitent la communication, les études et le travail.'
  },
  {
    title: 'La cuisine traditionnelle sénégalaise',
    body: 'La cuisine sénégalaise est connue pour ses saveurs et sa diversité. Du célèbre thiéboudiène au yassa, découvrez des plats traditionnels qui représentent la richesse gastronomique du Sénégal.'
  }
]

function Accueil() {
  const { favoris, setFavoris } = useOutletContext()
  const [recherche, setRecherche] = useState('')
  const [commentaires, setCommentaires] = useState([])

  const heroImage = 'https://plus.unsplash.com/premium_photo-1732834269422-d1c292d46b78?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'

  const toggleFavori = (article) => {
    setFavoris((anciensFavoris) => {
      if (anciensFavoris.includes(article)) {
        return anciensFavoris.filter(
          (favori) => favori !== article
        )
      } else {
        return [...anciensFavoris, article]
      }
    })
  }

  const ajouterCommentaire = (nouveauCommentaire) => {
    setCommentaires((anciensCommentaires) => [
      ...anciensCommentaires,
      {
        id: Date.now(),
        ...nouveauCommentaire
      }
    ])
  }

  const supprimerCommentaire = (id) => {
    setCommentaires((anciensCommentaires) =>
      anciensCommentaires.filter(
        (commentaire) => commentaire.id !== id
      )
    )
  }

  const articlesFiltres = articles.filter((article) =>
    article.title.toLowerCase().includes(recherche.toLowerCase())
  )

  return (
    <main>
      <section className="hero">
        <img
          src={heroImage}
          alt="Découverte de l'Afrique"
          className="hero-image"
        />
        <div className="hero-content">
          <h1>Bienvenue sur Teranga Blog</h1>
          <p>
            Découvrez le Sénégal, sa culture, ses traditions
            et ses innovations.
          </p>
        </div>
      </section>

      <p>Nombre d'articles favoris : {favoris.length}</p>

      <input
        type="text"
        placeholder="Rechercher un article..."
        value={recherche}
        onChange={(e) => setRecherche(e.target.value)}
      />

      {articlesFiltres.map((article) => (
        <ArticleCard
          key={article.title}
          article={article}
          estFavori={favoris.includes(article)}
          onToggleFavori={() => toggleFavori(article)}
        />
      ))}

      <hr />

      <h2>Ajouter un commentaire</h2>

      <CommentaireForm
        ajouterCommentaire={ajouterCommentaire}
      />

      <ListeCommentaires
        commentaires={commentaires}
        supprimerCommentaire={supprimerCommentaire}
      />
    </main>
  )
}

export default Accueil
