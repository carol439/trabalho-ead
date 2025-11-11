const API_URL = "https://rickandmortyapi.com/api/character";

async function carregarPersonagens() {
  try {
    const resposta = await fetch(API_URL);
    const dados = await resposta.json();
    const personagens = dados.results;

    const container = document.getElementById("cards-container");

    personagens.forEach(personagem => {
      const card = document.createElement("div");
      card.classList.add("card");

      const img = document.createElement("img");
      img.src = personagem.image;
      img.alt = personagem.name;

      const content = document.createElement("div");
      content.classList.add("card-content");

      const nome = document.createElement("h3");
      nome.textContent = personagem.name;

      const status = document.createElement("p");
      status.innerHTML = `<strong>Status:</strong> ${personagem.status}`;

      const especie = document.createElement("p");
      especie.innerHTML = `<strong>Espécie:</strong> ${personagem.species}`;

      const origem = document.createElement("p");
      origem.innerHTML = `<strong>Origem:</strong> ${personagem.origin.name}`;

      content.appendChild(nome);
      content.appendChild(status);
      content.appendChild(especie);
      content.appendChild(origem);
      card.appendChild(img);
      card.appendChild(content);

      container.appendChild(card);
    });
  } catch (erro) {
    console.error("Erro ao carregar os personagens:", erro);
    const container = document.getElementById("cards-container");
    container.innerHTML =
      "<p>Erro ao carregar os personagens. Tente novamente mais tarde.</p>";
  }
}

window.onload = carregarPersonagens;
