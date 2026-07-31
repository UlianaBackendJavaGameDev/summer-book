window.addEventListener('load', function() {
    const julyPage = document.getElementById('julyPage');
    const julyRain = document.getElementById('julyRain');
    const augustRain = document.getElementById('augustRain');

    // Функция для создания капель
    function createRain(container, dropClass, count) {
        for (let i = 0; i < count; i++) {
            const drop = document.createElement('div');
            drop.classList.add(dropClass);
            drop.style.left = `${Math.random() * 100}%`;
            drop.style.animationDuration = `${0.4 + Math.random() * 0.4}s`;
            drop.style.animationDelay = `${Math.random() * 2}s`;
            container.appendChild(drop);
        }
    }

    // 1. Создаем грибной дождь для Июля (сверкающий)
    createRain(julyRain, 'july-drop', 20);

    // 2. Создаем осенний дождь для Августа
    createRain(augustRain, 'august-drop', 30);

    // 3. Логика переворота
    if (julyPage) {
        julyPage.addEventListener('click', function() {
            this.classList.add('turn');
            this.style.cursor = 'default';
        });
    }
});