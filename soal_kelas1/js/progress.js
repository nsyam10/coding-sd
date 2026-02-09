const totalLevel = 20;
let unlockedLevel = parseInt(localStorage.getItem('unlockedLevel')) || 1;
const container = document.getElementById('level-buttons');

for(let i = 1; i <= totalLevel; i++){
    const btn = document.createElement('button');
    btn.textContent = `Level ${i}`;
    if(i > unlockedLevel){
        btn.disabled = true;
        btn.style.opacity = 0.5;
    }
    btn.onclick = () => window.location.href = `level${i}.html`;
    container.appendChild(btn);
}
