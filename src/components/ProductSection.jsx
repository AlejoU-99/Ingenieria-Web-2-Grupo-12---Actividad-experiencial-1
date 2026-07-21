import Card from "./Card";

function ProductSection() {

    const products = [


        {

            image: "/src/assets/img/producto1.jpg",

            title: "LANZAMIENTOS",

        },

        {

            image: "/src/assets/img/producto2.jpg",

            title: "PROMOCIONES",

        },

        {

            image: "/src/assets/img/producto3.jpg",

            title: "DESAYUNOS",


        },

        {

            image: "/src/assets/img/producto4.jpg",

            title: "TARDES SANTAFEREÑAS",

        },

         {

            image: "/src/assets/img/producto5.jpg",

            title: "PARA SEGUIR EL DÍA",


        },


             {

            image: "/src/assets/img/producto6.jpg",

            title: "ACOMPAÑAMIENTOS",


        },

            {

            image: "/src/assets/img/producto7.jpg",

            title: "ANTOJOS",


        },

        {

            image: "/src/assets/img/producto8.jpg",

            title: "TORTAS Y PONQUÉS",


        },

         {

            image: "/src/assets/img/producto9.jpg",

            title: "PANES PARA LA MESA",


        },

         {

            image: "/src/assets/img/producto10.jpg",

            title: "REPOSTERIA",


        },

    ];

    return (

        <section className="menu py-5">

            <div className="container">

                <div className=" section-title text-center mb-5">

                    <h2 className="fw-bold">
                        Menú
                    </h2>
                </div>

                <div className="row g-4">

                    {

                        products.map((product, index) => (

                            <Card

                                key={index}

                                image={product.image}

                                title={product.title}

                            />

                        ))

                    }

                </div>

            </div>

        </section>

    );

}

export default ProductSection;