// ==================== CONFIGURAÇÕES E CONSTANTES ====================

const CONFIG = {
  NOTICE_ROTATION_INTERVAL: 8000, // Intervalo para rodar avisos (ms)
  MOTIVATION_ROTATION_INTERVAL: 10000, // Intervalo para rodar frases motivacionais (ms)
  CLOCK_UPDATE_INTERVAL: 1000, // Atualização do relógio a cada 1s
  SHIFT_UPDATE_INTERVAL: 60000, // Atualização de turnos a cada 1 minuto
  SCROLL_SPEED: 50, // Velocidade de scroll de textos (ms por passo)
  SCROLL_STEP: 2, // Tamanho do passo de scroll (pixels)
  INITIAL_VOLUME: 0.3, // Volume inicial do áudio (0.0 a 1.0)
  FADE_DURATION: 500, // Duração do fade in/out (ms)
}

const NOTICE_MESSAGES = [
  "🎓 Bem-vindos ao sistema de horários SENAI Vitória!",
  "📚 Consulte seus horários e ambientes de aula aqui",
  "⏰ Mantenha-se atualizado com os horários das turmas",
  "🏫 SENAI Vitória - Excelência em educação profissional",
  "💡 Inovação e tecnologia em cada aula",
  "🎯 Seu futuro profissional começa aqui",
  "🤝 Juntos construímos conhecimento",
  "🌟 Transformando vidas através da educação",
  "🔧 Formando os profissionais do futuro",
  "📖 Educação de qualidade para todos",
]

const MOTIVATIONAL_MESSAGES = [
  "O conhecimento é a chave para o sucesso profissional!",
  "Cada aula é uma oportunidade de crescimento.",
  "Sua dedicação hoje constrói seu futuro amanhã.",
  "Aprenda, pratique e conquiste seus objetivos!",
  "A excelência é resultado de esforço constante.",
  "Transforme desafios em oportunidades de aprendizado.",
  "Seu potencial é ilimitado, acredite em você!",
  "Educação profissional: seu diferencial no mercado.",
  "Juntos, construímos um futuro melhor.",
  "Cada dia é uma chance de evoluir.",
  "Persistência e dedicação levam ao sucesso.",
  "Você está no caminho certo para realizar seus sonhos!",
  "Aprenda hoje, lidere amanhã.",
  "Sua formação é seu maior investimento.",
  "O SENAI acredita no seu potencial!",
]

