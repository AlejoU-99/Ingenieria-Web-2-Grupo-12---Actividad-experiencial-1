import Card from "./Card";

function StoreSection() {

    const stores = [

        {
            image: "/src/assets/img/punto1.jpg",
            title: "Punto 1",
        },

        {
            image: "/src/assets/img/punto2.jpg",
            title: "Punto 2",
        },

        {
            image: "/src/assets/img/punto3.jpg",
            title: "Punto 3",
        },

        {
            image: "/src/assets/img/punto4.jpg",
            title: "Punto 4",
        }

    ];

    return (

        <section className="py-3">

            <div className="container">

                <div className="title text-center mb-5">

                    <h2 className="fw-bold">

                        Otros puntos de venta

                    </h2>

                </div>

                <div className="row g-4">

                    {

                        stores.map((store, index) => (

                            <Card

                                key={index}

                                image={store.image}

                                title={store.title}

                                

                            />

                        ))

                    }

                </div>
                
                <br />
            </div>

        </section>

    );

}

export default StoreSection;