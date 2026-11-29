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
```
---
Link del Colab: https://colab.research.google.com/drive/1TBXkxAsYFFYt5VjN7n1e7mYVJ4y0RVLD?usp=sharing
---
## Metodología empleada de scraping

La recolección de los datos del catálogo de libros más vendidos se realizó mediante un proceso estructurado de **Web Scraping** y tratamiento **ETL (Extracción, Transformación y Carga)** en **Python** (Google Colab), dividido en cinco etapas:

### 1. Identificación de la fuente e inspección del DOM
Se seleccionó la sección de libros más vendidos de la librería en línea objetivo y se analizó su estructura HTML mediante las herramientas de desarrollador del navegador (*DevTools*). Esto permitió ubicar el contenedor de cada producto y los selectores CSS exactos para extraer los campos clave: **código, título, autor, categoría, precio y URL**.

### 2. Extracción automatizada
Con un script en Python utilizando las librerías `requests` y `BeautifulSoup`, se realizaron peticiones HTTP configuradas con encabezados estándar (`User-Agent`) para descargar el contenido HTML y recorrer de forma iterativa cada tarjeta de libro, manejando excepciones en caso de campos ausentes o cambios de formato.

### 3. Limpieza y normalización de datos
Los datos extraídos se cargaron en **Pandas** para asegurar calidad y consistencia antes de llevarlos a la aplicación web:
- **Eliminación de duplicados:** depuración de registros repetidos validando el código único de cada libro.
- **Limpieza de precios:** remoción de símbolos de moneda (`$`), espacios y separadores de miles para convertir cada precio a tipo numérico entero (`int`).
- **Normalización de texto:** eliminación de saltos de línea, espacios sobrantes y validación de URLs absolutas.
- **Asignación de ranking:** numeración secuencial según el orden de ventas obtenido de la fuente.

### 4. Exportación e integración en el aplicativo
El conjunto de datos depurado se exportó a formato JSON estructurado y se incorporó en `data/libros.js` dentro de la constante `LIBROS_MAS_VENDIDOS`. Este archivo alimenta directamente la interfaz (`js/app.js`), el módulo de estadísticas (`js/stats.js`) y es verificado automáticamente por las pruebas en `tests/app.test.js`.

### 5. Buenas prácticas y alcance académico
- Se aplicaron pausas controladas entre peticiones para no sobrecargar el servidor de origen.
- El catálogo se almacena como recurso estático en el repositorio en lugar de ejecutar scraping en tiempo real por cada usuario, garantizando tiempos de carga rápidos, disponibilidad constante y un uso estrictamente educativo de la información.
