const skills = {HTML5:90, CSS3:85, JavaScript:80, PHP:80, Laravel:75, MySQL:80, Git:75, GitHub:80};
document.getElementById('bars').innerHTML = Object.entries(skills)
  .map(([name, v]) => `<div>${name} ${v}%<div class="bar"><i style="width:${v}%"></i></div></div>`).join('');

document.getElementById('theme').onclick = e => {
  e.target.textContent = document.body.classList.toggle('dark') ? '☀️' : '🌙';
};

const nav = document.getElementById('nav');
document.getElementById('menu').onclick = () => nav.classList.toggle('open');
nav.onclick = () => nav.classList.remove('open');

// Typing effect
const words = ['Full-Stack Web Developer', 'Laravel Developer', 'IT Student'];
const typed = document.getElementById('typed');
let w = 0, i = 0, step = 1;
(function type() {
  i += step;
  typed.textContent = words[w].slice(0, i);
  let delay = step > 0 ? 90 : 45;
  if (i === words[w].length) { step = -1; delay = 1500; }
  else if (i === 0) { step = 1; w = (w + 1) % words.length; }
  setTimeout(type, delay);
})();
