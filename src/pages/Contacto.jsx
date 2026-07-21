import Hero from "../components/Hero";
import Form from "../components/ContactForm";


function contacto(){

    return(

        <>
            <Hero
                titulo="Contáctanos"
                descripcion="60(1) 711 1111"
                imagen="src/assets/img/hero-contactanos.jpg"
                
            />
            <Form />

        </>

    );

}

export default contacto;