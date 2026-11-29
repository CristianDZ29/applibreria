const booksGrid = document.getElementById("books-grid");
const searchInput = document.getElementById("search-input");
const categoryFilter = document.getElementById("category-filter");
const sortSelect = document.getElementById("sort-select");

function formatearPrecio(valor) {
    return new Intl.NumberFormat("es-CO", {
        style: "currency",
        currency: "COP",
        maximumFractionDigits: 0
    }).format(valor);
}

function cargarCategorias() {
    const categorias = [...new Set(LIBROS_MAS_VENDIDOS.map((l) => l.categoria))];
    categorias.forEach((cat) => {
        const option = document.createElement("option");
        option.value = cat;
        option.textContent = cat;
        categoryFilter.appendChild(option);
    });
}

function renderizarLibros(lista) {
    if (lista.length === 0) {
        booksGrid.innerHTML = `<p class="empty-msg">No se encontraron libros con ese criterio.</p>`;
        return;
    }

    booksGrid.innerHTML = lista
        .map(
            (libro) => `
      <article class="book-card">
        <span class="badge-rank">#${libro.ranking} Más vendido</span>
        <span class="book-category">${libro.categoria}</span>
        <h3>${libro.titulo}</h3>
        <p class="book-author">${libro.autor}</p>
        <p class="book-code">Código: ${libro.codigo}</p>
        <div class="book-footer">
          <span class="book-price">${formatearPrecio(libro.precio)}</span>
          <a href="${libro.url}" target="_blank" rel="noopener noreferrer" class="btn-detail">Ver libro</a>
        </div>
      </article>
    `
        )
        .join("");
}

function aplicarFiltros() {
    const texto = searchInput.value.toLowerCase().trim();
    const categoria = categoryFilter.value;
    const orden = sortSelect.value;

    let filtrados = LIBROS_MAS_VENDIDOS.filter((libro) => {
        const coincideTexto =
            libro.titulo.toLowerCase().includes(texto) ||
            libro.autor.toLowerCase().includes(texto) ||
            libro.codigo.toLowerCase().includes(texto);
        const coincideCat = categoria === "todas" || libro.categoria === categoria;
        return coincideTexto && coincideCat;
    });

    if (orden === "precio-asc") {
        filtrados.sort((a, b) => a.precio - b.precio);
    } else if (orden === "precio-desc") {
        filtrados.sort((a, b) => b.precio - a.precio);
    } else {
        filtrados.sort((a, b) => a.ranking - b.ranking);
    }

    renderizarLibros(filtrados);
    if (typeof renderizarEstadisticas === "function") {
        renderizarEstadisticas(filtrados);
    }
}

cargarCategorias();
aplicarFiltros();

searchInput.addEventListener("input", aplicarFiltros);
categoryFilter.addEventListener("change", aplicarFiltros);
sortSelect.addEventListener("change", aplicarFiltros);