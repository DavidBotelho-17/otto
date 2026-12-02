// ---------- Links do Cal.com por duração ----------
const CAL_LINKS = {
  normal: "https://cal.com/otto-zin/cortenormal",
  corteBarba: "https://cal.com/otto-zin/corte-e-barba",
  luzesNevou: "https://cal.com/otto-zin/corte-e-luzes-nevou"
};

// ---------- Dados dos serviços ----------
const services = [
  { name: "Corte Navalhado", price: "R$ 30,00", calUrl: CAL_LINKS.normal },
  { name: "Barba", price: "R$ 30,00", calUrl: CAL_LINKS.normal },
  { name: "Sobrancelha", price: "R$ 10,00", calUrl: CAL_LINKS.normal },
  { name: "Luzes", price: "R$ 100,00", calUrl: CAL_LINKS.luzesNevou },
  { name: "Platinado/Nevou", price: "R$ 130,00", calUrl: CAL_LINKS.luzesNevou },
  { name: "Pigmentação", price: "R$ 30,00", calUrl: CAL_LINKS.normal },
  { name: "Cabelo + Barba + Sobrancelha", price: "R$ 60,00", calUrl: CAL_LINKS.corteBarba },
  { name: "Cabelo + Sobrancelha + Bigode", price: "R$ 40,00", calUrl: CAL_LINKS.normal }
];

const grid = document.getElementById('services-grid');
const selectServico = document.getElementById('servico');
const labelAgenda = document.getElementById('servico-label-agenda');

const calLockedNotice = document.getElementById('cal-locked-notice');
const calUnlockedWrapper = document.getElementById('cal-unlocked-wrapper');
const calEmbed = document.getElementById('cal-embed');
const calFallbackLink = document.getElementById('cal-fallback-link');

function selecionarServico(serviceObj, shouldScroll) {
  const fullLabel = `${serviceObj.name} — ${serviceObj.price}`;

  // Destaca o card selecionado
  document.querySelectorAll('.ticket-card').forEach(function (card) {
    if (card.dataset.name === serviceObj.name) {
      card.classList.add('selected');
    } else {
      card.classList.remove('selected');
    }
  });

  // Atualiza rótulo e select do WhatsApp
  labelAgenda.textContent = fullLabel;
  selectServico.value = fullLabel;

  // Desbloqueia a agenda e carrega o link correspondente
  calLockedNotice.classList.add('hidden');
  calUnlockedWrapper.classList.remove('hidden');

  if (calEmbed.getAttribute('src') !== serviceObj.calUrl) {
    calEmbed.setAttribute('src', serviceObj.calUrl);
  }
  calFallbackLink.href = serviceObj.calUrl;

  if (shouldScroll) {
    document.getElementById('agendar').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

// Renderiza os cards de serviço
services.forEach(function (s) {
  const card = document.createElement('button');
  card.type = 'button';
  card.className = 'ticket-card rounded-2xl p-6 text-left';
  card.dataset.name = s.name;
  card.innerHTML = `
    <div class="flex items-start justify-between gap-4 mb-4">
      <h3 class="font-display text-2xl leading-tight">${s.name}</h3>
      <span class="price-badge shrink-0 text-sm font-bold rounded-full px-3 py-1 whitespace-nowrap">${s.price}</span>
    </div>
    <p class="text-muted text-sm">Toque para selecionar este serviço.</p>
  `;

  card.addEventListener('click', function () {
    selecionarServico(s, true);
  });

  grid.appendChild(card);
});

// Sincroniza também se o cliente alterar o serviço diretamente no formulário do WhatsApp
selectServico.addEventListener('change', function () {
  const escolhido = services.find(function (s) {
    return `${s.name} — ${s.price}` === selectServico.value;
  });

  if (escolhido) {
    selecionarServico(escolhido, false);
  }
});

// ---------- Redirecionamento WhatsApp ----------
const WHATSAPP_NUMBER = '5551981281840';

const form = document.getElementById('whatsapp-form');
form.addEventListener('submit', function (e) {
  e.preventDefault();

  const nome = document.getElementById('nome').value.trim();
  const servico = document.getElementById('servico').value;

  if (!nome || !servico) return;

  const mensagem = `Olá Otto! Acabei de fazer um agendamento pelo site da Barbearia Zin. Meu nome é ${nome} e escolhi o serviço ${servico}. Pode me confirmar o horário?`;

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensagem)}`;
  window.open(url, '_blank');
});