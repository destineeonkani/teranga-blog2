function BarreRecherche({ recherche, setRecherche }) {
  return (
    <input
      type="text"
      placeholder="Rechercher un article..."
      value={recherche}
      onChange={(e) => setRecherche(e.target.value)}
    />
  )
}

export default BarreRecherche