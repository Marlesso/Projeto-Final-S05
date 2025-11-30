const tVagas = document.getElementById("tela_vagas");
const tPrincipal = document.getElementById("tela_principal");

function openMenu() {
    document.getElementById("menu_aba").style.display = "block"; 
}

function closeMenu() {
    document.getElementById("menu_aba").style.display = "none";    
}

function temaLim() {
    document.documentElement.style.setProperty('--cor-click', '#38184C');
    document.documentElement.style.setProperty('--cor-sombra', '#9b0a59');
    document.documentElement.style.setProperty('--cor-text', 'black');
    document.documentElement.style.setProperty('--cor-back1', '#CEF09D');
    document.documentElement.style.setProperty('--cor-back2', '#4f6a93');
    document.documentElement.style.setProperty('--md-sys-color-primary', '#38184C');
}

function temaInatel() {
    document.documentElement.style.setProperty('--cor-click', '#126ae2');
    document.documentElement.style.setProperty('--cor-sombra', '#0a599b');
    document.documentElement.style.setProperty('--cor-text', 'black');
    document.documentElement.style.setProperty('--cor-back1', '#edf2f4');
    document.documentElement.style.setProperty('--cor-back2', '#6a937a');
    document.documentElement.style.setProperty('--md-sys-color-primary', '#126ae2');
  
}

function temaDark() {
    const cores = {
        '--cor-click': '#CEF09D',
        '--cor-sombra': '#9b0a59',
        '--cor-text': 'black',
        '--cor-back1': '#38184C',
        '--cor-back2': '#4f6a93',
        '--md-sys-color-primary': '#CEF09D'
    };

    for (const [variavel, valor] of Object.entries(cores)) {
        document.documentElement.style.setProperty(variavel, valor);
    }
}

const vagas = [
    {
        id: 0,
        title: "Título de uma vaga",
        validade: "prazo de inscrição",
        location: "Aqui entra a localidade da vaga",
        description: "Descrição breve dos principais pontos da vaga.",
        responsabilidades: ["Aqui entram as Responsabilidades e atribuições", "Aqui entram as Responsabilidades e atribuições", "Aqui entram as Responsabilidades e atribuições"],
        requisitos: ["Aqui entram os Requisitos e qualificações", "Aqui entram os Requisitos e qualificações", "Aqui entram os Requisitos e qualificações"],
        etapas: ["Aqui entram as etapas a serem realizadas", "Aqui entram as etapas a serem realizadas", "Aqui entram as etapas a serem realizadas"],
        image: ""
    },
    {
        id: 1,
        title: "Estágio de Software",
        validade: "27 Abril 2026",
        location: "Santa Rita do Sapucaí, MG",
        description: "Vaga de estágio voltada para engenharia de sofware",
        responsabilidades: ["Participar de todo o ciclo do desenvolvimento", "Participar das reuniões", "Cumprir pelo menos 16hrs por semana"],
        requisitos: ["HTML", "CSS", "Javascript"],
        etapas: ["Planejamento", "Design", "Protótipo"],
        image: ""
    },
    {
        id: 2,
        title: "Estágio de Biomed",
        validade: "12 janeiro 2026",
        location: "Campinas, SP",
        description: "Vaga de estágio voltada para engenharia de biomed",
        responsabilidades: ["Participar de todo o ciclo do desenvolvimento", "Participar das reuniões", "Cumprir pelo menos 16hrs por semana"],
        requisitos: ["Entender de primeiros socorros"],
        etapas: ["Vizualização", "Aprendizado", "Prática"],
        image: ""
    }
];

const DetalhesVaga = document.getElementById(`detalhes_vaga${vagas.id}`);
const btnDetalhes = document.getElementById(`btn_vaga${vagas.id}`);
const btnCandidatar = document.getElementById(`btn_vaga${vagas.id}_candidatar`);

