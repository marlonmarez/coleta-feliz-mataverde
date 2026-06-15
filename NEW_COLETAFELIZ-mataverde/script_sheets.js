// Salva os cadastros do site tirando e-mails duplicados
function doPost(e) {
  var planilha = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var dados = planilha.getDataRange().getValues();
  
  var nome = e.parameter.nome;
  var email = e.parameter.email.toLowerCase().trim();
  var rua = e.parameter.rua;
  
  var linhaExistente = -1;
  
  // For para checar se o email ja ta na planilha (Coluna B)
  for (var i = 1; i < dados.length; i++) {
    if (dados[i][1].toLowerCase().trim() === email) {
      linhaExistente = i + 1;
      break;
    }
  }
  
  // Se ja existe, atualiza os dados por cima para nao duplicar
  if (linhaExistente !== -1) {
    planilha.getRange(linhaExistente, 1).setValue(nome);
    planilha.getRange(linhaExistente, 3).setValue(rua);
    planilha.getRange(linhaExistente, 4).setValue(new Date());
  } else {
    // Se for novo, adiciona uma linha nova
    planilha.appendRow([nome, email, rua, new Date()]);
  }
  
  // Email de confirmacao de cadastro
  var assunto = "?? Alerta Confirmado - Coleta Feliz";
  var mensagem = "Olá, " + nome + "!\n\n" +
                 "Seu cadastro no sistema Coleta Feliz foi realizado com sucesso.\n\n" +
                 "A partir de agora, você receberá os alertas preventivos diretamente neste e-mail no dia em que o caminhão de coleta estiver programado para passar na sua rua (" + rua + ").\n\n" +
                 "Atenciosamente,\nEquipe de Gestão Ambiental - Mata Verde MG.";
                 
  MailApp.sendEmail(email, assunto, mensagem);
  
  return ContentService.createTextOutput(JSON.stringify({"result":"success"}))
                       .setMimeType(ContentService.MimeType.JSON);
}

// Funcao do gatilho diario para enviar os alertas de coleta
function dispararAlertasDiarios() {
  var planilha = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var dados = planilha.getDataRange().getValues();
  
  var hoje = new Date();
  var diaSemana = hoje.getDay(); 
  
  // Ignora sabado e domingo
  if (diaSemana === 0 || diaSemana === 6) {
    return;
  }

  // Loop passando por todos os moradores cadastrados
  for (var i = 1; i < dados.length; i++) {
    var nome = dados[i][0];
    var email = dados[i][1];
    var rua = dados[i][2];
    
    var nomeMinusculo = rua.toLowerCase();
    var ehDiaDeColeta = false;

    // Regras dos dias de coleta por setor
    if (nomeMinusculo.includes('av') || nomeMinusculo.includes('avenida') || nomeMinusculo.includes('centro')) {
      if (diaSemana === 1 || diaSemana === 3 || diaSemana === 5) {
        ehDiaDeColeta = true;
      }
    } else {
      if (diaSemana === 2 || diaSemana === 4) {
        ehDiaDeColeta = true;
      }
    }

    // Se hoje for dia de coleta na rua, manda o e-mail preventivo
    if (ehDiaDeColeta) {
      var assunto = "🚛 ATENÇÃO: Caminhão da Coleta passa HOJE na sua rua!";
      var mensagem = "Olá, " + nome + "!\n\n" +
                     "Este é um alerta preventivo do sistema Coleta Feliz.\n\n" +
                     "Lembramos que o caminhão de coleta passará HOJE na sua rua (" + rua + ").\n" +
                     "Por favor, colabore com a limpeza de Mata Verde e disponibilize seus resíduos nos locais e horários recomendados.\n\n" +
                     "Atenciosamente,\nEquipe de Gestão Ambiental - Mata Verde MG.";
      
      MailApp.sendEmail(email, assunto, mensagem);
    }
  }
}