import profile from "../assets/profile.jpg";

function Hero() {
  return (
    <section className="hero" id="home">
      
      <div className="hero-content">

        <div className="text">
          <h1>
            Hi, I'm <span>Developer</span>
          </h1>
          <p>React Frontend Developer</p>

          <button>View Work</button>
        </div>

        <div className="image">
          <img src={profile} alt="profile" />
        </div>

      </div>

    </section>
  );
}

export default Hero;