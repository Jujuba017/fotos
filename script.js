// Alterna a cor de fundo das imagens ao clicar
document.querySelectorAll('.image').forEach(image => {
    image.addEventListener('click', () => {
        image.style.backgroundColor =
            image.style.backgroundColor === 'rgb(255, 99, 71)' ? '#ddd' : 'rgb(255, 99, 71)';
    });
});

// Faz o título se mover quando clicado
const titulo = document.querySelector('h1');

titulo.addEventListener('click', () => {
    titulo.style.animation = 'slideClick 1.5s ease-out';

    // Remove a animação depois de terminar, pra poder clicar de novo
    setTimeout(() => {
        titulo.style.animation = '';
    }, 1500);
});

document.querySelectorAll('.image').forEach(image => {
    image.addEventListener('click', () => {
        // Alterna a cor de fundo da imagem clicada
        image.style.backgroundColor = image.style.backgroundColor === 'rgb(255, 99, 71)' ? '#ddd' : 'rgb(255, 99, 71)';
    });
});
// Seleciona os contêineres, não as imagens diretamente
document.querySelectorAll('.image-container').forEach(container => {
    container.addEventListener('click', () => {
        container.style.backgroundColor =
            container.style.backgroundColor === 'rgb(255, 99, 71)' ? '#ddd' : 'rgb(255, 99, 71)';
    });
});

document.querySelectorAll('.image').forEach(image => {
    image.addEventListener('click', () => {
        image.style.filter =
            image.style.filter === 'brightness(0.5)' ? 'brightness(1)' : 'brightness(0.5)';
    });
});
