import { ArrowRight, Check, ChefHat, Sparkles, UsersRound } from "lucide-react";
import { Link } from "react-router-dom";
import creamyPan from "../../assets/creamy-pan.jpg";
import flameWok from "../../assets/flame-wok.jpg";

export function LandingPage() {
  return (
    <div className="landing-shell">
      <main className="phone-frame landing-phone">
        <section className="landing-hero" aria-label="RecipeCollab landing page">
          <img className="landing-hero__image" src={flameWok} alt="Vegetables cooking in a pan" />
          <div className="landing-hero__shade" />
          <nav className="landing-nav">
            <Link to="/" className="brand-mark">
              <ChefHat size={22} />
              <span>RecipeCollab</span>
            </Link>
            <Link to="/signin" className="landing-nav__link">
              Sign In
            </Link>
          </nav>

          <div className="landing-hero__content">
            <div className="landing-photo-card">
              <img src={creamyPan} alt="Creamy skillet recipe" />
            </div>
            <p className="eyebrow">Shared pantry cooking</p>
            <h1 className="hero-title">
              Cook.
              <br />
              Eat.
              <br />
              Better!
            </h1>
            <p className="landing-copy">
              Build a group pantry, find recipes from shared ingredients, and approve requests before your food is used.
            </p>
            <div className="landing-actions">
              <Link to="/recipes" className="landing-cta" aria-label="Get started">
                <span className="landing-cta__check">
                  <Check size={23} />
                </span>
                <span>Get Started</span>
                <ArrowRight size={22} />
              </Link>
            </div>
            <div className="landing-feature-row">
              <span>
                <Sparkles size={16} /> Recipe ideas
              </span>
              <span>
                <UsersRound size={16} /> Group pantry
              </span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
