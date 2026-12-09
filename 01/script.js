// ================= ILUSTRAÇÕES DE SUCOS E BEBIDAS EXATAS ÀS IMAGENS =================
const DRINK_SVGS = {
  espresso: `
    <svg viewBox="0 0 100 100">
      <ellipse cx="50" cy="82" rx="34" ry="8" fill="#E7B688" stroke="#6D4534" stroke-width="3.5"/>
      <path d="M22 38 H78 V62 C78 78, 22 78, 22 62 Z" fill="#FFF3E6" stroke="#6D4534" stroke-width="3.5"/>
      <path d="M78 44 C90 44, 90 62, 78 62" fill="none" stroke="#6D4534" stroke-width="4"/>
      <ellipse cx="50" cy="39" rx="25" ry="6" fill="#8D5B4C"/>
      <circle cx="42" cy="56" r="2.5" fill="#6D4534"/>
      <circle cx="58" cy="56" r="2.5" fill="#6D4534"/>
      <path d="M46 58 Q50 62 54 58" fill="none" stroke="#6D4534" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`,

  cappuccino: `
    <svg viewBox="0 0 100 100">
      <ellipse cx="50" cy="84" rx="36" ry="8" fill="#FFF3E6" stroke="#6D4534" stroke-width="3.5"/>
      <path d="M22 44 H78 V64 C78 80, 22 80, 22 64 Z" fill="#FFF3E6" stroke="#6D4534" stroke-width="3.5"/>
      <path d="M78 48 C90 48, 90 66, 78 66" fill="none" stroke="#6D4534" stroke-width="4"/>
      <path d="M24 44 C22 28, 34 22, 38 16 L45 26 H55 L62 16 C66 22, 78 28, 76 44 Z" fill="#FFFFFF" stroke="#6D4534" stroke-width="3.5"/>
      <circle cx="43" cy="34" r="2" fill="#6D4534"/>
      <circle cx="57" cy="34" r="2" fill="#6D4534"/>
      <path d="M47 36 Q50 39 53 36" fill="none" stroke="#6D4534" stroke-width="2"/>
    </svg>`,

  strawberry_juice: `
    <svg viewBox="0 0 100 100">
      <path d="M28 32 H72 L66 84 H34 Z" fill="#FF8FA3" stroke="#6D4534" stroke-width="3.5"/>
      <path d="M30 32 C30 18, 70 18, 70 32 Z" fill="#FFF8F0" stroke="#6D4534" stroke-width="3.5"/>
      <circle cx="50" cy="18" r="6" fill="#E63946" stroke="#6D4534" stroke-width="2.5"/>
      <line x1="62" y1="22" x2="74" y2="8" stroke="#F27898" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="43" cy="56" r="2.5" fill="#6D4534"/>
      <circle cx="57" cy="56" r="2.5" fill="#6D4534"/>
      <path d="M47 59 Q50 63 53 59" fill="none" stroke="#6D4534" stroke-width="2.5"/>
    </svg>`,

  orange_juice: `
    <svg viewBox="0 0 100 100">
      <path d="M28 32 H72 L66 84 H34 Z" fill="#FFB703" stroke="#6D4534" stroke-width="3.5"/>
      <circle cx="30" cy="30" r="11" fill="#FB8500" stroke="#6D4534" stroke-width="3"/>
      <line x1="58" y1="32" x2="68" y2="10" stroke="#E7B688" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="43" cy="56" r="2.5" fill="#6D4534"/>
      <circle cx="57" cy="56" r="2.5" fill="#6D4534"/>
      <path d="M47 59 Q50 63 53 59" fill="none" stroke="#6D4534" stroke-width="2.5"/>
    </svg>`,

  frappuccino: `
    <svg viewBox="0 0 100 100">
      <path d="M30 36 H70 L64 84 H36 Z" fill="#9C6644" stroke="#6D4534" stroke-width="3.5"/>
      <path d="M28 36 C28 14, 72 14, 72 36 Z" fill="#FFF8F0" stroke="#6D4534" stroke-width="3.5"/>
      <line x1="58" y1="22" x2="70" y2="8" stroke="#6D4534" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="50" cy="60" r="6" fill="#FFF3E6"/>
    </svg>`,

  cat_cupcake: `
    <svg viewBox="0 0 100 100">
      <path d="M30 54 H70 L64 84 H36 Z" fill="#C98E5B" stroke="#6D4534" stroke-width="3.5"/>
      <path d="M26 54 C24 34, 38 28, 42 20 L48 30 H52 L58 20 C62 28, 76 34, 74 54 Z" fill="#FFF3E6" stroke="#6D4534" stroke-width="3.5"/>
      <circle cx="43" cy="42" r="2.5" fill="#6D4534"/>
      <circle cx="57" cy="42" r="2.5" fill="#6D4534"/>
      <path d="M47 45 Q50 48 53 45" fill="none" stroke="#6D4534" stroke-width="2.5"/>
    </svg>`
};

