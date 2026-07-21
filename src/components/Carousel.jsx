function Carousel() {

    return (

        <section className="carousel">

            <div>

                <div
                    id="carousel"
                    className="carousel slide"
                    data-bs-ride="carousel"
                >

                    <div className="carousel-inner">

                        <div className="carousel-item active">

                            <img
                                src="/src/assets/img/banner1.png"
                                className="d-block w-100"
                                alt=""
                            />

                        </div>

                        <div className="carousel-item">

                            <img
                                src="/src/assets/img/banner2.png"
                                className="d-block w-100"
                                alt=""
                            />

                        </div>

                    </div>

                    <button
                        className="carousel-control-prev"
                        type="button"
                        data-bs-target="#carousel"
                        data-bs-slide="prev"
                    >

                        <span className="carousel-control-prev-icon"></span>

                    </button>

                    <button
                        className="carousel-control-next"
                        type="button"
                        data-bs-target="#carousel"
                        data-bs-slide="next"
                    >

                        <span className="carousel-control-next-icon"></span>

                    </button>

                </div>

            </div>

        </section>

    );

}

export default Carousel;