function cardVagas() {
    vagas.forEach(vaga => {
        const card = document.createElement('div');
        card.classList.add('vagas');
        card.innerHTML = `
            <div class="titulo_vagas">${vaga.title}</div>
            <p class="p_vagas">${vaga.description}</p>
            <b class="b_vagas">Inscrições abertas até: ${vaga.validade}</b>
            <button id="btn_vaga${vaga.id}" class="btn_vagas">Detalhes</button>
            <div id="detalhes_vaga${vaga.id}" class="detalhes_vaga">
                <b>Localidade:</b>
                <p>${vaga.location}</p>
                <ul><b>Responsabilidades e atribuições:</b>
                    <li>${vaga.responsabilidades[0]}</li>
                    <li>${vaga.responsabilidades[1]}</li>
                    <li>${vaga.responsabilidades[2]}</li>
                </ul>
                <ul><b>Requisitos e qualificações:</b>
                    <li>${vaga.requisitos[0]}</li>
                    <li>${vaga.requisitos[1]}</li>
                    <li>${vaga.requisitos[2]}</li>
                </ul>
                <ul><b>Etapas do processo:</b>
                    <li>${vaga.etapas[0]}</li>
                    <li>${vaga.etapas[1]}</li>
                    <li>${vaga.etapas[2]}</li>
                </ul>
                <img src="${vaga.image}" alt="${vaga.title}">
                <button id="btn_vaga${vaga.id}_candidatar" class="btn_vagas_candidatar">Candidatar-se</button>
            </div>
        </div>
        `;
        document.getElementById("tela_vagas").appendChild(card);

        
        const detalhes = card.querySelector(`#detalhes_vaga${vaga.id}`);
        const btn = card.querySelector(`#btn_vaga${vaga.id}`);
        const btn_candidatar = card.querySelector(`#btn_vaga${vaga.id}_candidatar`);

        btn.addEventListener("click", () => {
            const aberto = detalhes.style.display === "block";

            if (!aberto) {
                detalhes.style.display = "block";
                btn.style.backgroundColor = "red";
                btn.textContent = "X";
                btn.style.top = "12%";
                btn.style.border = "3px solid red";
            } else {
                detalhes.style.display = "none";
                btn.style.backgroundColor = "var(--cor-click)";
                btn.textContent = "Detalhes";
                btn.style.top = "50%";
                btn.style.border = "3px solid var(--cor-click)";
            }
        });

        btn_candidatar.addEventListener("click", () => {
            alert(`Você se candidatou para a vaga ${vaga.title}.`);
        });
    });
}

function telaInicial(){
    if (tPrincipal.style.display == "block"){
        alert("Você já se encontra na Tela Inicial");
    } else {
        tVagas.style.display = "none";
        tPrincipal.style.display = "block";
    }
}

function vagasEstagio() {
    if (tVagas.style.display == "block"){
        alert("Você já se encontra em Vagas de Estágio");
    } else {
        tPrincipal.style.display = "none";
        tVagas.style.display = "block";
    }
}

cardVagas();

const eventos = [
    {
        id: 1,
        title: 'Semana do Software 2025',
        date: '12/05',
        time: '10:00',
        location: 'Salão de Eventos',
        type: 'tech',
        description: 'Uma semana inteira dedicada à tecnologia e inovação, com palestras, workshops e hackathons.',
        image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=800&h=400'
    },
    {
        id: 2,
        title: 'Workshop de IoT',
        date: '12/01',
        time: '08:00',
        location: 'Laboratório CS&I',
        type: 'tech',
        description: 'Workshop prático sobre Internet das Coisas e suas aplicações na indústria 4.0.',
        image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800&h=400'
    },
    {
        id: 3,
        title: 'Festa dos Alunos 2025',
        date: '18/05',
        time: '19:00',
        location: 'Área Esportiva',
        type: 'cultural',
        description: 'Venha comemorar a melhor Festa dos Alunos de todos os tempos!',
        image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=800&h=400'
    },
    {
        id: 4,
        title: 'Feira de Oportunidades',
        date: '04/05',
        time: '10:00',
        location: 'Salão de Eventos',
        type: 'academic',
        description: 'Venha conhecer empresas e projetos com destaque na área da engenharia.',
        image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800&h=400'
    }
];

const carousel = document.querySelector('.carousel');

// Função para criar os cards
function createCards() {
    eventos.forEach(event => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.innerHTML = `
            <img src="${event.image}" alt="${event.title}">
            <div class="info">
                <h3>${event.title}</h3>
                <p>${event.description}</p>
                <p><span class="material-symbols-outlined icon">event</span> ${event.date} às ${event.time} <span class="material-symbols-outlined icon">pin_drop</span> ${event.location}</p>
            </div>
        `;
        carousel.appendChild(card);
    });
}

// Controle do carrossel
let index = 0;
function nextCard() {
    index = (index + 1) % eventos.length;
    updateCarousel();
}

function prevCard() {
    index = (index - 1 + eventos.length) % eventos.length;
    updateCarousel();
}

function updateCarousel() {
    carousel.style.transform = `translateX(-${index * 100}%)`;
}

// Adicionando interatividade
document.getElementById('nextBtn').addEventListener('click', nextCard);
document.getElementById('prevBtn').addEventListener('click', prevCard);

// Auto avanço a cada 5 segundos
setInterval(nextCard, 5000);

// Arrastar no celular
let startX;
carousel.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
});
carousel.addEventListener('touchend', (e) => {
    let endX = e.changedTouches[0].clientX;
    if (startX - endX > 50) nextCard();
    if (endX - startX > 50) prevCard();
});

// Inicializando
createCards();