const INGREDIENTS = {
  coffee:     { id: 'coffee',     name: 'Café',      icon: '☕' },
  milk:       { id: 'milk',       name: 'Leite',     icon: '🥛' },
  chocolate:  { id: 'chocolate',  name: 'Chocolate', icon: '🍫' },
  cream:      { id: 'cream',      name: 'Chantilly', icon: '🍦' },
  ice:        { id: 'ice',        name: 'Gelo',      icon: '🧊' },
  strawberry: { id: 'strawberry', name: 'Morango',   icon: '🍓' },
  orange:     { id: 'orange',     name: 'Laranja',   icon: '🍊' },
  batter:     { id: 'batter',     name: 'Massinha',  icon: '🧁' }
};

const RECIPES = [
  {
    id: 'espresso',
    name: 'Café Expresso',
    speech: 'Um café quentinho, por favor!',
    ingredients: ['coffee'],
    tool: null,
    stepsText: '☕ Café',
    reward: 15,
    unlocked: true
  },
  {
    id: 'cappuccino',
    name: 'Cappuccino Gatinho',
    speech: 'Um Cappuccino com espuminha!',
    ingredients: ['coffee', 'milk', 'cream'],
    tool: 'mixer',
    stepsText: '☕ Café + 🥛 Leite + 🍦 Chantilly + 🫧 Mixer',
    reward: 28,
    unlocked: true
  },
  {
    id: 'orange_juice',
    name: 'Suco de Laranja',
    speech: 'Um Suco de Laranja geladinho!',
    ingredients: ['orange', 'ice'],
    tool: 'blender',
    stepsText: '🍊 Laranja + 🧊 Gelo + 🌪️ Liquidificador',
    reward: 30,
    unlocked: false
  },
  {
    id: 'strawberry_juice',
    name: 'Suco de Morango',
    speech: 'Um Suco de Morango bem docinho!',
    ingredients: ['strawberry', 'ice', 'cream'],
    tool: 'blender',
    stepsText: '🍓 Morango + 🧊 Gelo + 🍦 Chantilly + 🌪️ Liquidificador',
    reward: 36,
    unlocked: false
  },
  {
    id: 'frappuccino',
    name: 'Frappuccino Miau',
    speech: 'Um Frappuccino gelado!',
    ingredients: ['coffee', 'ice', 'cream'],
    tool: 'blender',
    stepsText: '☕ Café + 🧊 Gelo + 🍦 Chantilly + 🌪️ Liquidificador',
    reward: 40,
    unlocked: false
  },
  {
    id: 'cat_cupcake',
    name: 'Cupcake Gatinho',
    speech: 'Um Cupcake da vitrine!',
    ingredients: ['batter', 'cream'],
    tool: null,
    stepsText: '🧁 Massinha + 🍦 Chantilly',
    reward: 35,
    unlocked: false
  }
];

