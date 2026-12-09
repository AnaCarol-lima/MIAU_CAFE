const INGREDIENTS = {
  coffee:    { id: 'coffee',    name: 'Café',      icon: '☕' },
  milk:      { id: 'milk',      name: 'Leite',     icon: '🥛' },
  chocolate: { id: 'chocolate', name: 'Chocolate', icon: '🍫' },
  cream:     { id: 'cream',     name: 'Chantilly', icon: '🍦' }
};

const RECIPES = [
  {
    id: 'espresso',
    name: 'Café Expresso',
    emoji: '☕',
    ingredients: ['coffee'],
    reward: 15,
    unlocked: true
  },
  {
    id: 'latte',
    name: 'Café com Leite',
    emoji: '🥛',
    ingredients: ['coffee', 'milk'],
    reward: 22,
    unlocked: true
  },
  {
    id: 'hot_choco',
    name: 'Chocolate Quente',
    emoji: '🍫',
    ingredients: ['milk', 'chocolate'],
    reward: 25,
    unlocked: true
  },
  {
    id: 'cappuccino',
    name: 'Cappuccino Gatinho',
    emoji: '☕',
    ingredients: ['coffee', 'milk', 'cream'],
    reward: 32,
    unlocked: false
  }
];

const SHOP_UPGRADES = [
  {
    id: 'unlock_cappuccino',
    title: '☕ Receita: Cappuccino Gatinho',
    desc: 'Adiciona Café + Leite + Chantilly ao cardápio.',
    cost: 30,
    action: () => {
      const r = RECIPES.find(item => item.id === 'cappuccino');
      if (r) r.unlocked = true;
    }
  }
];

const gameState = {
  coins: 0,
  ordersDone: 0,
  currentOrder: null,
  selectedIngredients: [],
  unlockedIngredients: ['coffee', 'milk', 'chocolate', 'cream'],
  purchased: [],
  busyPaw: false
};

const enterBtn = document.getElementById('enter-btn');
const entranceScreen = document.getElementById('entrance-screen');
const cafeScreen = document.getElementById('cafe-screen');
const ingredientsGrid = document.getElementById('ingredients-grid');
const prepCupArea = document.getElementById('prep-cup-area');
const prepareBtn = document.getElementById('prepare-btn');
const fpCatPaw = document.getElementById('fp-cat-paw');
const pawCarryBadge = document.getElementById('paw-carry-badge');

document.addEventListener('DOMContentLoaded', () => {
  if (enterBtn) {
    enterBtn.addEventListener('click', () => {
      playTone(523.25);
      entranceScreen.classList.remove('active');
      cafeScreen.classList.add('active');
      initCafe();
    });
  }
});

function initCafe() {
  updateHud();
  renderIngredients();
  spawnNextOrder();
}

function animateCatPaw(targetXPercent, iconToCarry, callback) {
  gameState.busyPaw = true;
  pawCarryBadge.textContent = iconToCarry || '';
  fpCatPaw.style.left = `${targetXPercent}%`;
  fpCatPaw.classList.add('paw-action');

  setTimeout(() => {
    if (callback) callback();
    pawCarryBadge.textContent = '';
    fpCatPaw.classList.remove('paw-action');
    setTimeout(() => {
      fpCatPaw.style.left = '50%';
      gameState.busyPaw = false;
    }, 220);
  }, 280);
}

function renderIngredients() {
  ingredientsGrid.innerHTML = '';
  gameState.unlockedIngredients.forEach(key => {
    const ing = INGREDIENTS[key];
    const card = document.createElement('div');
    card.className = 'ing-card-item';
    card.innerHTML = `<span class="i-icn">${ing.icon}</span><span class="i-lbl">${ing.name}</span>`;
    card.addEventListener('click', () => addIngredient(key));
    ingredientsGrid.appendChild(card);
  });
}

function addIngredient(key) {
  if (gameState.busyPaw) return;
  if (gameState.selectedIngredients.length >= 3) {
    showToast('Máximo de 3 ingredientes! 🐾');
    return;
  }
  const ing = INGREDIENTS[key];
  playTone(659.25);

  animateCatPaw(50, ing.icon, () => {
    gameState.selectedIngredients.push(key);
    renderCupVisual();
  });
}

function renderCupVisual() {
  if (gameState.selectedIngredients.length === 0) {
    prepCupArea.innerHTML = `☕`;
    return;
  }
  const icons = gameState.selectedIngredients.map(k => INGREDIENTS[k].icon).join(' ');
  prepCupArea.innerHTML = `<div style="font-size:2.2rem; background:#FFF; border:3px solid #6D4534; border-radius:18px; padding:4px 12px;">${icons}</div>`;
}

