document.getElementById("btnGerar").addEventListener("click", () => {
  const titulo = document.getElementById("titulo").value || "Popup sem título";

  // Conteúdo HTML do popup
  const conteudo = `
    <!DOCTYPE html>
    <html lang="pt-BR">
    <head>
      <meta charset="UTF-8">
      <title>${titulo}</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          background: #fafafa;
          margin: 20px;
          text-align: center;
        }
        h1 {
          color: #444;
        }
      </style>
    </head>
    <body>
      <h1>${titulo}</h1>
      <p>Este conteúdo foi gerado dinamicamente com Blob!</p>
    </body>
    </html>
  `;

  // Criar Blob
  const blob = new Blob([conteudo], { type: "text/html" });
  const url = URL.createObjectURL(blob);

  // Abrir em novo popup
  window.open(url, "popupWindow", "width=500,height=400");
});
