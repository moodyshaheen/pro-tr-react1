import { useContext } from 'react';
import { FaHeart } from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";
import './Navpar.css';
import { Link } from 'react-router-dom';
import { AuthContext } from '../../contexet/Authcontext';
import { CartContext } from '../../contexet/CartContexet';

function Navpar() {
  const { currentuser, lodingdisplaycurrentData, logout } = useContext(AuthContext);
  const { cartIdes } = useContext(CartContext);

  const totalQuantitty = Object.values(cartIdes).reduce((a, b) => a + b, 0);

  return (
    <div className="Navpar">
      <nav className="navbar navbar-expand-lg">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">
            Bravo <span style={{ color: 'var(--main-color)' }}>Shop</span>
          </a>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
              <li className="nav-item"><Link to='/' className="nav-link">Home</Link></li>
              <li className="nav-item"><Link to='/about' className="nav-link">About</Link></li>
              <li className="nav-item"><Link to='/shop' className="nav-link">Shop</Link></li>

              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  href="#"
                  id="navbarDropdown"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Products
                </a>
                <ul className="dropdown-menu p-2">
                  <li><Link to='/fakestore' className="dropdown-item">Fake Store</Link></li>
                  <li><Link to='/dummystore' className="dropdown-item">Dummy Store</Link></li>
                </ul>
              </li>

              <li className="nav-item"><Link to='/contact' className="nav-link">Contact</Link></li>
            </ul>

            <div className="proccesss d-flex gap-3">
              {!currentuser ? (
                <div className="authHendler">
                  <Link to='/register'> Register </Link>
                  <Link to='/login'> Login </Link>
                </div>
              ) : (
                <div className="dropdown">
                  <button
                    className="btn btn-secondary dropdown-toggle"
                    type="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    Welcome: <span style={{ color: 'var(--main-color)' }}>{currentuser.firstName}</span>
                  </button>
                  <ul className="dropdown-menu text-center p-2">
                    <li>
                      <Link to='/profile' className="btn btn-success w-100" style={{ color: '#fff' }}>
                        Profile
                      </Link>
                    </li>
                    <li>
                      <button
                        type="button"
                        className="btn btn-danger btn-sm w-100 mt-1"
                        data-bs-toggle="modal"
                        data-bs-target="#exampleModal"
                      >
                        Logout
                      </button>
                    </li>
                    <li>
                      <Link to='/orders' className="btn btn-dark w-100 mt-1">
                        Orders
                      </Link>
                    </li>
                  </ul>
                </div>
              )}

              <div className="proccesss d-flex gap-3">
                <Link to="#" style={{ color: '#fff', textDecoration: 'none' }}>
                  <FaHeart className="icon fs-5" />
                  <sup> (0) </sup>
                </Link>
                <Link to='/cart' style={{ color: '#fff', textDecoration: 'none' }}>
                  <FaCartShopping className="icon fs-5" />
                  <sup> ({totalQuantitty}) </sup>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* ✅ Modal Logout */}
      <div className="modal fade" id="exampleModal" tabIndex="-1" aria-hidden="true">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Alert !!!</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body">
              <p>Are you sure you want to logout?</p>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">
                Cancel
              </button>
              <button type="button" className="btn btn-danger" onClick={logout}>
                Confirm
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Navpar;
