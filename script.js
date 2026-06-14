// Обычная загрузка страницы
function loadPage(pageUrl) {
    fetch(pageUrl)
        .then(response => response.text())
        .then(html => {
            document.getElementById('content').innerHTML = html;

            // Заставляем MathJax пересчитать формулы на новой странице
            if (window.MathJax) {
                MathJax.typesetPromise();
            }

            window.scrollTo({ top: 0, behavior: 'smooth' }); // Скролл наверх
        })
        .catch(error => console.error('Ошибка загрузки страницы:', error));
}

function loadPageAndScroll(pageUrl, elementId) {
    fetch(pageUrl)
        .then(response => response.text())
        .then(html => {
            document.getElementById('content').innerHTML = html;

            // Заставляем MathJax пересчитать формулы на новой странице
            if (window.MathJax) {
                MathJax.typesetPromise();
            }

            // Увеличили задержку до 150мс, чтобы большая таблица успела появиться в DOM
            setTimeout(() => {
                const element = document.getElementById(elementId);
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                } else {
                    console.warn('Элемент с id "' + elementId + '" не найден на странице!');
                }
            }, 150);
        })
        .catch(error => console.error('Ошибка загрузки страницы:', error));
}