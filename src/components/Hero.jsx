function Hero({ titulo, descripcion, imagen }) {

    return (

        <section className="hero position-relative">

            <img
                src={imagen}
                className="img-fluid w-100"
                alt={titulo}
            />

            <div className="position-absolute bottom-0 end-0 text-end text-white p-4">

                <h1>{titulo}</h1>

                <p>{descripcion}</p>

            </div>

        </section>

    );

}

export default Hero;