const SHOP_UPGRADES = [
  {
    id: 'unlock_juices',
    title: '🍓🍊 Frutas + Sucos no Liquidificador',
    desc: 'Libera Morango e Laranja para bater sucos geladinhos[cite: 2]!',
    cost: 35,
    action: () => {
      gameState.unlockedIngredients.push('orange', 'strawberry');
      unlockRecipe('orange_juice');
      unlockRecipe('strawberry_juice');
      renderIngredients();
    }
  },
  {
    id: 'decor_lights',
    title: '✨ Decoração: Luzinhas Pisca-Pisca',
    desc: 'Ilumina o salão do MiauCafé.',
    cost: 45,
    action: () => document.getElementById('decor-lights').classList.remove('hidden')
  },
  {
    id: 'unlock_frappe',
    title: '🧊 Receita: Frappuccino Miau[cite: 2]',
    desc: 'Café gelado batido no liquidificador.',
    cost: 55,
    action: () => unlockRecipe('frappuccino')
  },
  {
    id: 'unlock_cupcake',
    title: '🧁 Ingrediente Massinha + Cupcake Gatinho',
    desc: 'Libera os cupcakes fofinhos da vitrine!',
    cost: 70,
    action: () => {
      gameState.unlockedIngredients.push('batter');
      unlockRecipe('cat_cupcake');
      renderIngredients();
    }
  },
  {
    id: 'decor_plants',
    title: '🌿 Decoração: Vasinhos de Gatinho',
    desc: 'Adiciona plantinhas extras no salão.',
    cost: 85,
    action: () => document.getElementById('decor-plants').classList.remove('hidden')
  },
  {
    id: 'hire_mimi',
    title: '🐈 Funcionária: Gatinha Mimi',
    desc: 'Ajuda no salão gerando +4 moedas a cada 6 segundos!',
    cost: 100,
    action: () => {
      document.getElementById('helper-badge').classList.remove('hidden');
      setInterval(() => {
        gameState.coins += 4;
        updateHud();
        showToast('🐈 Mimi atendeu uma mesa: +4 🪙');
      }, 6000);
    }
  }
];

const gameState = {
  coins: 25,
  ordersDone: 0,
  currentOrder: null,
  addedIngredients: [],
  usedTool: null,
  unlockedIngredients: ['coffee', 'milk', 'chocolate', 'cream', 'ice'],
  purchased: [],
  busyPaw: false,
  musicPlaying: false
};

const enterBtn = document.getElementById('enter-btn');
const entranceScreen = document.getElementById('entrance-screen');
const cafeScreen = document.getElementById('cafe-screen');
const ingredientsGrid = document.getElementById('ingredients-grid');
const prepWorkspace = document.getElementById('prep-workspace');
const fpCatPaw = document.getElementById('fp-cat-paw');
const pawCarryBadge = document.getElementById('paw-carry-badge');
const blenderBtn = document.getElementById('tool-blender-btn');
const mixerBtn = document.getElementById('tool-mixer-btn');
const clearBtn = document.getElementById('clear-station-btn');
const serveBtn = document.getElementById('serve-order-btn');

enterBtn.addEventListener('click', () => {
  playTone(523.25);
  entranceScreen.classList.remove('active');
  cafeScreen.classList.add('active');
  initCafe();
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
    const btn = document.createElement('button');
    btn.className = 'ing-tile';
    btn.innerHTML = `<span class="t-icon">${ing.icon}</span><span class="t-name">${ing.name}</span>`;
    btn.addEventListener('click', () => addIngredientStep(key));
    ingredientsGrid.appendChild(btn);
  });
}

function addIngredientStep(key) {
  if (gameState.busyPaw) return;
  if (gameState.addedIngredients.length >= 3) {
    showToast('Máximo de 3 ingredientes na receita! 🐾');
    return;
  }
  const ing = INGREDIENTS[key];
  playTone(659.25);
  animateCatPaw(50, ing.icon, () => {
    gameState.addedIngredients.push(key);
    renderPrepVisual();
  });
}

