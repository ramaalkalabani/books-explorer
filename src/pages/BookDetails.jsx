import axios from 'axios'
import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'

function BookDetails() {
  const { id } = useParams()

  const [book, setBook] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)

    axios.get(`https://openlibrary.org/works/${id}.json`)
      .then(response => {
        setBook(response.data)
        console.log(response.data)
      })
      .catch(error => {
        console.log(error)
      })
      .finally(() => {
        setLoading(false)
      })
  }, [id])

  if (loading) {
    return <p>Loading...</p>
  }

  if (!book) {
    return <p>Book details could not be loaded.</p>
  }

  let description = 'No description available.'

  if (typeof book.description === 'string') {
    description = book.description
  } else if (book.description) {
    description = book.description.value
  }

  return (
    <div>
      <h1>{book.title}</h1>

      <p>{description}</p>

      {book.covers && book.covers.length > 0 ? (
        <img
          src={`https://covers.openlibrary.org/b/id/${book.covers[0]}-L.jpg`}
          alt={book.title}
        />
      ) : (
        <p>No cover</p>
      )}

      <Link to="/books">Back to Books</Link>
    </div>
  )
}

export default BookDetails
