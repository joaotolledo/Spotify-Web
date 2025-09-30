// Dados de músicas em alta
const musicasEmAlta = [
  {
    titulo: "Melhor Amigo / O Que Seria de Mim - Ao Vivo",
    artistas: "Nair Nani, Dimy Francisco, Eunice Zumbuca",
    capa: "/assets/Capa-musicas/melhor-amigo.jpg",
  },
  {
    titulo: "Jesus, o Sol e o Reggae",
    artistas: "Salomão",
    capa: "/assets/Capa-musicas/jesus-o-sol-e-o-reggae.jpg",
  },
  {
    titulo: "gradecer (hoje eu só quero)",
    artistas: "José Jr, Jorge Olliver",
    capa: "/assets/Capa-musicas/gradecer.jpg",
  },
  {
    titulo: "Meu Tudo",
    artistas: "Silas Magalhães",
    capa: "/assets/Capa-musicas/meu-tudo.jpg",
  },
  {
    titulo: "Estações",
    artistas: "raíSys Music, Jessé Aguiar, Misaías Oliveira",
    capa: "/assets/Capa-musicas/estacoes.jpg",
  },
  {
    titulo: "Pela Fé - Ao Vivo",
    artistas: "Eli Soares",
    capa: "/assets/Capa-musicas/pela-fe.jpg",
  },
  {
    titulo: "pedidos e velas - Ao Vivo",
    artistas: "José Jr, Fellipe Fernandes",
    capa: "/assets/Capa-musicas/pedidos-e-velas.jpg",
  },
  {
    titulo: "Vem Habitar",
    artistas: "Alessandro Vilas Boas",
    capa: "/assets/Capa-musicas/vem-habitar.jpg",
  },
  {
    titulo: "Perfect Peace",
    artistas: "Sondae",
    capa: "/assets/Capa-musicas/perfect-peace.jpg",
  },
  {
    titulo: "Novo Nome",
    artistas: "Ulysses Manso",
    capa: "/assets/Capa-musicas/novo-nome.jpg",
  },
  {
    titulo: "RIO",
    artistas: "WHATUPRG, Nesk Only",
    capa: "/assets/Capa-musicas/rio.jpg",
  },
  {
    titulo: "Portas Abertas",
    artistas: "Eli Soares",
    capa: "/assets/Capa-musicas/portas-abertas.jpg",
  },
  {
    titulo: "Em Teus Braços - Nova Versão",
    artistas: "Laura Souguellis",
    capa: "/assets/Capa-musicas/em-teus-bracos-nova-versao.jpg",
  },
  {
    titulo: "Sagrado - Ao Vivo",
    artistas: "Marcos Almeida",
    capa: "/assets/Capa-musicas/sagrado.jpg",
  },
  {
    titulo: "De Malas Prontas",
    artistas: "Rodolfo Abrantes",
    capa: "/assets/Capa-musicas/de-malas-prontas.jpg",
  },
  {
    titulo: "Quebra o Silêncio - Ao Vivo",
    artistas: "fhop music",
    capa: "/assets/Capa-musicas/quebra-o-silencio.jpg",
  },
  {
    titulo: "oasis for my soul",
    artistas: "Strings And Heart",
    capa: "/assets/Capa-musicas/oasis-for-my-soul.jpg",
  },
  {
    titulo: "My Promised Land",
    artistas: "Josiah Queen",
    capa: "/assets/Capa-musicas/my-promised-land.jpg",
  },
  {
    titulo: "God Showing Out",
    artistas: "Pastor Mike Jr.",
    capa: "/assets/Capa-musicas/god-showing-out.jpg",
  },
  {
    titulo: "Espírito de Deus",
    artistas: "Eric & Evellyn Emerick, ONE-Sounds",
    capa: "/assets/Capa-musicas/espirito-de-deus.jpg",
  },
];

// Dados de artistas populares
const artistasPopulares = [
  {
    nome: "Alessandro Vilas Boas",
    foto: "/assets/Foto-artistas/alessandro-vilas-boas.jpg",
    tipo: "Artista",
  },
  {
    nome: "Arctic Monkeys",
    foto: "/assets/Foto-artistas/arctic-monkeys.jpg",
    tipo: "Artista",
  },
  {
    nome: "Eli Soares",
    foto: "/assets/Foto-artistas/eli-soares.jpg",
    tipo: "Artista",
  },
  { nome: "Lagum", foto: "/assets/Foto-artistas/lagum.jpg", tipo: "Artista" },
  { nome: "Morada", foto: "/assets/Foto-artistas/morada.jpg", tipo: "Artista" },
  {
    nome: "José Jr",
    foto: "/assets/Foto-artistas/jose-jr.jpg",
    tipo: "Artista",
  },
  {
    nome: "Thalles Roberto",
    foto: "/assets/Foto-artistas/thalles-roberto.jpg",
    tipo: "Artista",
  },
  {
    nome: "João Manô",
    foto: "/assets/Foto-artistas/joao-mano.jpg",
    tipo: "Artista",
  },
  {
    nome: "Felipe Vilela",
    foto: "/assets/Foto-artistas/felipe-vilela.jpg",
    tipo: "Artista",
  },
  {
    nome: "Rodolfo Abrantes",
    foto: "/assets/Foto-artistas/rodolfo-abrantes.jpg",
    tipo: "Artista",
  },
];

// Função para renderizar músicas
function renderMusicas() {
  const container = document.getElementById("musicas-em-alta");

  musicasEmAlta.forEach((musica) => {
    container.innerHTML += `
            <div class="musica-card">
                <div class="musica-img">
                    <img src="${musica.capa}" alt="${musica.titulo}">
                </div>    
                <h4>${musica.titulo}</h4>    
                <p>${musica.artistas}</p>   
            </div>
        `;
  });
}

// Função para renderizar artistas
function renderArtistas() {
  const container = document.getElementById("artistas-populares");

  artistasPopulares.forEach((artista) => {
    container.innerHTML += `
            <div class="artista-card">
                <img src="${artista.foto}" alt="${artista.nome}">
                <h4>${artista.nome}</h4>
                <p>${artista.tipo}</p>
            </div>
        `;
  });
}

// Função para rolar para a esquerda
function Left() {
  const container = document.getElementById("musicas-em-alta");
  container.scrollBy({
    left: -650, // Ajuste a quantidade de rolagem conforme necessário
    behavior: "smooth",
  });
}

// Função para rolar para a direita
function Right() {
  const container = document.getElementById("musicas-em-alta");
  container.scrollBy({
    left: 650, // Ajuste a quantidade de rolagem conforme necessário
    behavior: "smooth",
  });
}

function LeftArtists() {
  const container = document.getElementById("artistas-populares");
  container.scrollBy({
    left: -400, // Ajuste a quantidade de rolagem conforme necessário
    behavior: "smooth",
  });
}

function RightArtists() {
  const container = document.getElementById("artistas-populares");
  container.scrollBy({
    left: 400, // Ajuste a quantidade de rolagem conforme necessário
    behavior: "smooth",
  });
}

window.onload = renderMusicas(); // Chama a função ao carregar a página
window.onload = renderArtistas(); // Chama a função ao carregar a página
