// Companion app prototype: sends task commands to the 3D configurator iframe.
const TASKS = [
  { label: 'Paint the wall', arm: 'Arm_Painting', words: ['paint'], task: 'painting', time: '3 min' },
  { label: 'Bring the box to the shelf', arm: 'Arm_Pick_Place', words: ['box', 'pick', 'bring', 'shelf', 'carry'], task: 'pick & place', time: '2 min' },
  { label: 'Drill the holes', arm: 'Arm_Drilling', words: ['drill', 'hole'], task: 'drilling', time: '4 min' },
  { label: 'Smooth the wall', arm: 'Arm_Wall_Smoothing', words: ['smooth', 'plaster', 'sand'], task: 'wall smoothing', time: '6 min' },
  { label: 'Clean the floor', arm: 'Arm_Surface_Cleaning', words: ['clean', 'floor', 'wash', 'wipe'], task: 'surface cleaning', time: '5 min' },
  { label: 'Lift the glass panel', arm: 'Arm_Vacuum_Handling', words: ['lift', 'panel', 'glass', 'vacuum'], task: 'vacuum handling', time: '2 min' },
  { label: 'Say hello', arm: 'Arm_Hand', words: ['hello', 'hi', 'wave'], task: 'hello', time: '' },
];
const COLORS = [['White', '#f0f0f0'], ['Red', '#c8102e'], ['Green', '#1f8a4c'], ['Blue', '#1e5aa8'], ['Black', '#1b1c1e'], ['Yellow', '#f2c200']];

const frame = document.getElementById('demoFrame');
const log = document.getElementById('appLog');
const chips = document.getElementById('appChips');
const colors = document.getElementById('appColors');
const form = document.getElementById('appForm');
const input = document.getElementById('appInput');
let current = null;

function send(data) {
  frame.contentWindow?.postMessage({ source: 'genesis-app', ...data }, location.origin);
}

function bubble(text, who, actions) {
  const b = document.createElement('div');
  b.className = `live-bubble ${who}`;
  b.textContent = text;
  if (actions) {
    const row = document.createElement('div');
    row.className = 'live-actions';
    for (const [label, fn, primary] of actions) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = label;
      if (primary) btn.className = 'primary';
      btn.addEventListener('click', fn, { once: true });
      row.append(btn);
    }
    b.append(row);
  }
  log.append(b);
  log.scrollTop = log.scrollHeight;
}

function ask(task, text) {
  current = task;
  bubble(text, 'me');
  send({ arm: task.arm, preview: true });
  if (task.task === 'hello') { bubble('Hello! Nice to meet you.', 'bot'); return; }
  bubble(`3D preview on screen: ${task.task}, approx. ${task.time}. Run it, or teach me your way?`, 'bot', [
    ['Teach', () => bubble('Show me: drag my arm in the 3D view and I will learn the movement.', 'bot')],
    ['Run', () => { send({ arm: task.arm, preview: true }); bubble(`Running ${task.task}… done.`, 'bot'); }, true],
  ]);
}

for (const task of TASKS) {
  const c = document.createElement('button');
  c.type = 'button';
  c.textContent = task.label;
  c.addEventListener('click', () => ask(task, task.label));
  chips.append(c);
}

for (const [name, hex] of COLORS) {
  const s = document.createElement('button');
  s.type = 'button';
  s.style.background = hex;
  s.title = name;
  s.setAttribute('aria-label', `Robot colour ${name}`);
  s.addEventListener('click', () => send({ color: name }));
  colors.append(s);
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  input.value = '';
  const lower = text.toLowerCase();
  const task = TASKS.find((t) => t.words.some((w) => lower.includes(w)));
  if (task) { ask(task, text); return; }
  bubble(text, 'me');
  bubble('I can paint, drill, smooth walls, carry boxes, clean or lift panels. Try one of the suggestions.', 'bot');
});

bubble('Hi, I am your Genesis robot. What should I do?', 'bot');
