import { useEffect, useState } from 'react'
import { NavLink, useParams } from 'react-router-dom'
import axios from 'axios'
import Navbar from '../Home/Navbar'

function DetailsPage() {
  const { sayed } = useParams()          // the :sayed part of /details/:sayed
  const [text, setText] = useState(null)

  useEffect(() => {
    // in class: load all products then use text[sayed - 1];
    // final version: ask the API for one product only
    axios.get(`https://dummyjson.com/products/${sayed}`)
      .then((result) => setText(result.data))
  }, [sayed])

  return (
    <div>
      <Navbar />
      <br />
      <div className="container">
        {/* the first render happens before the data arrives → render nothing (or a spinner) */}
        {text == null ? (
          <div className="text-center py-5"><div className="spinner-border"></div></div>
        ) : (
          <div className="row">
            <div className="col-md-6">
              <img src={text.images[0]} className="w-100" alt={text.title} />
            </div>
            <div className="col-md-6 mt-5 pt-5 text-center">
              <h4 className="mt-3">Name: {text.title}</h4>
              <h6 className="mt-3">Brand: {text.brand || '—'}</h6>
              <h6 className="mt-3">Category: {text.category}</h6>
              <h6 className="mt-3">Stock: {text.stock}</h6>
              <h6 className="mt-3">Discount: {text.discountPercentage}%</h6>
              <h6 className="mt-3">Rating: {text.rating} of 5</h6>
              <h6 className="mt-3">Price: {text.price}$</h6>
              <h6 className="mt-3">ID: {text.id}</h6>
              <p className="text-muted mt-3">{text.description}</p>
              <NavLink to="/product" className="btn btn-dark form-control">Continue Shopping</NavLink>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
export default DetailsPage