const MONTHLY_CAMPAIGNS = {
  1: {
    title: "Janeiro Branco",
    subtitle: "Saúde Mental",
    description: "Cuidar da mente é cuidar da vida",
    gradient: "linear-gradient(135deg, #f3f4f6, #d1d5db)",
    textColor: "#374151",
    icon: "🧠",
    quotes: [
      "Sua saúde mental importa. Cuide-se!",
      "Não há saúde sem saúde mental.",
      "Procurar ajuda é sinal de força.",
      "Você é mais forte do que imagina.",
      "Cada dia é uma nova oportunidade.",
      "Sua vida tem valor inestimável.",
      "Conversar faz bem para a alma.",
      "Você não está sozinho nessa jornada.",
      "Cuidar de si é um ato de amor.",
      "Sua mente merece cuidado e carinho.",
      "Pequenos passos levam a grandes mudanças.",
      "Você é capaz de superar qualquer desafio.",
      "Sua felicidade é uma prioridade.",
      "Aceite ajuda, isso é humano.",
      "Cada novo dia traz esperança.",
      "Você é único e especial.",
      "Sua jornada é válida e importante.",
      "Cuidar da mente é investir no futuro.",
      "Você merece paz e tranquilidade.",
      "Sua saúde mental é fundamental.",
      "Você tem o poder de se transformar.",
      "Busque o equilíbrio em sua vida.",
      "Sua vida é preciosa e única.",
      "Você é digno de amor e cuidado.",
      "Cada dia é uma chance de recomeçar.",
      "Sua força interior é imbatível.",
      "Você merece ser feliz.",
      "Cuidar de si não é egoísmo.",
      "Sua mente é seu maior tesouro.",
      "Você é capaz de grandes conquistas.",
      "Janeiro é o mês do autocuidado mental.",
    ],
  },
  5: {
    title: "Maio Amarelo",
    subtitle: "Segurança no Trânsito",
    description: "Atenção pela vida",
    gradient: "linear-gradient(135deg, #fef3c7, #fbbf24)",
    textColor: "#92400e",
    icon: "🚗",
    quotes: [
      "No trânsito, a pressa é inimiga da vida.",
      "Respeite as leis de trânsito, preserve vidas.",
      "Sua família te espera em casa.",
      "Direção defensiva salva vidas.",
      "Use sempre o cinto de segurança.",
      "Celular e direção não combinam.",
      "Velocidade mata, prudência salva.",
      "Seja um exemplo no trânsito.",
      "Respeite os pedestres e ciclistas.",
      "Álcool e direção: combinação fatal.",
      "Mantenha distância segura.",
      "Sinalize suas intenções no trânsito.",
      "Paciência no trânsito é virtude.",
      "Sua vida vale mais que alguns minutos.",
      "Trânsito seguro é responsabilidade de todos.",
      "Use capacete, proteja sua vida.",
      "Atravesse sempre na faixa de pedestres.",
      "Respeite os limites de velocidade.",
      "Educação no trânsito transforma vidas.",
      "Seja cortês, seja humano no trânsito.",
      "Manutenção do veículo é segurança.",
      "Atenção total ao dirigir.",
      "Respeite a preferência dos outros.",
      "Trânsito consciente, cidade melhor.",
      "Sua atitude pode salvar uma vida.",
      "Direção é responsabilidade, não brincadeira.",
      "Olhe duas vezes, salve uma vida.",
      "Gentileza no trânsito gera gentileza.",
      "Segurança no trânsito começa com você.",
      "Vida não tem replay, seja prudente.",
      "Maio Amarelo: mês da conscientização no trânsito.",
    ],
  },
  9: {
    title: "Setembro Amarelo",
    subtitle: "Prevenção do Suicídio",
    description: "Você não está só!",
    gradient: "linear-gradient(135deg, #fbbf24, #f59e0b, #d97706)",
    textColor: "#ffffff",
    icon: "💛",
    quotes: [
      "Você não está sozinho nessa jornada.",
      "Sua vida tem valor inestimável.",
      "Procurar ajuda é sinal de força.",
      "Cada dia é uma nova oportunidade.",
      "Você é mais forte do que imagina.",
      "Conversar salva vidas.",
      "Sua história ainda não acabou.",
      "Você faz diferença no mundo.",
      "Há sempre uma luz no fim do túnel.",
      "Você é amado e importante.",
      "Pedir ajuda é ato de coragem.",
      "Sua vida é preciosa e única.",
      "Amanhã pode ser um dia melhor.",
      "Você é capaz de superar isso.",
      "Sua presença faz diferença.",
      "Você merece ser feliz.",
      "Há pessoas que se importam com você.",
      "Sua vida vale a pena ser vivida.",
      "Você não é um fardo para ninguém.",
      "Existem soluções para seus problemas.",
      "Você é mais resiliente do que pensa.",
      "Sua dor é temporária, sua vida é valiosa.",
      "Você tem força para continuar.",
      "Busque ajuda, você merece cuidado.",
      "Sua vida é um presente para o mundo.",
      "Você pode escrever uma nova história.",
      "Há esperança mesmo na escuridão.",
      "Você é importante para muitas pessoas.",
      "Sua vida tem propósito e significado.",
      "Setembro Amarelo: todos pela vida!",
    ],
  },
}

const DEFAULT_CAMPAIGN = {
  title: "SENAI Educação",
  subtitle: "Excelência em Ensino",
  description: "Formando profissionais do futuro",
  gradient: "linear-gradient(135deg, #3b82f6, #f97316)",
  textColor: "#eff6ff",
  icon: "🎓",
  quotes: [
    "Educação transforma vidas.",
    "Conhecimento é poder.",
    "Aprenda hoje, lidere amanhã.",
    "SENAI: tradição em excelência.",
    "Inovação começa na educação.",
    "Seu futuro começa aqui.",
    "Qualificação profissional é investimento.",
    "Tecnologia e educação juntas.",
    "Formamos os profissionais do futuro.",
    "Excelência é nosso compromisso.",
  ],
}

