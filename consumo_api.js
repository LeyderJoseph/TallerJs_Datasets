"use strict";

// =============================================
// consumo_api.js
// Módulo: Consumo de Google Sheets → Reseñas
// Proyecto: Delicias del Ayer
// =============================================

// URL del Google Sheet publicado como JSON
const SHEET_URL =
  "https://docs.google.com/spreadsheets/d/1hRFuF3iyscK_VpJXOnwY-sXG-U-fB5G_WsOnZ9A3AuQ/gviz/tq?tqx=out:json&gid=0";

// Consume Google Sheets y lo convierte a JSON usable
async function obtenerResenasSheets() {
  const respuesta = await fetch(SHEET_URL);
  const texto = await respuesta.text();

  // Limpiar el wrapper que Google le pone al JSON
  const jsonString = texto
    .replace("/*O_o*/", "")
    .replace("google.visualization.Query.setResponse(", "")
    .slice(0, -2);

  const json = JSON.parse(jsonString); // texto → objeto JS

  // Convertir rows + cols → array de objetos
  // .toLowerCase().trim() normaliza las claves: "NOMBRE" → "nombre"
  // así funciona sin importar si el sheet usa mayúsculas o minúsculas
  return json.table.rows.map(row => {
    const obj = {};
    row.c.forEach((cell, i) => {
      const clave = json.table.cols[i].label.toLowerCase().trim();
      obj[clave] = cell ? cell.v : null;
    });
    return obj;
  });
}

// Loop principal: actualiza las reseñas cada 5 segundos
async function cargarResenas() {
  try {
    const datos = await obtenerResenasSheets();

    console.clear();
    console.log("Reseñas desde Google Sheets:", datos);

    // Le pasa los datos frescos al renderizador de reseñas (definido en app.js)
    renderResenasSheets(datos);

  } catch (err) {
    console.error("Error al cargar reseñas:", err);
  }
}

setInterval(cargarResenas, 5000);
cargarResenas();