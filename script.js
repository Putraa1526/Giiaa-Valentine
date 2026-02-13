const messages = [
    "Serius ko?",
    "Ih tojeng??",
    "Betulan ko anjir",
    "Pliss Embull..",
    "Pikir-pikir mi dulu toh",
    "Klo bilang ko tidak, sedih ka itu nah...",
    "Serius bakal sedih banget ka...",
    "Sedih banget banget banget 😭",
    "Itu itu nangis ka itu",
    "bilang yes pliss ❤️"
];

let messageIndex = 0;

function handleNoClick() {
    const noButton = document.querySelector('.no-button');

    // ganti teks
    noButton.textContent = messages[messageIndex];
    messageIndex = (messageIndex + 1) % messages.length;

    // bikin tombol lari random
    const randomX = Math.random() * 300 - 150; 
    const randomY = Math.random() * 200 - 100;

    noButton.style.position = "relative";
    noButton.style.transform = `translate(${randomX}px, ${randomY}px)`;
}

function handleYesClick() {
    window.location.href = "yes_page.html";
}