// ==================== ESTADO DA APLICAÇÃO ====================

const AppState = {
  currentNoticeIndex: 0,
  currentMotivationIndex: 0,
  currentTime: new Date(),
  intervals: {
    clock: null,
    shift: null,
    notice: null,
    motivation: null,
    scroll: null,
  },
  scroll: {
    isScrollingDown: true,
  },
  music: {
    isPlaying: false,
  },
  voice: {
    isReading: false,
    synthesis: null,
    utterance: null,
  },
}

// ==================== UTILITÁRIOS ====================


function fadeElement(element, fadeIn = true) {
  if (!element) return Promise.resolve()
  return new Promise((resolve) => {
    element.style.opacity = fadeIn ? "0" : "1"
    element.style.transition = `opacity ${CONFIG.FADE_DURATION}ms ease`
    setTimeout(() => {
      element.style.opacity = fadeIn ? "1" : "0"
      resolve()
    }, 50)
  })
}

function getElement(id) {
  const element = document.getElementById(id)
  if (!element) {
    console.warn(`[v0] Elemento não encontrado: ${id}`)
  }
  return element
}

// ==================== FILTRAGEM POR HORÁRIO ====================

function getCurrentTimeSlot() {
  const now = new Date()
  const totalMinutes = now.getHours() * 60 + now.getMinutes()
  if (totalMinutes >= 450 && totalMinutes <= 690) return "MORNING" // 07:30-11:30
  if (totalMinutes >= 810 && totalMinutes <= 1050) return "AFTERNOON" // 13:30-17:30
  if (totalMinutes >= 1110 && totalMinutes <= 1350) return "NIGHT" // 18:30-22:30
  return "NONE"
}

// ==================== GERENCIAMENTO DE HORÁRIOS ====================

function removeCHFromText(text) {
  return text.replace(/\(CH:\s*[\d.,]+\)/gi, "").trim();
}

function cleanAmbienteText(text) {
  // Procura índice de "LAB" e "SALA"
  const labIndex = text.indexOf("LAB");
  const salaIndex = text.indexOf("SALA");

  let startIndex = -1;

  if (labIndex !== -1 && salaIndex !== -1) {
    // Se ambos existem, pega o menor índice (o que aparece primeiro)
    startIndex = Math.min(labIndex, salaIndex);
  } else if (labIndex !== -1) {
    startIndex = labIndex;
  } else if (salaIndex !== -1) {
    startIndex = salaIndex;
  }

  if (startIndex !== -1) {
    return text.slice(startIndex);
  }

  return text; // Se não encontrar nenhum, retorna texto original
}