prepareBtn.addEventListener('click', () => {
  if (gameState.busyPaw) return;
  if (gameState.selectedIngredients.length === 0) {
    showToast('Escolha os ingredientes primeiro! 🐾');
    return;
  }

  const target = gameState.currentOrder;
  const currentSorted = [...gameState.selectedIngredients].sort();
  const targetSorted = [...target.ingredients].sort();

  const isCorrect = currentSorted.length === targetSorted.length &&
                    currentSorted.every((v, i) => v === targetSorted[i]);

  if (!isCorrect) {
    showToast(`Ops! Esse pedido precisa de: ${target.ingredients.map(k => INGREDIENTS[k].icon).join(' + ')}`);
    gameState.selectedIngredients = [];
    renderCupVisual();
    return;
  }

  gameState.busyPaw = true;
  pawCarryBadge.textContent = target.emoji;
  fpCatPaw.style.left = '52%';
  fpCatPaw.classList.add('paw-action');

  setTimeout(() => {
    fpCatPaw.style.left = '85%';
    playSuccessFanfare();

    setTimeout(() => {
      pawCarryBadge.textContent = '';
      fpCatPaw.classList.remove('paw-action');
      fpCatPaw.style.left = '50%';

      gameState.coins += target.reward;
      gameState.ordersDone++;
      updateHud();
      showToast(`Pedido entregue! +${target.reward} moedas 🪙💕`);

      gameState.selectedIngredients = [];
      renderCupVisual();
      gameState.busyPaw = false;
      spawnNextOrder();
    }, 450);
  }, 250);
});

function spawnNextOrder() {
  const available = RECIPES.filter(r => r.unlocked);
  const chosen = available[Math.floor(Math.random() * available.length)];
  gameState.currentOrder = chosen;

  document.getElementById('target-drink-emoji').textContent = chosen.emoji;
  document.getElementById('target-drink-name').textContent = chosen.name;
}

document.getElementById('recipes-btn').addEventListener('click', () => {
  const grid = document.getElementById('recipes-catalog-grid');
  grid.innerHTML = '';
  RECIPES.forEach(r => {
    const card = document.createElement('div');
    card.className = 'catalog-item-card';
    card.innerHTML = `<div class="d-emoji">${r.unlocked ? r.emoji : '🔒'}</div><h4>${r.unlocked ? r.name : 'Bloqueado'}</h4>`;
    grid.appendChild(card);
  });
  document.getElementById('recipes-modal').classList.remove('hidden');
});

document.getElementById('shop-btn').addEventListener('click', () => {
  renderShopModal();
  document.getElementById('shop-modal').classList.remove('hidden');
});

document.querySelectorAll('.modal-close').forEach(btn => {
  btn.addEventListener('click', () => {
    document.getElementById(btn.dataset.modal).classList.add('hidden');
  });
});

function renderShopModal() {
  const list = document.getElementById('shop-items-list');
  list.innerHTML = '';
  SHOP_UPGRADES.forEach(up => {
    const bought = gameState.purchased.includes(up.id);
    const affordable = gameState.coins >= up.cost;
    const row = document.createElement('div');
    row.className = 'shop-upgrade-row';
    row.innerHTML = `<div><h4>${up.title}</h4><p style="font-size:0.8rem; color:#9C6B53;">${up.desc}</p></div><button class="btn-buy-upgrade" ${bought || !affordable ? 'disabled' : ''}>${bought ? 'Adquirido ✅' : `🪙 ${up.cost}`}</button>`;
    const btn = row.querySelector('button');
    if (!bought) {
      btn.addEventListener('click', () => {
        if (gameState.coins < up.cost) return;
        gameState.coins -= up.cost;
        gameState.purchased.push(up.id);
        up.action();
        playSuccessFanfare();
        updateHud();
        renderShopModal();
        showToast(`Desbloqueado: ${up.title}! 🎉`);
      });
    }
    list.appendChild(row);
  });
}

function updateHud() {
  document.getElementById('coins-display').textContent = gameState.coins;
  const p1 = Math.floor(gameState.ordersDone / 5) + 1;
  const p2 = (gameState.ordersDone % 5) + 1;
  document.getElementById('phase-display').textContent = `${p1}-${p2}`;
}

function showToast(msg) {
  const stack = document.getElementById('toast-stack');
  const el = document.createElement('div');
  el.className = 'toast-bubble';
  el.textContent = msg;
  stack.appendChild(el);
  setTimeout(() => el.remove(), 2500);
}

let audioCtx = null;
function getCtx() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  return audioCtx;
}

function playTone(freq) {
  try {
    const ctx = getCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.07, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.25);
  } catch (e) {}
}

function playSuccessFanfare() {
  playTone(523.25);
  setTimeout(() => playTone(659.25), 100);
  setTimeout(() => playTone(783.99), 200);
}