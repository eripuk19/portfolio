<script>
  import { goto } from '$app/navigation';

  const projects = [
    { slug: "instagram-clone", title: "Instagram Clone", description: "A social media app where users can post and interact with content." },
    { slug: "guido-delivery", title: "Guido Delivery App", description: "A delivery system with authentication and ordering logic." },
    { slug: "kanban", title: "Kanban Board", description: "A task management system using drag and drop interactions." },
    { slug: "learn-svg", title: "Learn SVG", description: "An experimental project exploring SVG and visuals." },
    { slug: "dice", title: "Shake the Dice", description: "A simple but interactive dice logic project." },
    { slug: "moodboard-guido", title: "Moodboard Guido", description: "A visual identity concept for Guido." },
    { slug: "flower-moodboard", title: "Flower Shop Moodboard", description: "A soft branding concept for a flower shop." },
    { slug: "logo", title: "Guido Logo", description: "Logo exploration and identity design." }
  ];
</script>

<main class="page">

  <!-- BACKGROUND -->
  <div class="blob blob1"></div>
  <div class="blob blob2"></div>

  <!-- RIGHT SIDE (PANEL + PHOTO) -->
  <div class="side-wrapper">
    <div class="panel-card">
      <p class="label">Currently</p>
      <p class="value">Teaching HTML & CSS</p>

      <p class="label">Focus</p>
      <p class="value">Web Development & Design</p>

      <p class="label">Based in</p>
      <p class="value">Albania</p>
    </div>

    <div class="profile-photo">
      <img src="/me.JPG" alt="Erisa Puka" />
    </div>
  </div>

  <!-- HERO -->
  <section class="hero">
    <h1 class="title">Erisa Puka</h1>
    <p class="subtitle">
      Developer • Designer • Building modern digital experiences
    </p>
  </section>

  <!-- ABOUT -->
  <section class="about">
    <h2>About Me</h2>

    <p>
      I am an 18-year-old developer based in Albania, currently finishing my education at HTL Peter Mahringer.
      I focus on building modern, functional and visually clean web applications.
    </p>

    <p>
      I enjoy combining development and design to create experiences that are both intuitive and visually appealing.
      My goal is to build projects that are not only working well, but also feel good to use.
    </p>

    <p>
      I also teach younger students HTML and CSS, helping them understand the basics of web development.
      This has strengthened my communication skills and deepened my technical understanding.
    </p>
  </section>

  <!-- CERTIFICATES -->
  <section class="certificates">
    <h2>Certificates</h2>

    <div class="cert-grid">
      <div class="cert">Oracle Certificate</div>
      <div class="cert">Cisco Certificate</div>
    </div>
  </section>

  <!-- SKILLS -->
  <section class="skills">
    <h2>Skills</h2>

    <div class="skills-grid">
      {#each [
        "SvelteKit","Node.js","MySQL","Tailwind",
        "UI/UX","Adobe Photoshop","Illustrator","XD"
      ] as skill}
        <div class="skill">{skill}</div>
      {/each}
    </div>
  </section>

  <!-- PROJECTS -->
  <section class="projects">
    <h2>Selected Work</h2>

    <div class="projects-grid">
      {#each projects as project, i}
        <div class="project" style="--i:{i}">
          <h3>{project.title}</h3>
          <p>{project.description}</p>

          <button on:click={() => goto(`/projects/${project.slug}`)}>
            Open →
          </button>
        </div>
      {/each}
    </div>
  </section>

</main>

<style>
  .page {
    min-height: 100vh;
    padding: 40px;
    background: #f8fbff;
    font-family: system-ui;
    position: relative;
    overflow: hidden;
  }

  /* BLOBS */
  .blob {
    position: absolute;
    border-radius: 50%;
    filter: blur(120px);
    z-index: 0;
  }

  .blob1 {
    width: 300px;
    height: 300px;
    background: #60a5fa;
    top: -50px;
    left: -50px;
  }

  .blob2 {
    width: 350px;
    height: 350px;
    background: #3b82f6;
    bottom: -100px;
    right: -80px;
  }

  /* SIDE WRAPPER */
  .side-wrapper {
    position: absolute;
    top: 120px;
    right: 60px;
    display: flex;
    gap: 20px;
    z-index: 2;
  }

  /* PANEL */
  .panel-card {
    width: 220px;
    padding: 20px;
    border-radius: 18px;
    background: rgba(255,255,255,0.95);
    border: 2px solid #3b82f6;
    box-shadow: 0 10px 30px rgba(59,130,246,0.15);
  }

  .label {
    font-size: 12px;
    color: #64748b;
    margin-top: 10px;
  }

  .value {
    font-weight: 600;
    color: #1e3a8a;
  }

  /* PHOTO */
  .profile-photo img {
    width: 180px;
    height: 180px;
    object-fit: cover;
    border-radius: 16px;
    border: 3px solid #3b82f6;
  }

  /* HERO */
  .hero {
    margin-bottom: 60px;
    position: relative;
    z-index: 1;
  }

  .title {
    font-size: 56px;
    font-weight: 800;
    color: #1e3a8a;
  }

  .subtitle {
    margin-top: 10px;
    color: #475569;
  }

  /* ABOUT */
  .about {
    max-width: 700px;
    margin-bottom: 60px;
    position: relative;
    z-index: 1;
  }

  .about h2 {
    color: #1e40af;
    margin-bottom: 15px;
  }

  .about p {
    margin-bottom: 15px;
    color: #475569;
    line-height: 1.6;
  }

  /* CERTIFICATES */
  .certificates {
    margin-bottom: 60px;
    position: relative;
    z-index: 1;
  }

  .cert-grid {
    display: flex;
    gap: 15px;
  }

  .cert {
    padding: 10px 20px;
    border-radius: 999px;
    background: #dbeafe;
    color: #1e3a8a;
    font-weight: 600;
  }

  /* SKILLS */
  .skills {
    margin-bottom: 60px;
    position: relative;
    z-index: 1;
  }

  .skills-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
  }

  .skill {
    padding: 10px 16px;
    background: rgba(255,255,255,0.7);
    border-radius: 999px;
    border: 1px solid #bfdbfe;
  }

  /* PROJECTS */
  .projects {
    position: relative;
    z-index: 1;
  }

  .projects-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
    gap: 20px;
  }

  .project {
    padding: 20px;
    border-radius: 18px;
    background: rgba(255,255,255,0.9);
    border: 1px solid #dbeafe;
    transition: 0.4s;
    animation: fadeUp 0.6s ease forwards;
    animation-delay: calc(var(--i) * 0.1s);
    opacity: 0;
  }

  .project:hover {
    transform: translateY(-8px);
    box-shadow: 0 15px 30px rgba(59,130,246,0.2);
  }

  .project h3 {
    color: #1e3a8a;
  }

  .project p {
    font-size: 14px;
    color: #475569;
  }

  .project button {
    margin-top: 10px;
    background: none;
    border: none;
    color: #2563eb;
    font-weight: 600;
    cursor: pointer;
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
</style>