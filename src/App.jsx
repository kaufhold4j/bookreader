import { useState } from 'react'
import './App.css'
import MiradorViewer from './MiradorViewer'

function App() {
  const [bookId, setBookId] = useState('')
  const [manifests, setManifests] = useState([])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (bookId.trim()) {
      const url = `https://api.digitale-sammlungen.de/iiif-v3/presentation/v3/${bookId}/manifest`
      setManifests([url])
    }
  }

  return (
    <div className="App">
      <header>
        <h1>IIIF Book Reader</h1>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={bookId}
            onChange={(e) => setBookId(e.target.value)}
            placeholder="Enter Book ID (e.g., bsb00071107)"
          />
          <button type="submit">Load Book</button>
        </form>
      </header>
      <main>
        {manifests.length > 0 && <MiradorViewer manifests={manifests} />}
      </main>
    </div>
  )
}

export default App
