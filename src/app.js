const css = `
:root{color-scheme:light dark;--bg:#eef3f1;--ink:#14302b;--line:#b9ccc6;--go:#0f7a63}
@media(prefers-color-scheme:dark){:root{--bg:#10201d;--ink:#e3efeb;--line:#31504a;--go:#4cc9a9}}
body{margin:0;background:var(--bg);color:var(--ink);font:17px system-ui,sans-serif}
main{max-width:34rem;margin:auto;padding:calc(24px + env(safe-area-inset-top)) 16px 24px}
form,li{display:flex;gap:10px;align-items:center}
input[type=text]{flex:1;min-width:0;padding:12px;font:inherit;background:none;color:inherit;border:2px solid var(--line);border-radius:8px}
button{font:inherit;padding:12px 16px;border:0;border-radius:8px;background:var(--go);color:var(--bg)}
ul{list-style:none;padding:0}
li{border-bottom:1px solid var(--line);padding:10px 0}
li span{flex:1;overflow-wrap:anywhere}
li.done span{text-decoration:line-through;opacity:.55}
input[type=checkbox]{width:22px;height:22px;accent-color:var(--go)}
li button{background:none;color:inherit;padding:8px}
`;
document.head.append(Object.assign(document.createElement('style'), { textContent: css }));
document.body.innerHTML = `<main><h1>Tasks</h1>
<form><input type="text" placeholder="What needs doing?" aria-label="New task"><button>Add</button></form>
<ul></ul><p></p></main>`;

const form = document.querySelector('form');
const input = form.querySelector('input');
const list = document.querySelector('ul');
const status = document.querySelector('p');

let tasks = [];
try { tasks = JSON.parse(localStorage.getItem('tasks')) || []; } catch {}

function render() {
  list.replaceChildren(...tasks.map((task, i) => {
    const li = document.createElement('li');
    li.className = task.done ? 'done' : '';

    const box = Object.assign(document.createElement('input'), { type: 'checkbox', checked: task.done });
    box.onchange = () => { task.done = box.checked; save(); };

    const text = document.createElement('span');
    text.textContent = task.text;

    const del = Object.assign(document.createElement('button'), { textContent: 'Delete' });
    del.onclick = () => { tasks.splice(i, 1); save(); };

    li.append(box, text, del);
    return li;
  }));
  const left = tasks.filter(t => !t.done).length;
  status.textContent = tasks.length ? `${left} left to do` : 'No tasks yet. Add your first one above.';
}

function save() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
  render();
}

form.onsubmit = e => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  tasks.push({ text, done: false });
  input.value = '';
  save();
};

render();
