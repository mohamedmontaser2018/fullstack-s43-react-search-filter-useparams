import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import axios from 'axios'
import Navbar from '../Home/Navbar'

function ProductPage() {
  const [text, setText] = useState([])
  const [search, setSearch] = useState('')
  const [live, setLive] = useState(true)   // live search (onChange) or button search

  useEffect(() => {
    axios.get('https://dummyjson.com/products?limit=0')
      .then((mohamed) => setText(mohamed.data.products))
  }, [])

  // version 1: search while typing
  const getValue = (event) => {
    if (live) setSearch(event.target.value)
  }
  // version 2: search when the button is clicked
  const searchByButton = () => {
    setSearch(document.getElementById('valueInput').value)
  }

  // empty search → show everything, otherwise keep matching titles (case-insensitive)
  const filtered = text.filter((item) =>
    search === '' || item.title.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      <Navbar />
      <br />
      <div className="container">
        <div className="row">
          <div className="col-md-10 m-auto d-flex gap-2 mb-2">
            <input id="valueInput" onChange={getValue} type="text" className="form-control" placeholder="Search.." />
            <button onClick={searchByButton} className="btn btn-success">Search</button>
          </div>
          <div className="col-md-10 m-auto mb-4 small text-muted">
            <label><input type="checkbox" className="form-check-input me-1" checked={live} onChange={() => setLive(!live)} />search while typing</label>
            <span className="ms-3">{filtered.length} of {text.length} products</span>
          </div>
        </div>

        <div className="row">
          {text.length === 0 && <div className="text-center"><div className="spinner-border"></div></div>}
          {filtered.map((item) => (
            <div className="col-md-4 text-center mb-5" key={item.id}>
              <div className="card product-card h-100 p-3">
                <img src={item.images[0]} className="w-100" alt={item.title} />
                <h5 className="mt-2">Name: {item.title}</h5>
                <h6>Price: {item.price}$</h6>
                <h6 className="text-muted">ID: {item.id}</h6>
                {/* template literal builds /details/5 for product 5 */}
                <NavLink to={`/details/${item.id}`} className="btn btn-dark form-control mt-auto">
                  <i className="fa-solid fa-eye me-1"></i> Details
                </NavLink>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
export default ProductPage
