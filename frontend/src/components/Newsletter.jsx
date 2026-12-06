import "../styles/Home.css";

function Newsletter() {
  return (
    <section className="newsletter">
      <div className="newsletter-content">

        <p>STAY IN STYLE</p>

        <h2>Get 10% Off Your First Order</h2>

        <span>
          Subscribe to receive updates, access to exclusive deals
          and more.
        </span>

        <form onSubmit={(e) => {
          e.preventDefault();
          alert("Thank you for subscribing!");
        }}>
          <input
            type="email"
            placeholder="Enter your email address"
            required
          />

          <button type="submit">SUBSCRIBE</button>
        </form>

      </div>
    </section>
  );
}

export default Newsletter;