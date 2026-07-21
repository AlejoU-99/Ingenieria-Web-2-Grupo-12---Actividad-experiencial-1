import Hero from "../components/Hero";
import MapSection from "../components/MapSection";
import StoreSection from "../components/StoreSection";

function Visitanos(){

    return(

        <>

            <Hero
                titulo="Visítanos"
                descripcion="Encuentra el punto de venta más cercanos."
                imagen="src/assets/img/hero-visitanos.jpg"
                
            />

            <MapSection />

            <StoreSection />

        </>

    );

}

export default Visitanos;