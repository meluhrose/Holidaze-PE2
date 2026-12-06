import { Link } from "react-router-dom";
import aboutImage from "../assets/images/holidaze-about.jpg";
import "../styles/pages/about.css";

export default function AboutPage() {
  return (
    <main>
      <div className="container py-5">
        <section
          className="row align-items-center g-4 g-lg-5 mb-5"
          aria-labelledby="about-title"
        >
          <div className="col-lg-6">
            <p className="about-label text-uppercase fw-bold mb-3">
              About Holidaze
            </p>

            <h1 id="about-title" className="about-title fw-bold mb-3">
              Memorable stays.
              <br />
              Meaningful connections.
            </h1>

            <p className="about-intro mb-3">
              A great trip starts with a place that feels right. Somewhere to
              slow down, try something new and make a few memories along the
              way.
            </p>

            <p className="about-description mb-0">
              Holidaze brings curious guests and welcoming venue hosts together.
              From coastal hideaways to city retreats, we help you discover a
              stay that feels like your kind of escape.
            </p>
          </div>

          <div className="col-lg-6">
            <img
              src={aboutImage}
              alt="Woman wearing a hat sitting on a lounge chair by the pool"
              className="about-image img-fluid w-100 object-fit-cover"
              width={800}
              height={500}
            />
          </div>
        </section>

        {/* Explore and become a host */}
        <div className="row g-3">
          <div className="col-md-6">
            <section className="card about-card h-100 p-4">
              <h2 className="about-card-title fw-bold">
                Find your next escape
              </h2>

              <p className="about-description mb-3">
                A weekend away or a change of scenery. Discover somewhere you’ll
                be glad you found.
              </p>

              <div className="mt-auto">
                <Link to="/venues" className="btn primary-accent-btn">
                  Explore venues
                </Link>
              </div>
            </section>
          </div>

          <div className="col-md-6">
            <section className="card about-card h-100 p-4">
              <h2 className="about-card-title fw-bold">
                Make someone feel welcome
              </h2>

              <p className="about-description mb-3">
                Have a space to share? Bring your venue to Holidaze and help
                turn a trip into a memorable stay.
              </p>

              <div className="mt-auto">
                <Link to="/register" className="btn secondary-btn">
                  Become a host
                </Link>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
