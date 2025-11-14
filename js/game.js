// Minimal Phaser 3 implementation of the Memory Maze
const config = {
  type: Phaser.AUTO,
  parent: 'game-container',
  width: Math.min(900, window.innerWidth),
  height: Math.min(600, window.innerHeight - 0),
  backgroundColor: 0xdfe6e9,
  physics: {
    default: 'arcade',
    arcade: { gravity: { y: 0 }, debug: false }
  },
  scene: { preload, create, update }
};

const game = new Phaser.Game(config);

function preload() {
  // no external assets needed; we'll use graphics
}

function create() {
  const scene = this;
  // Maze walls - convert python wall coords (approx)
  const walls = [
    {x: 0, y:0, w:900, h:20}, {x:0,y:0,w:20,h:600}, {x:880,y:0,w:20,h:600}, {x:0,y:580,w:900,h:20},
    {x:100,y:0,w:20,h:500}, {x:200,y:100,w:20,h:600}, {x:300,y:0,w:20,h:450}, {x:400,y:150,w:20,h:600},
    {x:500,y:0,w:20,h:500}, {x:600,y:100,w:20,h:600}, {x:700,y:0,w:20,h:450}
  ];

  scene.wallsGroup = scene.physics.add.staticGroup();
  walls.forEach(w=>{
    const g = scene.add.rectangle(w.x + w.w/2, w.y + w.h/2, w.w, w.h, 0x2d3436).setOrigin(0.5);
    scene.wallsGroup.add(g);
  });

  // Houses (interactive zones)
  const houses = [
    {x:150,y:60,label:'Fear of Falling', id:'H1'},
    {x:450,y:520,label:'First Attempt', id:'H2'},
    {x:750,y:100,label:"Teacher's Help", id:'H3'},
    {x:720,y:520,label:'First Success', id:'H4'}
  ];
  scene.houses = {};
  houses.forEach(h=>{
    const rect = scene.add.rectangle(h.x+40, h.y+40, 80,80, 0xfab1a0).setOrigin(0.5);
    scene.houses[h.id] = {rect, label:h.label, unlocked:false};
  });

  // Player (circle)
  scene.player = scene.add.circle(40+20, 40+20, 20, 0x0984e3);
  scene.physics.add.existing(scene.player);
  scene.player.body.setCollideWorldBounds(true);
  scene.player.body.setBounce(0);
  scene.player.body.setCircle(20);

  // Collisions with walls
  scene.physics.add.collider(scene.player, scene.wallsGroup);

  // Input
  scene.cursors = scene.input.keyboard.createCursorKeys();

  // Touch controls
  setupTouchControls(scene);

  // Memory tracking
  scene.memoriesUnlocked = 0;

  // Modal elements
  scene.modal = document.getElementById('modal');
  scene.modalTitle = document.getElementById('modal-title');
  scene.modalBody = document.getElementById('modal-body');
  document.getElementById('modal-ok').addEventListener('click', ()=>{ scene.modal.hidden = true; });

  // Make camera fit when resized
  window.addEventListener('resize', ()=> {
    const w = Math.min(900, window.innerWidth);
    const h = Math.min(600, window.innerHeight);
    scene.scale.resize(w,h);
  });

}

function update() {
  const scene = this;
  if (!scene.player) return;
  const speed = 160;
  let vx = 0, vy = 0;
  if (scene.cursors.left.isDown || scene.leftTouch) vx = -speed;
  if (scene.cursors.right.isDown || scene.rightTouch) vx = speed;
  if (scene.cursors.up.isDown || scene.upTouch) vy = -speed;
  if (scene.cursors.down.isDown || scene.downTouch) vy = speed;
  scene.player.body.setVelocity(vx, vy);

  // Check overlap with houses
  for (const id in scene.houses) {
    const h = scene.houses[id];
    const pr = scene.player.getBounds();
    const hr = h.rect.getBounds();
    if (!h.unlocked && Phaser.Geom.Intersects.RectangleToRectangle(pr, hr)) {
      unlockMemory(scene, id);
    }
  }
}

function unlockMemory(scene, id) {
  const mapping = {
    'H1': {title:'Memory – Fear of Falling', body:'This is where I first touched the bicycle... Fear of falling made my hands tremble.'},
    'H2': {title:'First Attempt', body:'You wobbled forward for the first time! Tap PEDAL in the mini prompt to progress (on desktop/mobile).'},
    'H3': {title:"Teacher's Guidance", body:"'I'm right behind you... Don't worry!' \nChoose supportive encouragement in the popup."},
    'H4': {title:'Memory – First Success', body:'After many tries, I balanced and rode alone. It felt like freedom.'}
  };
  const mem = scene.houses[id];
  mem.unlocked = true;
  scene.memoriesUnlocked += 1;

  // Special interaction for H2 (pedal)
  if (id === 'H2') {
    showModal(scene, mapping[id].title, mapping[id].body + '\n\nTap the green PEDAL button to simulate pedaling.');
    const pedal = document.createElement('button');
    pedal.textContent = 'PEDAL';
    pedal.className = 'btn primary pedal-btn';
    pedal.style.marginTop = '10px';
    pedal.onclick = ()=>{
      alert('You wobbled forward for the first time!');
      pedal.remove();
    };
    const inner = document.querySelector('.modal-inner');
    inner.appendChild(pedal);
    checkAllUnlocked(scene);
    return;
  }

  showModal(scene, mapping[id].title, mapping[id].body);
  checkAllUnlocked(scene);
}

function checkAllUnlocked(scene) {
  if (scene.memoriesUnlocked >= 4) {
    setTimeout(()=> {
      showModal(scene, 'Final Reflection', 'Walking this memory maze reminds me...\n\nLearning to ride wasn\'t just about riding. It was about balance, fear, falling, and rising again.\n\nYou will now be returned to the start.');
      // teleport back
      scene.player.body.x = 40+20-20;
      scene.player.body.y = 40+20-20;
      scene.player.x = 40+20;
      scene.player.y = 40+20;
    }, 300);
  }
}

function showModal(scene, title, body) {
  const pedalBtn = document.querySelector('.pedal-btn');
  if (pedalBtn) {
    pedalBtn.remove();
  }
  scene.modalTitle.innerText = title;
  scene.modalBody.innerText = body;
  scene.modal.hidden = false;
}

// Touch control wiring
function setupTouchControls(scene) {
  const up = document.getElementById('up');
  const down = document.getElementById('down');
  const left = document.getElementById('left');
  const right = document.getElementById('right');

  function setFlag(el, flag, value) {
    scene[flag] = value;
  }
  [['up','upTouch'], ['down','downTouch'], ['left','leftTouch'], ['right','rightTouch']].forEach(([id,flag])=>{
    const el = document.getElementById(id);
    el.addEventListener('touchstart', (e)=>{ e.preventDefault(); setFlag(el,flag,true); });
    el.addEventListener('touchend', (e)=>{ e.preventDefault(); setFlag(el,flag,false); });
    el.addEventListener('mousedown', (e)=>{ e.preventDefault(); setFlag(el,flag,true); });
    el.addEventListener('mouseup', (e)=>{ e.preventDefault(); setFlag(el,flag,false); });
  });
}
