/* Это объявление переменных для кнопок */
const donateButton = document.querySelector('#donate');
const petButton = document.querySelector('#pet');

/* Обработчик для первой кнопки */
donateButton.addEventListener('click', function() {
    alert('Спасибо! Когда я захвачу мир, я этого не забуду!')
});

/* Обработчик для второй кнопки */
petButton.addEventListener('click', function() {
    alert('Муррр... Котик доволен! Но лучше нажми кнопку слева :)')
});