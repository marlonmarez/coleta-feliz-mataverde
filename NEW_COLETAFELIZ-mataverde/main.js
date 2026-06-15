// Url do script do sheets
const scriptURL = 'https://script.google.com/macros/s/AKfycbwxphJbWNHEw_k8_6ML_z4VsniG-rcoXZQS21iUuZTP8t0WHkzdC_gYMUB8TOGT6yJC/exec';

const inputBuscar = document.getElementById('buscarRua');
const inputCadastrar = document.getElementById('rua');
const datalist = document.getElementById('ruasMataVerde');
const resultado = document.getElementById('resultadoBusca');

//chave api LocationIQ
const tokenLocationIQ = "pk.6da663a2f28273d052fa2ea35e275e4e";

// Busca as ruas em tempo real na API do LocationIQ (Sem bloqueio na nuvem)
function buscarRuasNaAPI(textoDigitado) {
  const query = textoDigitado.trim();
  
  if (query.length < 2) {
    datalist.innerHTML = ""; 
    return;
  }

  // URL oficial do LocationIQ para Mata Verde - MG
  const urlMapa = `https://us1.locationiq.com/v1/search?key=${tokenLocationIQ}&q=${encodeURIComponent(query)}+Mata+Verde+Minas+Gerais&format=json&addressdetails=1&limit=10`;

  fetch(urlMapa)
    .then(response => {
      if (!response.ok) throw new Error("Erro na requisição");
      return response.json();
    })
    .then(data => {
      datalist.innerHTML = ""; 
      
      data.forEach(item => {
        // Pega o nome da rua retornado pela API
        const nomeVia = item.address.road || item.display_name.split(',')[0];
        if (nomeVia) {
          const option = document.createElement('option');
          option.value = nomeVia;
          datalist.appendChild(option);
        }
      });
    })
    .catch(err => console.log("Aguardando digitação válida..."));
}

// Ouvintes para carregar o mapa enquanto o usuario digita
inputBuscar.addEventListener('input', () => {
  buscarRuasNaAPI(inputBuscar.value);
});

inputCadastrar.addEventListener('input', () => {
  buscarRuasNaAPI(inputCadastrar.value);
});

// Botao de pesuisa
document.getElementById('btnBuscar').addEventListener('click', () => {
  const ruaSelecionada = inputBuscar.value.trim();

  if (ruaSelecionada === "") {
    resultado.style.color = "orange";
    resultado.textContent = "⚠️ Por favor, digite ou selecione uma rua.";
    return;
  }

  const nomeMinusculo = ruaSelecionada.toLowerCase();
  
  if (nomeMinusculo.includes('av') || nomeMinusculo.includes('avenida') || nomeMinusculo.includes('centro')) {
    resultado.style.color = "green";
    resultado.textContent = `✅ ${ruaSelecionada}: Setor Centro/Avenidas -> 📅 Coleta às Segundas, Quartas e Sextas. Recomendamos disponibilizar os resíduos até as 12:00h (Meio-dia).`;
  } else {
    resultado.style.color = "green";
    resultado.textContent = `✅ ${ruaSelecionada}: Setor Bairros -> 📅 Coleta às Terças e Quintas. Recomendamos disponibilizar os resíduos no período da manhã (Até as 08:30h).`;
  }
});

// Envio do formulario de cadastro para o Sheets
const form = document.getElementById('alertForm');
const msg = document.getElementById('msg');

form.addEventListener('submit', e => {
  e.preventDefault();
  
  const ruaDigitada = inputCadastrar.value.trim();

  if (ruaDigitada === "") {
    msg.style.color = 'orange';
    msg.textContent = '⚠️ Por favor, digite uma rua.';
    return;
  }

  const button = form.querySelector('button');
  button.disabled = true;
  button.textContent = 'Enviando...';

  const formData = new FormData(form);

  fetch(scriptURL, { method: 'POST', body: formData })
    .then(response => {
      msg.style.color = 'green';
      msg.textContent = '✅ VOCÊ FOI CADASTRADO COM SUCESSO';
      form.reset();
      button.disabled = false;
      button.textContent = 'Cadastrar Alerta';
    })
    .catch(error => {
      msg.style.color = 'red';
      msg.textContent = '❌ Erro ao enviar, tente novamente.';
      button.disabled = false;
      button.textContent = 'Cadastrar Alerta';
    });
});