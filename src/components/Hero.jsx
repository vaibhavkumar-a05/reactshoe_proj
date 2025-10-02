const HeroSection = () => {
  return (
    <main className="hero container">
      <div className="hero-content">
        <h1>LIFE IS SHORT BUY THE SHOES</h1>
        <p>
          WHERE EVERY STEP CREATES A STORY. FOOTWEAR FOR YOUR JOURNEY, STORIES FOR YOUR LIFE. WEAR THE SHOES, SHARE THE NARRATIVE.
        </p>

        <div className="hero-btn">
          <button className="btn btn-success">Shop Now </button>
          <button className="btn btn-success">Category</button>
        </div>

        <div className="shopping">
          <p style={{marginTop:"5px"}}>Also Available On</p>

          <div className="brand-icons">
            <img src="/images/amazon.png" alt="amazon-logo" />
            <img src="/images/flipkart.png" alt="flipkart-logo" />
          </div>
        </div>
      </div>
      <div className="hero-image" style={{marginLeft:"50px"}}>
        <img src="/images/shoe_image.png" alt="hero-image" />
      </div>
    </main>
  );
};

export default HeroSection;