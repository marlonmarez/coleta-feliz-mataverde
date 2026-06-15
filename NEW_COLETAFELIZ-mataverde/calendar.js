document.addEventListener("DOMContentLoaded", () => {
  const calendar = document.getElementById("calendar");
  const diasDoMes = 30; // Junho tem 30 dias

  // Cabeçalho com as siglas dos dias da semana
  const diasDaSemana = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
  diasDaSemana.forEach(sigla => {
    const headerDiv = document.createElement("div");
    headerDiv.classList.add("day");
    headerDiv.style.backgroundColor = "#28a745"; // Destaque verdinho
    headerDiv.style.color = "white";
    headerDiv.textContent = sigla;
    calendar.appendChild(headerDiv);
  });

  // caixinha vazia para dia 31
  const caixinhaVazia = document.createElement("div");
  caixinhaVazia.classList.add("day");
  caixinhaVazia.style.visibility = "hidden"; // Deixa invisível
  calendar.appendChild(caixinhaVazia);

  // (Feriados e finais de semana)
  const diasSemColeta = [4, 6, 7, 13, 14, 20, 21, 27, 28];

  // Renderizar os dias do mês de 1 a 30
  for (let dia = 1; dia <= diasDoMes; dia++) {
    const div = document.createElement("div");
    div.classList.add("day");
    div.textContent = dia;

    // Se não for final de semana e feriado adiciona icone do caminhaozito
    if (!diasSemColeta.includes(dia)) {
      const icone = document.createElement("span");
      icone.classList.add("truck");
      icone.textContent = "🚛";
      div.appendChild(icone);
    }

    calendar.appendChild(div);
  }
});