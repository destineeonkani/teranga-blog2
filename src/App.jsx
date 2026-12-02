import { useState } from 'react'
import {
  createBrowserRouter,
  NavLink,
  Outlet
} from 'react-router'
import { RouterProvider } from 'react-router/dom'
import Accueil from './pages/Accueil'
import Articles from './pages/Articles'
import DetailArticle from './pages/DetailArticle'
import Auteurs from './pages/Auteurs'
import Auteur from './pages/Auteur'
import Favoris from './pages/Favoris'
import Introuvable from './pages/Introuvable'
import './App.css'

function Layout() {
  const [favoris, setFavoris] = useState([])

  return (
    <>
      <header className="site-header">
        <div className="header-container">
          <h1 className="logo">Teranga Blog</h1>
          <nav className="navigation">
            <NavLink to="/" end>Accueil</NavLink>
            <NavLink to="/articles">Articles</NavLink>
            <NavLink to="/auteurs">Auteurs</NavLink>
            <NavLink to="/favoris">
              Favoris ({favoris.length})
            </NavLink>
          </nav>
        </div>
      </header>

      <Outlet context={{ favoris, setFavoris }} />
    </>
  )
}

const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, Component: Accueil },
      { path: 'articles', Component: Articles },
      { path: 'article/:id', Component: DetailArticle },
      { path: 'auteurs', Component: Auteurs },
      { path: 'auteur/:id', Component: Auteur },
      { path: 'favoris', Component: Favoris },
      { path: '*', Component: Introuvable },
    ],
  },
], {
  basename: import.meta.env.BASE_URL,
})

function App() {
  return <RouterProvider router={router} />
}

export default App