<script>
  let { data } = $props();
</script>

<main class="min-h-screen flex items-center justify-center bg-gradient-to-b from-white to-blue-50 p-10">

  <div class="card">
    <h1 class="text-3xl font-bold text-blue-700">
      {data.project.title}
    </h1>

    <p class="mt-4 text-gray-600">
      {data.project.description}
    </p>
  </div>

</main>

<style>
  .card {
    background: rgba(255,255,255,0.9);
    padding: 2rem;
    border-radius: 20px;
    border: 1px solid #dbeafe;
    max-width: 500px;
    text-align: center;
    animation: fadeUp 0.6s ease;
  }

  @keyframes fadeUp {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
</style>