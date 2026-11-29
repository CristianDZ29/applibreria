# Librería Top Ventas

Aplicación web interactiva para consultar, filtrar y analizar el catálogo de los libros más vendidos, desarrollada de forma colaborativa bajo un flujo de trabajo con Git, integración continua (CI) y despliegue continuo (CD) en Firebase Hosting.

---

## Introducción

**Librería Top Ventas** permite explorar de manera rápida los títulos con mayor demanda del catálogo. La aplicación está construida con tecnologías web estándar (**HTML5, CSS3 y JavaScript modular**) sin dependencias pesadas, lo que garantiza carga rápida y compatibilidad en dispositivos móviles y de escritorio.

### Funcionalidades principales
- Visualización de tarjetas de libros con ranking, título, autor, categoría, código y precio en pesos colombianos (COP).
- Buscador en tiempo real por título, autor o código.
- Filtro dinámico por categoría y ordenamiento por ranking o precio (menor a mayor y mayor a menor).
- Panel de estadísticas en vivo que recalcula el total de libros visibles, precio promedio y precio más accesible según los filtros aplicados.

### Estructura del proyecto

```text
applibreria/
├── .github/workflows/ci-cd.yml   # Pipeline de CI/CD con GitHub Actions
├── css/styles.css                # Hoja de estilos y diseño responsive
├── data/libros.js                # Base de datos del catálogo de libros
├── js/app.js                     # Lógica de renderizado, búsqueda y filtros
├── js/stats.js                   # Cálculo y visualización de estadísticas
├── .firebaserc                   # Vinculación con el proyecto de Firebase
├── firebase.json                 # Configuración de Firebase Hosting
├── index.html                    # Punto de entrada de la aplicación
└── README.md                     # Documentación del proyecto