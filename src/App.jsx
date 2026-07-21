import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Contacto from "./pages/Contacto";
import Visitanos from "./pages/Visitanos";

function App() {

    return (

        <BrowserRouter>

            <Navbar />

            <main>

                <Routes>

                    <Route path="/" element={<Home />} />

                    <Route
                        path="/visitanos"
                        element={<Visitanos />}
                    />

                    <Route
                        path="/contacto"
                        element={<Contacto />}
                    />

                </Routes>

            </main>

            <Footer />

        </BrowserRouter>

    );

}

export default App;