blenderBtn.addEventListener('click', () => {
  if (gameState.busyPaw) return;
  if (gameState.addedIngredients.length === 0) {
    showToast('Coloque os ingredientes antes de ligar o liquidificador! 🌪️');
    return;
  }
  playBlenderSound();
  animateCatPaw(44, '🌪️', () => {
    gameState.usedTool = 'blender';
    blenderBtn.classList.add('active-tool');
    mixerBtn.classList.remove('active-tool');
    renderPrepVisual(true);
    showToast('Batendo no liquidificador... Vrrrr! 🌪️✨');
  });
});

mixerBtn.addEventListener('click', () => {
  if (gameState.busyPaw) return;
  if (gameState.addedIngredients.length === 0) {
    showToast('Coloque os ingredientes antes de usar o mixer! 🫧');
    return;
  }
  playTone(783.99);
  animateCatPaw(54, '🫧', () => {
    gameState.usedTool = 'mixer';
    mixerBtn.classList.add('active-tool');
    blenderBtn.classList.remove('active-tool');
    renderPrepVisual(true);
    showToast('Espumando com o mixer... Bzzzz! 🫧✨');
  });
});

clearBtn.addEventListener('click', () => {
  if (gameState.busyPaw) return;
  resetPrepState();
});

function resetPrepState() {
  gameState.addedIngredients = [];
  gameState.usedTool = null;
  blenderBtn.classList.remove('active-tool');
  mixerBtn.classList.remove('active-tool');
  renderPrepVisual();
}

function renderPrepVisual(animateShake = false) {
  if (gameState.addedIngredients.length === 0) {
    prepWorkspace.innerHTML = `
      <div class="idle-cup-placeholder">
        <div class="cup-kawaii-base"><span class="cup-paw-mark">🐾</span></div>
        <small>Escolha os ingredientes</small>
      </div>`;
    return;
  }

  const readyRecipe = checkExactRecipe();
  const iconsList = gameState.addedIngredients.map(k => INGREDIENTS[k].icon).join(' + ');
  const toolBadge = gameState.usedTool === 'blender' ? ' + 🌪️ Batido' :
                    gameState.usedTool === 'mixer' ? ' + 🫧 Espumado' : '';
  const shakeClass = animateShake ? 'shaking-appliance' : '';

  if (readyRecipe) {
    prepWorkspace.innerHTML = `
      <div class="active-vessel ${shakeClass}">
        <div style="width:74px; height:74px;">${DRINK_SVGS[readyRecipe.id]}</div>
        <div class="vessel-badges">✨ Pronto!</div>
      </div>`;
  } else {
    prepWorkspace.innerHTML = `
      <div class="active-vessel ${shakeClass}">
        <div style="font-size:2.6rem;">🥤</div>
        <div class="vessel-badges">${iconsList}${toolBadge}</div>
      </div>`;
  }
}

serveBtn.addEventListener('click', () => {
  if (gameState.busyPaw) return;
  if (gameState.addedIngredients.length === 0) {
    showToast('Prepare a receita primeiro! 🐾');
    return;
  }

  const matched = checkExactRecipe();
  const target = gameState.currentOrder;

  if (!matched || matched.id !== target.id) {
    showToast(`Quase lá! Confira os passos: ${target.stepsText}`);
    return;
  }

  gameState.busyPaw = true;
  pawCarryBadge.textContent = '💖';
  fpCatPaw.style.left = '52%';
  fpCatPaw.classList.add('paw-action');

  setTimeout(() => {
    prepWorkspace.classList.add('deliver-fly');
    fpCatPaw.style.left = '82%';
    playSuccessFanfare();

    setTimeout(() => {
      const custArea = document.getElementById('customer-area');
      custArea.classList.add('happy-jump');
      setTimeout(() => custArea.classList.remove('happy-jump'), 500);

      pawCarryBadge.textContent = '';
      fpCatPaw.classList.remove('paw-action');
      fpCatPaw.style.left = '50%';
      prepWorkspace.classList.remove('deliver-fly');

      gameState.coins += target.reward;
      gameState.ordersDone++;
      updateHud();
      showToast(`Pedido entregue! +${target.reward} moedas 🪙💕`);

      resetPrepState();
      gameState.busyPaw = false;
      spawnNextOrder();
    }, 450);
  }, 250);
});

