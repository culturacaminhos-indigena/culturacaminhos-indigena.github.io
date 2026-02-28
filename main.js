
function atualizarOpacidadeDescricao() {
const descricoes = document.querySelectorAll('.descricao');

descricoes.forEach(el => {
    const rect = el.getBoundingClientRect();
    const distanciaDoTopo = rect.top;
    const alturaDaTela = window.innerHeight;
    
    // Calcula alpha: quanto mais perto do topo (menor distância), maior o alpha
    const alpha = Math.max(0.1, 1 - (distanciaDoTopo / alturaDaTela));
    
    // Aplica a cor com o alpha calculado
    el.style.backgroundColor = `rgba(249, 230, 214, ${Math.min(alpha, 1)})`;
});
}

// Executa ao carregar e durante o scroll
window.addEventListener('load', atualizarOpacidadeDescricao);
window.addEventListener('scroll', atualizarOpacidadeDescricao);
window.addEventListener('resize', atualizarOpacidadeDescricao);
