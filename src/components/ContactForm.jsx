function ContactForm() {

    return (

        <section className="form container py-5">

            <div className="row justify-content-center">

                <div className="col-lg-8">

                    <p className="p-contacto text-center fw-bold mb-5">

                        Si deseas radicar una <span>Queja o Reclamo</span>, 
                        te invitamos a ingresar al siguiente link y a completar el formulario. Por este medio, 
                        nuestro equipo encargado se pondrá en contacto contigo para dar una respuesta formal a tu 
                        requerimiento.

                    </p>

                    <div className="text-center">

                            <button
                                type="submit"
                                className="btn btn-form btn-dark btn-lg px-5"
                            >

                                Formulario Aqui

                            </button>

                        </div>

                    <form>

                        <div className="mb-3">

                            <label className="form-label">

                                Asunto

                            </label>

                            <select className="form-select">

                                <option>Felicitación</option>

                                <option>Trabaja con nosotros</option>

                                <option>Facturación Electrónica</option>

                                <option>Otro</option>

                            </select>

                        </div>

                        <div className="mb-3">

                            <label className="form-label">

                                Nombre

                            </label>

                            <input
                                type="text"
                                className="form-control"
                                placeholder="Ingresa tu nombre"
                            />

                        </div>

                        <div className="mb-3">

                            <label className="form-label">

                                Correo electrónico

                            </label>

                            <input
                                type="email"
                                className="form-control"
                                placeholder="correo@ejemplo.com"
                            />

                        </div>

                        <div className="mb-3">

                            <label className="form-label">

                                Teléfono

                            </label>

                            <input
                                type="tel"
                                className="form-control"
                                placeholder="3001234567"
                            />

                        </div>

                        <div className="mb-3">

                            <label className="form-label">

                                Ciudad

                            </label>

                            <input
                                type="text"
                                className="form-control"
                                placeholder="Ciudad"
                            />

                        </div>

                        <div className="mb-4">

                            <label className="form-label">

                                Comentario

                            </label>

                            <textarea
                                rows="5"
                                className="form-control"
                                placeholder="Escribe tu comentario..."
                            >

                            </textarea>

                        </div>

                        <div className="text-center">

                            <button
                                type="submit"
                                className="btn btn-form btn-dark btn-lg px-5"
                            >

                                Enviar

                            </button>

                        </div>

                    </form>

                </div>

            </div>

        </section>

    );

}

export default ContactForm;