import { NavLink } from "react-router-dom";

function Navbar() {

    return (

        <nav className="navbar navbar-expand-lg bg-white shadow-sm sticky-top">

            <div className="container">

                <NavLink
                    className="navbar-brand"
                    to="/"
                >


                    <h2 className="m-0 fw-bold">

                        Bakery House

                    </h2>

                </NavLink>


                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#menuPrincipal"
                >

                    <span className="navbar-toggler-icon"></span>

                </button>

                {/* Menú */}

                <div
                    className="collapse navbar-collapse justify-content-end"
                    id="menuPrincipal"
                >

                    <ul className="navbar-nav align-items-lg-center">

                        <li className="nav-item">

                            <NavLink
                                className="nav-link"
                                to="/"
                            >

                                Menú

                            </NavLink>

                        </li>

                        <li className="nav-item">

                            <NavLink
                                className="nav-link"
                                to="/visitanos"
                            >

                                Visítanos

                            </NavLink>

                        </li>

                        <li className="nav-item">

                            <NavLink
                                className="nav-link"
                                to="/contacto"
                            >

                                Contáctanos

                            </NavLink>

                        </li>

                        <li className="nav-item ms-lg-3">
                        <div className="input-group">

                             <input

                             type="text"

                             className="form-control search-box"
                             
                             placeholder="¿Tengo antojos de...?"

                              />

                              <span className="input-group-text search-icon-box">

                                <i className="bi bi-search search-icon"></i>

                                </span>

                        </div>
                        
                        </li>

                    </ul>

                </div>

            </div>

        </nav>

    );

}

export default Navbar;