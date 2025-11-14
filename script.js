let imagemIndex = 0;
const imagens = document.querySelectorAll('.carrossel img');

function proximaImagem() {
  imagens[imagemIndex].classList.remove('ativo');
  imagemIndex = (imagemIndex + 1) % imagens.length;
  imagens[imagemIndex].classList.add('ativo');
}

setInterval(proximaImagem, 3000);

const alternarTemaBtn = document.getElementById('LUA');
let temaAtual = 'claro';

alternarTemaBtn.addEventListener('click', function() {
    const body = document.body;
    if (temaAtual === 'claro') {
        body.classList.remove('tema-claro');
        body.classList.add('tema-escuro');
        alternarTemaBtn.textContent = 'LUA';
        temaAtual = 'escuro';
    } else  {
        body.classList.remove('tema-escuro');
        body.classList.add('tema-claro');
        alternarTemaBtn.textContent = 'LUA';
        temaAtual = 'claro'; 
    }
});
document.body.classList.add('tema-claro');