function populateScheduleTable() {
  const tableBody = getElement("scheduleTableBody");
  if (!tableBody) return;

  fetch("/api/horarios")
    .then((response) => {
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      return response.json();
    })
    .then((data) => {
      const now = new Date();
      const todayStr = `${String(now.getDate()).padStart(2, '0')}/${String(now.getMonth() + 1).padStart(2, '0')}/${now.getFullYear()}`;
      const currentShift = getCurrentShift();

      console.log("📅 Data de hoje (todayStr):", todayStr);
      console.log("🕒 Turno atual:", currentShift.name);
      console.log("⏲️ Intervalo do turno:", currentShift.interval);

      if (!currentShift.interval) {
        tableBody.innerHTML = "<tr><td colspan='6'>Não há aulas neste período.</td></tr>";
        return;
      }

      function timeStrToMinutes(timeStr) {
        const [h, m] = timeStr.split(":").map(Number);
        return h * 60 + m;
      }

      const interval = currentShift.interval;

      const filteredData = data.filter((item) => {
        console.log("🔍 Verificando item:", item);

        if (item.Data !== todayStr) {
          console.log("⛔ Rejeitado por data diferente:", item.Data);
          return false;
        }

        const inicioTimes = item.Inicio?.trim().split(/\s+/) || [];
        const fimTimes = item.Fim?.trim().split(/\s+/) || [];

        if (inicioTimes.length === 0 || fimTimes.length === 0) {
          console.log("⛔ Rejeitado por ausência de horário início/fim:", item);
          return false;
        }

        const inicioMin = timeStrToMinutes(inicioTimes[0]);
        const fimMin = timeStrToMinutes(fimTimes[fimTimes.length - 1]);

        const isInTurn = inicioMin < interval.end && fimMin > interval.start;

        console.log(`⏱️ Início: ${inicioTimes[0]} (${inicioMin} min), Fim: ${fimTimes[fimTimes.length - 1]} (${fimMin} min)`);
        console.log("✅ Está dentro do turno?", isInTurn);

        return isInTurn;
      });

      console.log("📊 Total de itens após filtro:", filteredData.length);

      if (filteredData.length === 0) {
        tableBody.innerHTML = "<tr><td colspan='6'>Nenhum horário encontrado para o turno atual.</td></tr>";
        return;
      }

      let rowsHTML = "";
      filteredData.forEach((item) => {
        const inicioTimes = item.Inicio.trim().split(/\s+/);
        const fimTimes = item.Fim.trim().split(/\s+/);

        const inicio = inicioTimes[0] || "";
        const fim = fimTimes[fimTimes.length - 1] || "";

        rowsHTML += `
    <tr>
      <td contenteditable="true">${inicio}</td>
      <td contenteditable="true">${fim}</td>
      <td contenteditable="true">${item["Turma / Tipo Reserva"]}</td>
      <td contenteditable="true">${item["Instrutor/Ambiente Reserva"]}</td>
      <td contenteditable="true">${removeCHFromText(item["Unidade Curricular / Solicitante"])}</td>
      <td contenteditable="true">${cleanAmbienteText(item["Ambiente Educacional / Justificativa"])}</td>
    </tr>
  `;
      });


      const savedData = localStorage.getItem("editableSchedule");
      if (savedData) {
        console.log("💾 Usando dados salvos do localStorage");
        tableBody.innerHTML = savedData;
      } else {
        tableBody.innerHTML = rowsHTML;
      }

      tableBody.querySelectorAll("td[contenteditable]").forEach((td) => {
        td.addEventListener("input", () => {
          localStorage.setItem("editableSchedule", tableBody.innerHTML);
        });
      });

      startAutoScroll();
      setTimeout(() => {
        startVoiceReading();
      }, 1000);
    })
    .catch((err) => {
      console.error("[v0] Erro ao carregar horários:", err);
    });
}


// ==================== TURNOS ====================

function getCurrentShift() {
  const now = new Date();
  const totalMinutes = now.getHours() * 60 + now.getMinutes();

  // Define intervalos em minutos e dados associados
  const shifts = [
    {
      key: "MATUTINO",
      interval: { start: 450, end: 690 }, // 07:30 - 11:30
      icon: "☀️",
      description: "Bom dia! Período de aulas matutinas.",
      time: "07:30 - 11:30",
    },
    {
      key: "VESPERTINO",
      interval: { start: 810, end: 1050 }, // 13:30 - 17:30
      icon: "🌤️",
      description: "Boa tarde! Período de aulas vespertinas.",
      time: "13:30 - 17:30",
    },
    {
      key: "NOTURNO",
      interval: { start: 1110, end: 1350 }, // 18:30 - 22:30
      icon: "🌙",
      description: "Boa noite! Período de aulas noturnas.",
      time: "18:30 - 22:30",
    },
  ];

  for (const shift of shifts) {
    if (totalMinutes >= shift.interval.start && totalMinutes <= shift.interval.end) {
      return {
        name: shift.key,
        ...shift,
      };
    }
  }

  return {
    name: "INTERVALO",
    time: "-",
    icon: "⏸️",
    description: "Período sem aulas.",
    interval: null,
  };
}

