import { NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="navbar navbar-expand navbar-dark bg-dark px-3 sticky-top">
      <NavLink className="navbar-brand fw-bold" to="/">Instant37 Store</NavLink>
      <div className="navbar-nav">
        <NavLink className="nav-link" to="/" end>Home</NavLink>
        <NavLink className="nav-link" to="/product">Products</NavLink>
      </div>
    </nav>
  )
}
export default Navbar
