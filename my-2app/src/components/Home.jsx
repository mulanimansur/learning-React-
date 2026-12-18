const Home = () => {
  return (
    <section className="home-section" id="home" >

      <div className="home-overlay">
        <div className="container">

          <div className="row align-items-center min-vh-100">

            <div className="col-lg-7 text-white">

              <h5 className="home-subtitle">
                WELCOME TO ROYAL TASTE
              </h5>

              <h1 className="home-title">
                Experience The <br />
                <span>Royal Taste</span>
              </h1>

              <p className="home-text">
                Discover delicious flavours, fresh ingredients
                and unforgettable dining experiences.
                We serve happiness on every plate.
              </p>

              <div className="mt-4">

                <a href="#services" className="btn gold-btn me-3">
                  Explore Menu
                </a>

                <a href="#contact" className="btn outline-btn">
                  Book A Table
                </a>

              </div>

            </div>

          </div>

        </div>
      </div>

    </section>
    
  );
};

export default Home;