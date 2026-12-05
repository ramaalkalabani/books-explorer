import axios from 'axios'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
function Books() {
    const [books, setBooks] = useState([])
    const [loading, setLoading] = useState(true)
    useEffect(() => {
     axios.get('https://openlibrary.org/search.json?q=programming')
    .then(response => {
      setBooks(response.data.docs)
    })
    .catch(error => {
      console.log(error)
    })
    .finally(() => {
      setLoading(false)
    })
    }, [])
   if (loading) {
  return <p>Loading...</p>
}
return (
  <div>
    {books.map(book => {
      const id = book.key.split('/').pop()
      return (
        <Link to={`/books/${id}`}>
          <div key={book.key}>
            <h3>{book.title}</h3>
            <p>Author: {book.author_name[0]}</p>

            {book.cover_i ? (
              <img
                src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}
                alt={book.title}
              />
            ) : (
              <p>No cover</p>
            )}
          </div>
        </Link>
      )
    })}
  </div>
)}
export default Books