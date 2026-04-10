const toggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav");

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    nav.classList.toggle("active");
  });
}

// Scroll suave
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href"))
      .scrollIntoView({ behavior: "smooth" });
  });
});
const projetos = {
  1: {
    titulo: "Projeto 1",
    descricao: "Descrição completa do projeto 1. Texto modelo detalhando funcionalidades, tecnologias utilizadas e objetivos.",
    tecnologias: "HTML, CSS, JavaScript",
    imagem: "/img/projeto.webp"
  },
  2: {
    titulo: "Projeto 2",
    descricao: "Descrição completa do projeto 2. Texto modelo detalhando funcionalidades e desafios enfrentados.",
    tecnologias: "React, Node.js",
    imagem: "/img/projeto2.png"
  },
  3: {
    titulo: "Projeto 3",
    descricao: "Descrição completa do projeto 3. Texto modelo detalhando resultados alcançados.",
    tecnologias: "Full Stack",
    imagem: "/img/projeto3.jpg"
  }
};

const params = new URLSearchParams(window.location.search);
const id = params.get("id");

const projeto = projetos[id];

const container = document.getElementById("conteudo-projeto");

if (projeto) {
  container.innerHTML = `
    <h1>${projeto.titulo}</h1>
    <img src="${projeto.imagem}" style="width:100%; max-width:800px; margin:30px 0; border-radius:10px;">
    <p>${projeto.descricao}</p>
    <h3 style="margin-top:30px;">Tecnologias Utilizadas</h3>
    <p>${projeto.tecnologias}</p>
  `;
} else {
  container.innerHTML = "<h1>Projeto não encontrado</h1>";
}