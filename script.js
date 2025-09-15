// Seleciona todas as imagens
const images = document.querySelectorAll('.robot-img');

images.forEach(img => {
    img.addEventListener('mouseover', () => {
        img.style.transform = "scale(1.1)";
        img.style.boxShadow = "0px 0px 25px #ffcc00";
    });

    img.addEventListener('mouseout', () => {
        img.style.transform = "scale(1)";
        img.style.boxShadow = "none";
    });
});