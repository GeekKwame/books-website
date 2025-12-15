import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [books, setBooks] = useState([]);
  const [title, setTitle] = useState('');
  const [releaseYear, setReleaseYear] = useState(0);
  const [editingId, setEditingId] = useState(null);
  const [editingTitle, setEditingTitle] = useState('');

  useEffect(() => {
    // eslint-disable-next-line react-hooks/immutability
    fetchBooks();
  }, []);

  async function fetchBooks() {
    try {
      const response = await fetch('http://127.0.0.1:8000/api/books/');
      const data = await response.json();
      console.log(data);
      setBooks(data);
    } catch (error) {
      console.error('Error fetching books:', error);
    }
  }

  const startEditing = (book) => {
    setEditingId(book.id);
    setEditingTitle(book.title);
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditingTitle('');
  };

  const saveEditing = async (bookId) => {
    if (!editingTitle.trim()) return;
    try {
      const response = await fetch(`http://127.0.0.1:8000/api/books/${bookId}/update/`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: editingTitle.trim() }),
      });
      if (!response.ok) {
        console.error('Error updating book:', response.status, await response.text());
        return;
      }
      const updated = await response.json();
      setBooks((prev) => prev.map((b) => (b.id === updated.id ? updated : b)));
      cancelEditing();
    } catch (err) {
      console.error('Network error updating book:', err);
    }
  };

  const deleteBook = async (bookId) => {
    const confirmed = window.confirm('Delete this book?');
    if (!confirmed) return;
    try {
      const response = await fetch(`http://127.0.0.1:8000/api/books/${bookId}/delete/`, {
        method: 'DELETE',
      });
      if (!response.ok && response.status !== 204) {
        console.error('Error deleting book:', response.status, await response.text());
        return;
      }
      setBooks((prev) => prev.filter((b) => b.id !== bookId));
    } catch (err) {
      console.error('Network error deleting book:', err);
    }
  };

  const addBook = async () => {
    // Validation
    if (!title.trim()) {
      console.error('Title is required');
      return;
    }

    const bookdata = {
      title: title,
      release_year: releaseYear
    };

    try {
      const response = await fetch('http://127.0.0.1:8000/api/books/create/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(bookdata),
      });

      if (!response.ok) {
        console.error('Error creating book:', response.status, await response.text());
        return;
      }

      const data = await response.json();
      setBooks((prevBooks) => [...prevBooks, data]);
      
      // Clear form
      setTitle('');
      setReleaseYear(0);
    } catch (err) {
      console.error('Error creating book:', err);
    }
  };

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1 className="title">Book Website</h1>
          <p className="subtitle">Track and discover your favorite reads</p>
        </header>

        <div className="composer">
          <input
            className="input"
            type="text"
            placeholder="Book Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <input
            className="input"
            type="number"
            placeholder="Release Year"
            value={releaseYear || ''}
            onChange={(e) => setReleaseYear(Number(e.target.value || 0))}
          />
          <button className="button" onClick={addBook}>Add Book</button>
        </div>

        <ul className="list">
          {books.map((book) => (
            <li className="card" key={book.id ?? `${book.title}-${book.release_year}`}>
              <div className="card-content">
                {editingId === book.id ? (
                  <>
                    <input
                      className="input"
                      type="text"
                      placeholder="Edit title"
                      value={editingTitle}
                      onChange={(e) => setEditingTitle(e.target.value)}
                    />
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button className="button" onClick={() => saveEditing(book.id)}>Save</button>
                      <button className="button" style={{ background: 'linear-gradient(135deg, #6b7280, #4b5563)', color: '#e5e7eb' }} onClick={cancelEditing}>Cancel</button>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="card-title">{book.title}</div>
                    <div className="card-meta">Released in {book.release_year}</div>
                    <div style={{ display: 'flex', gap: 8, marginTop: 6 }}>
                      <button className="button" onClick={() => startEditing(book)} aria-label={`Edit ${book.title}`}>Edit</button>
                      <button className="button button--secondary" onClick={() => deleteBook(book.id)} aria-label={`Delete ${book.title}`}>Delete</button>
                    </div>
                  </>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default App