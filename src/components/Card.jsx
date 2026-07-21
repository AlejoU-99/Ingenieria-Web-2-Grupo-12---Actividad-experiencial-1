function Card({ image, title }) {

    return (

        <div className="col-md-6 col-lg-3">

            <div className="card h-100 shadow-sm">

                <img

                    src={image}

                    className="card-img-top"

                    alt={title}

                />

                <div className="card-body">

                    <h5 className="card-title text-center">

                        {title}

                    </h5>

                </div>

            </div>

        </div>

    );

}

export default Card;