function updateShiftDisplay() {
  const shift = getCurrentShift();
  const shiftNameEl = getElement("shiftName");
  const shiftTimeEl = getElement("shiftTime");
  const shiftIconEl = document.querySelector(".shift-icon");
  const shiftDescEl = getElement("shiftDescription");

  if (shiftNameEl) shiftNameEl.textContent = shift.name;
  if (shiftTimeEl) shiftTimeEl.textContent = shift.time;
  if (shiftIconEl) shiftIconEl.textContent = shift.icon;
  if (shiftDescEl) shiftDescEl.textContent = shift.description;
}



// ==================== RELÓGIO ====================

function updateClock() {
  AppState.currentTime = new Date()
  const timeString = AppState.currentTime.toLocaleTimeString("pt-BR")
  const dateString = AppState.currentTime.toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "2-digit",
    month: "2-digit",
  })
  const timeElement = getElement("currentTime")
  const dateElement = getElement("currentDate")
  if (timeElement) timeElement.textContent = timeString
  if (dateElement) dateElement.textContent = dateString
}



// ==================== SCROLL AUTOMÁTICO ====================

function startAutoScroll() {
  const container = getElement("tableContainer")
  if (!container) return
  if (AppState.intervals.scroll) clearInterval(AppState.intervals.scroll)

  let isPaused = false // impede que o scroll continue durante o delay

  AppState.intervals.scroll = setInterval(() => {
    if (isPaused) return // pausa temporária durante o delay

    const maxScroll = container.scrollHeight - container.clientHeight
    if (maxScroll <= 0) return

    if (AppState.scroll.isScrollingDown) {
      container.scrollTop += CONFIG.SCROLL_STEP

      // Quando chegar no final
      if (container.scrollTop >= maxScroll - 5) {
        AppState.scroll.isScrollingDown = false
        isPaused = true
        setTimeout(() => {
          isPaused = false
        }, 2000) // 2 segundos de pausa
      }
    } else {
      container.scrollTop -= CONFIG.SCROLL_STEP

      // Quando voltar ao topo
      if (container.scrollTop <= 5) {
        AppState.scroll.isScrollingDown = true
        isPaused = true
        setTimeout(() => {
          isPaused = false
        }, 2000) // 2 segundos de pausa
      }
    }
  }, CONFIG.SCROLL_SPEED)
}

// ==================== CONTROLE DE MÚSICA ====================

function initMusicControl() {
  const music = getElement("backgroundMusic")
  const musicToggle = getElement("musicToggle")
  const musicIcon = getElement("musicIcon")

  if (!music || !musicToggle || !musicIcon) return

  // Tenta tocar a música automaticamente ao carregar
  music
    .play()
    .then(() => {
      AppState.music.isPlaying = true
      musicIcon.setAttribute("data-lucide", "pause")
      if (typeof window.lucide !== "undefined") window.lucide.createIcons()
    })
    .catch(() => {
      // Autoplay bloqueado: escuta qualquer clique para tocar
      AppState.music.isPlaying = false
      musicIcon.setAttribute("data-lucide", "play")
      if (typeof window.lucide !== "undefined") window.lucide.createIcons()

      const playOnClick = () => {
        music
          .play()
          .then(() => {
            AppState.music.isPlaying = true
            musicIcon.setAttribute("data-lucide", "pause")
            if (typeof window.lucide !== "undefined") window.lucide.createIcons()
            document.removeEventListener("click", playOnClick)
          })
          .catch((err) => console.warn("Erro ao reproduzir música:", err))
      }
      document.addEventListener("click", playOnClick)
    })

  // Toggle de pausar/retomar
  musicToggle.addEventListener("click", () => {
    if (AppState.music.isPlaying) {
      music.pause()
      AppState.music.isPlaying = false
      musicIcon.setAttribute("data-lucide", "play")
    } else {
      music
        .play()
        .then(() => {
          AppState.music.isPlaying = true
          musicIcon.setAttribute("data-lucide", "pause")
        })
        .catch((err) => console.warn("Erro ao reproduzir música:", err))
    }
    if (typeof window.lucide !== "undefined") window.lucide.createIcons()
  })
}

// ==================== CONTROLE DE VOZ ====================

