const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

// Cargar el arreglo LIBROS_MAS_VENDIDOS desde data/libros.js sin modificar el archivo
function cargarLibros() {
    const codigo = fs.readFileSync("data/libros.js", "utf8");
    return vm.runInNewContext(`${codigo}\nLIBROS_MAS_VENDIDOS;`);
}

test("index.html enlaza correctamente estilos, scripts y contenedor principal", () => {
    const html = fs.readFileSync("index.html", "utf8");
    assert.match(html, /css\/styles\.css/);
    assert.match(html, /data\/libros\.js/);
    assert.match(html, /js\/app\.js/);
    assert.match(html, /js\/stats\.js/);
    assert.match(html, /id="books-grid"/);
});

test("El catálogo contiene libros con todos los campos obligatorios", () => {
    const libros = cargarLibros();
    assert.ok(Array.isArray(libros), "LIBROS_MAS_VENDIDOS debe ser un arreglo");
    assert.ok(libros.length > 0, "El catálogo no puede estar vacío");

    for (const libro of libros) {
        assert.equal(typeof libro.ranking, "number", "ranking debe ser numérico");
        assert.ok(libro.titulo && libro.titulo.trim().length > 0, "titulo es obligatorio");
        assert.ok(libro.autor && libro.autor.trim().length > 0, "autor es obligatorio");
        assert.ok(libro.categoria && libro.categoria.trim().length > 0, "categoria es obligatorio");
        assert.ok(typeof libro.precio === "number" && libro.precio > 0, "precio debe ser mayor a 0");
    }
});

test("No existen códigos de libro duplicados en el catálogo", () => {
    const libros = cargarLibros();
    const codigos = libros.map((l) => l.codigo);
    const unicos = new Set(codigos);
    assert.equal(unicos.size, codigos.length, "Se encontraron códigos de libro repetidos");
});

test("firebase.json tiene una configuración válida de Hosting", () => {
    const config = JSON.parse(fs.readFileSync("firebase.json", "utf8"));
    assert.ok(config.hosting, "Falta la sección hosting en firebase.json");
    assert.ok(config.hosting.public, "Falta la propiedad public en hosting");
});