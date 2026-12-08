const Hero = () => (
  <section className="hero" aria-labelledby="intro-title">
    <div>
      {/* The header already shows the name; this heading is for screen readers and search engines. */}
      <h1 id="intro-title" className="sr-only">Vivek Anand</h1>
      <p>I’m Vivek, a software engineer from <a href="https://www.google.com/maps/search/?api=1&query=Kerai%2C+Bihar%2C+India" target="_blank" rel="noopener noreferrer">Kerai</a>, a small village in Bihar, India. I started on the backend and it’s still where I’m most comfortable, but for the past few years, I’ve been working across the whole product: working out what to build, designing it, building the frontend and the backend, and leading the team that ships it. That’s how I’ve worked at <a href="https://apps.apple.com/app/barq/id6463204586" target="_blank" rel="noopener noreferrer">Barq</a> and now at <a href="https://www.virtualinternships.com/" target="_blank" rel="noopener noreferrer">Virtual Internships</a>. My current role is remote, so for now I’m based at home in Kerai.</p>
    </div>
    <figure className="portrait">
      <img src="/images/vivek.png" alt="Vivek Anand smiling outdoors in sunglasses" width="1264" height="842" />
    </figure>
  </section>
);

export default Hero;
