function renderizarEstadisticas(listaLibros) {
  const statsPanel = document.getElementById("stats-panel");
  if (!statsPanel) return;

  const total = listaLibros.length;
  const promedio =
    total > 0
      ? listaLibros.reduce((acc, item) => acc + item.precio, 0) / total
      : 0;
  const masEconomico =
    total > 0 ? Math.min(...listaLibros.map((item) => item.precio)) : 0;

  const formatoCOP = (valor) =>
    new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      maximumFractionDigits: 0
    }).format(valor);

  statsPanel.innerHTML = `
    <div class="stat-card">
      <span>Libros mostrados</span>
      <strong>${total}</strong>
    </div>
    <div class="stat-card">
      <span>Precio promedio</span>
      <strong>${formatoCOP(promedio)}</strong>
    </div>
    <div class="stat-card">
      <span>Precio más accesible</span>
      <strong>${formatoCOP(masEconomico)}</strong>
    </div>
  `;
}