// Componente Aulas ----------------------------------------------------------------------------------

class AulasComponent extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' }); // Cria o Shadow DOM
    this.aulas = [
      {
        id: 1,
        disciplina: 'S05 - Interface Homem-máquina',
        data: 'ter',
        horario: '10:00',
        local: 'P1-S17',
        prova_alert: false,
        prova: '12/05',
        frequencia: '10/25',
        nota: '10'
      },
      {
        id: 2,
        disciplina: 'E01 - Circuitos Elétricos em Corrente Contínua',
        data: 'ter',
        horario: '10:00',
        local: 'P1-S17',
        prova_alert: true,
        prova: '12/05',
        frequencia: '10/25',
        nota: '5'
      },
      {
        id: 3,
        disciplina: 'M02 - Álgebra e Geometria Analítica',
        data: 'ter',
        horario: '10:00',
        local: 'P1-S17',
        prova_alert: true,
        prova: '12/05',
        frequencia: '10/25',
        nota: '7'
      }
    ];
    this.hoje = "ter"; // Dia atual
  }

  connectedCallback() {
    this.render(); // Renderiza o componente
  }

  // Método para renderizar o conteúdo do componente
  render() {
    const aulasDia = this.aulas.filter(a => a.data === this.hoje); // Filtra as aulas para o dia de hoje
    this.shadowRoot.innerHTML = `
      <style>
      .comp-aula {
        position: relative;
        background-color: white;
        top: 0px;
        left: 0px;
        rigth: 0px;
        padding: 15px;
        margin: 20px;
        border-radius: 10px;
        box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.1);
      }

      .titulo_aula {
        font-family: "Arimo", sans-serif;
        font-optical-sizing: auto;
        font-weight: bold;
        font-style: normal;
        font-size: 15px;
        color: var(--cor-text);
        padding-left: 5px;
        padding-right: 5px;

        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      
      p {
        font-family: "Arimo", sans-serif;
        font-optical-sizing: auto;
        font-weight: weight;
        font-style: normal;
        font-size: 11px;
        color: var(--cor-text);
        line-height: 1.5;
        orphans: 3;
        padding-left: 5px;
        padding-right: 5px
      }

      .lables {
        display: flex;
        /*justify-content: space-between;*/
      }

      .lable-prova {
        background-color: var(--prova);
        padding: 7px;
        padding-right: 15px;
        padding-left: 15px;
        margin-bottom: 10px;
        border-radius: 500px;
        text-align: center
      }

      .lable-frequencia {
        background-color: var(--frequencia);
        padding: 7px;
        padding-right: 15px;
        padding-left: 15px;
        margin-right: 10px;
        border-radius: 500px;
      }

      .lable-nota {
        background-color: var(--prova);
        padding: 7px;
        padding-right: 15px;
        padding-left: 15px;
        margin-right: 10px;
        border-radius: 500px;
      }
      
      .lable-nota-vermelho {
        background-color: red;
        padding: 7px;
        padding-right: 15px;
        padding-left: 15px;
        margin-right: 10px;
        border-radius: 500px;
      }
      
      .lable-nota-laranja {
        background-color: orange;
        padding: 7px;
        padding-right: 15px;
        padding-left: 15px;
        margin-right: 10px;
        border-radius: 500px;
      }

      .lable-nota-verde {
        background-color: green;
        padding: 7px;
        padding-right: 15px;
        padding-left: 15px;
        margin-right: 10px;
        border-radius: 500px;
      }

      .p_lable {
        font-family: "Arimo", sans-serif;
        font-optical-sizing: auto;
        font-weight: weight;
        font-style: normal;
        font-size: 11px;
        color: white;

        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      </style>
      <div>
        ${aulasDia.map(a => {
          let provaDisplay = a.prova_alert ? '' : 'display: none;';
          
          let lableNota
          
          if (a.nota <= 5){
            lableNota = 'lable-nota-vermelho';
          } else if (a.nota >= 7 && a.nota < 9){
            lableNota = 'lable-nota-laranja';
          } else if (a.nota >= 9 && a.nota <= 10){
            lableNota = 'lable-nota-verde';
          } else {
            lableNota = 'lable-nota';
          }
          
          return `
            <div class="comp-aula">
              <div class="lable-prova p_lable" style="${provaDisplay}">PROVA: <b>${a.prova}</b></div>
              <div class="titulo_aula">${a.disciplina}</div>
              <p class="p">Local e Horário: <b>${a.local} - ${a.horario}</b></p>
              <div class="lables">
                <div class="lable-frequencia p_lable">FALTAS: <b>${a.frequencia}</b></div>
                <div class="${lableNota} p_lable">CR: <b>${a.nota}</b></div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }
}

// Registrando o componente
customElements.define('aulas-component', AulasComponent);