function extractScheduleData() {
  const tableBody = getElement("scheduleTableBody")
  if (!tableBody) return []

  const rows = tableBody.querySelectorAll("tr")
  const scheduleData = []

  rows.forEach((row) => {
    const cells = row.querySelectorAll("td")
    if (cells.length >= 6) {
      const turma = cells[2].textContent.trim()
      const instrutor = cells[3].textContent.trim()
      let ambiente = cells[5].textContent.trim()

      // Remove tudo antes do "LAB" (incluindo), e deixa só o que vem a partir de "LAB"
      const labIndex = ambiente.toUpperCase().indexOf("LAB")
      if (labIndex !== -1) {
        ambiente = ambiente.substring(labIndex)
      }

      if (turma && instrutor && ambiente) {
        scheduleData.push({
          turma: removeCHFromText(turma),
          instrutor: removeCHFromText(instrutor),
          ambiente: removeCHFromText(ambiente),
        })
      }
    }
  })

  return scheduleData
}




function createVoiceText() {
  const scheduleData = extractScheduleData()
  if (scheduleData.length === 0) {
    return "Não há horários disponíveis no momento."
  }

  let text = "Bem-vindo ao sistema de horários do SENAI Vitória. "
  text += "Aqui estão os horários de hoje. "

  scheduleData.forEach((item, index) => {
    text += `Horário ${index + 1}. `
    text += `Ambiente: ${item.ambiente}. `
    text += `Turma: ${item.turma}. `
    text += `Instrutor: ${item.instrutor}. `
  })

  text += "Fim dos horários."
  return text
}

function startVoiceReading() {
  if (!("speechSynthesis" in window)) {
    console.warn("[v0] Web Speech API não suportada neste navegador")
    return
  }

  const voiceToggle = getElement("voiceToggle")
  const voiceIcon = getElement("voiceIcon")

  if (!voiceToggle || !voiceIcon) return

  AppState.voice.synthesis = window.speechSynthesis

  // Cria o texto para leitura
  const textToRead = createVoiceText()

  // Cria a utterance
  AppState.voice.utterance = new SpeechSynthesisUtterance(textToRead)
  AppState.voice.utterance.lang = "pt-BR"
  AppState.voice.utterance.rate = 0.9 // Velocidade de leitura
  AppState.voice.utterance.pitch = 1 // Tom de voz
  AppState.voice.utterance.volume = 1 // Volume

  // Eventos da utterance
  AppState.voice.utterance.onend = () => {
    console.log("[v0] Leitura de voz concluída")
    AppState.voice.isReading = false
    voiceIcon.setAttribute("data-lucide", "mic")
    if (typeof window.lucide !== "undefined") window.lucide.createIcons()
  }

  AppState.voice.utterance.onerror = (event) => {
    console.error("[v0] Erro na leitura de voz:", event)
    AppState.voice.isReading = false
    voiceIcon.setAttribute("data-lucide", "mic")
    if (typeof window.lucide !== "undefined") window.lucide.createIcons()
  }

  // Inicia a leitura automaticamente
  try {
    AppState.voice.synthesis.speak(AppState.voice.utterance)
    AppState.voice.isReading = true
    voiceIcon.setAttribute("data-lucide", "mic-off")
    if (typeof window.lucide !== "undefined") window.lucide.createIcons()
  } catch (err) {
    console.error("[v0] Erro ao iniciar leitura de voz:", err)
  }
}

function initVoiceControl() {
  const voiceToggle = getElement("voiceToggle")
  const voiceIcon = getElement("voiceIcon")

  if (!voiceToggle || !voiceIcon) return

  voiceToggle.addEventListener("click", () => {
    if (!AppState.voice.synthesis) {
      startVoiceReading()
      return
    }

    if (AppState.voice.isReading) {
      // Pausa a leitura
      if (AppState.voice.synthesis.speaking) {
        AppState.voice.synthesis.cancel()
        AppState.voice.isReading = false
        voiceIcon.setAttribute("data-lucide", "mic")
      }
    } else {
      // Retoma/inicia a leitura
      startVoiceReading()
    }

    if (typeof window.lucide !== "undefined") window.lucide.createIcons()
  })
}