function checkExactRecipe() {
  const sortedCurrent = [...gameState.addedIngredients].sort();
  return RECIPES.find(r => {
    if (!r.unlocked) return false;
    if (r.tool !== gameState.usedTool) return false;
    const sortedTarget = [...r.ingredients].sort();
    return sortedCurrent.length === sortedTarget.length &&
           sortedCurrent.every((v, idx) => v === sortedTarget[idx]);
  });
}

function spawnNextOrder() {
  const unlockedList = RECIPES.filter(r => r.unlocked);
  const chosen = unlockedList[Math.floor(Math.random() * unlockedList.length)];
  gameState.currentOrder = chosen;

  document.getElementById('speech-text').textContent = chosen.speech;
  document.getElementById('thought-bubble').innerHTML = DRINK_SVGS[chosen.id];
  document.getElementById('target-drink-art').innerHTML = DRINK_SVGS[chosen.id];
  document.getElementById('target-drink-name').textContent = chosen.name;
  document.getElementById('target-steps-list').textContent = chosen.stepsText;
}

function unlockRecipe(id) {
  const r = RECIPES.find(item => item.id === id);
  if (r) r.unlocked = true;
}

document.getElementById('recipes-btn').addEventListener('click', () => {
  const grid = document.getElementById('recipes-catalog-grid');
  grid.innerHTML = '';
  RECIPES.forEach(r => {
    const card = document.createElement('div');
    card.className = 'catalog-item-card';
    card.innerHTML = `
      <div>${r.unlocked ? DRINK_SVGS[r.id] : '<div style="font-size:2.4rem;padding:14px;">🔒</div>'}</div>
      <h4>${r.unlocked ? r.name : 'Bloqueado'}</h4>
      <p>${r.unlocked ? r.stepsText : 'Lojinha 🛍️'}</p>`;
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
    row.innerHTML = `
      <div>
        <h4>${up.title}</h4>
        <p style="font-size:0.8rem; color:#9C6B53;">${up.desc}</p>
      </div>
      <button class="btn-buy-upgrade" ${bought || !affordable ? 'disabled' : ''}>
        ${bought ? 'Adquirido ✅' : `🪙 ${up.cost}`}
      </button>`;
    const buyBtn = row.querySelector('button');
    if (!bought) {
      buyBtn.addEventListener('click', () => {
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

function playBlenderSound() {
  try {
    const ctx = getCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(140, ctx.currentTime);
    osc.frequency.linearRampToValueAtTime(260, ctx.currentTime + 0.35);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.38);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.38);
  } catch (e) {}
}

function playSuccessFanfare() {
  playTone(523.25);
  setTimeout(() => playTone(659.25), 100);
  setTimeout(() => playTone(783.99), 200);
}

let musicLoop = null;
document.getElementById('music-btn').addEventListener('click', (e) => {
  if (gameState.musicPlaying) {
    clearInterval(musicLoop);
    gameState.musicPlaying = false;
    e.target.textContent = '🎵';
    showToast('Música pausada');
  } else {
    gameState.musicPlaying = true;
    e.target.textContent = '🎶';
    showToast('Música relaxante ativada 🎶');
    const notes = [261.63, 329.63, 392.00, 493.88, 392.00, 329.63];
    let i = 0;
    musicLoop = setInterval(() => {
      playTone(notes[i % notes.length]);
      i++;
    }, 950);
  }
});