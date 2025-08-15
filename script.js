// Configura o marked com highlight.js integrado
marked.setOptions({
  langPrefix: 'language-', // padrão do hljs
  highlight: function(code, lang) {
    if (lang && hljs.getLanguage(lang)) {
      return hljs.highlight(code, { language: lang }).value;
    }
    return hljs.highlightAuto(code).value;
  }
});

// Função para carregar Markdown
function loadMarkdown(path) {
  fetch(path)
    .then(res => {
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      return res.text();
    })
    .then(text => {
      // Normaliza quebras de linha
      const markdown = text.replace(/\r\n/g, '\n');
      // Renderiza Markdown com syntax highlight
      document.getElementById('preview').innerHTML = marked.parse(markdown);
    })
    .catch(err => {
      document.getElementById('preview').innerHTML = `
        <p style="color:red;">Erro ao carregar o arquivo Markdown.</p>
        <pre>${err}</pre>
      `;
      console.error(err);
    });
}

// Chama a função com o caminho do Markdown
loadMarkdown('../resource/SQL.md');