// ==================== TABELA EDITÁVEL PERSISTENTE ====================

function makeTablePersist() {
  const tableBody = getElement("scheduleTableBody")
  if (!tableBody) return

  // Carrega do localStorage
  const savedData = localStorage.getItem("editableSchedule")
  if (savedData) tableBody.innerHTML = savedData

  // Salva alterações
  tableBody.querySelectorAll("td[contenteditable]").forEach((td) => {
    td.addEventListener("input", () => {
      localStorage.setItem("editableSchedule", tableBody.innerHTML)
    })
  })
}

// ==================== CAMPANHAS ====================

function getCurrentCampaign() {
  const month = AppState.currentTime.getMonth() + 1
  const day = AppState.currentTime.getDate()
  const campaign = MONTHLY_CAMPAIGNS[month] || DEFAULT_CAMPAIGN
  const dailyQuote = campaign.quotes[(day - 1) % campaign.quotes.length] // só uma frase por dia
  return { ...campaign, dailyQuote }
}

function updateCampaign() {
  const campaign = getCurrentCampaign()

  // Atualiza card principal
  const titleEl = getElement("campaignTitle")
  const subtitleEl = getElement("campaignSubtitle")
  const descEl = getElement("campaignDescription")
  const iconEl = getElement("campaignIcon")
  const quoteEl = getElement("dailyQuote")

  if (titleEl) titleEl.textContent = campaign.title
  if (subtitleEl) subtitleEl.textContent = campaign.subtitle
  if (descEl) descEl.textContent = campaign.description
  if (iconEl) iconEl.textContent = campaign.icon
  if (quoteEl) quoteEl.textContent = campaign.dailyQuote

  // Atualiza Dica do Dia (sidebar)
  const tipEl = getElement("tipText")
  if (tipEl) tipEl.textContent = campaign.dailyQuote
}

// ==================== NOTICES E MESSAGES ====================

// Rotacionar avisos
function rotateNotice() {
  const noticeEl = getElement("currentNotice") // ID correto do HTML
  if (!noticeEl) return
  fadeElement(noticeEl, false).then(() => {
    AppState.currentNoticeIndex = (AppState.currentNoticeIndex + 1) % NOTICE_MESSAGES.length
    noticeEl.textContent = NOTICE_MESSAGES[AppState.currentNoticeIndex]
    fadeElement(noticeEl, true)
  })
}

// Rotacionar motivação / dica do dia
function rotateMotivation() {
  const motivationEl = getElement("tipText") // ID correto do HTML
  if (!motivationEl) return
  fadeElement(motivationEl, false).then(() => {
    AppState.currentMotivationIndex = (AppState.currentMotivationIndex + 1) % MOTIVATIONAL_MESSAGES.length
    motivationEl.textContent = MOTIVATIONAL_MESSAGES[AppState.currentMotivationIndex]
    fadeElement(motivationEl, true)
  })
}

// ==================== INICIALIZAÇÃO ====================

function init() {
  updateClock()
  AppState.intervals.clock = setInterval(updateClock, CONFIG.CLOCK_UPDATE_INTERVAL)

  updateShiftDisplay()
  AppState.intervals.shift = setInterval(updateShiftDisplay, CONFIG.SHIFT_UPDATE_INTERVAL)

  populateScheduleTable() // Preenche a tabela
  makeTablePersist() // ADICIONA listener para salvar alterações
  setInterval(populateScheduleTable, 5 * 60 * 1000) // Atualiza a cada 5 min

  rotateNotice()
  AppState.intervals.notice = setInterval(rotateNotice, CONFIG.NOTICE_ROTATION_INTERVAL)

  rotateMotivation()
  AppState.intervals.motivation = setInterval(rotateMotivation, CONFIG.MOTIVATION_ROTATION_INTERVAL)

  updateCampaign()
  setInterval(updateCampaign, 24 * 60 * 60 * 1000) // Atualiza diariamente

  initMusicControl()
  initVoiceControl()
}

document.addEventListener("DOMContentLoaded", init)
