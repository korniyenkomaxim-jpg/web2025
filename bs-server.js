const nodemon = require('nodemon');
const browserSync = require('browser-sync').create();
const PORT = 3000;

// 1. Запускаємо Express через Nodemon
nodemon({
    script: 'index.js',
    ext: 'js, json, ejs, css', // Відстежуємо всі важливі файли
    ignore: ['node_modules/', 'public/images/'] // Ігноруємо великі папки
}).on('start', function () {
    // 2. Ініціалізуємо BrowserSync, коли Nodemon запускає Express
    if (!browserSync.active) {
        browserSync.init({
            proxy: `http://localhost:${PORT}`, // Проксіюємо наш Express-сервер
            port: 3001, // BrowserSync буде доступний на цьому порту
            ui: { port: 3002 },
            // Вказуємо, які файли має відстежувати BrowserSync для Live Reload
            files: [
                'views/**/*.ejs',
                'public/**/*.css',
                'public/**/*.js'
            ],
            // Запобігаємо автоматичному перезавантаженню, коли Nodemon вже це робить
            reloadDelay: 1000,
            open: true // Автоматично відкриває браузер
        });
    }
}).on('restart', function () {
    // 3. Коли Nodemon перезапускає Express, BrowserSync оновлює браузер
    console.log('[Nodemon] Сервер Express перезапущено! Оновлення браузера...');
    setTimeout(function () {
        browserSync.reload();
    }, 500); // Даємо 500мс серверу на повний запуск
});