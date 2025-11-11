const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.render('index');
});

app.get('/dashboard', (req, res) => {
    const mockData = {

        iconBaseUrl: "https://cdn.jsdelivr.net/gh/atomiclabs/cryptocurrency-icons/svg/color/",
        // 1. Верхній ряд (статистика та графік)
        totalValue: 12450.75, // Загальна вартість
        dailyChange: 2.15, // Денна зміна (%)
        weeklyChange: -3.64, // Тижнева зміна (%)

        // Дані для графіки (значення вартості портфеля за певні періоди)
        chartData: [10000, 10500, 11500, 12000, 12450.75, 12200, 12800, 12600, 13000, 12450.75],

        pnlToday: 585, // Прибуток/Збиток сьогодні (без дробової частини для спрощення)
        pnlWeekly: -282, // Прибуток/Збиток за тиждень
        numAssets: 5, // Кількість активів

// 2. Блок "My Assets" (Таблиця)
        assets: [
            // Додано logoUrl, яке відповідає символу (у нижньому регістрі),
            // що є загальною практикою для посилань на іконки.
            { coin: "Bitcoin", symbol: "BTC", price: 40000.00, balance: 0.12, value: 4800.00},
            { coin: "Ethereum", symbol: "ETH", price: 3000.00, balance: 1.023, value: 3008.00},
            { coin: "Litecoin", symbol: "LTC", price: 200.00, balance: 11.00, value: 2200.00},
            { coin: "Tether", symbol: "USDT", price: 1.00, balance: 849.00, value: 849.00},
            { coin: "Dogecoin", symbol: "DOGE", price: 0.20, balance: 1500.00, value: 750.00}
        ],

        // 3. Блок "Asset Allocation" (Діаграма)
        allocation: [
            { coin: "Bitcoin", percentage: 30, value: 5735.00, color: "#FFA500" }, // Помаранчевий
            { coin: "Ethereum", percentage: 27, value: 3125.00, color: "#6A5ACD" }, // Фіолетовий
            { coin: "Litecoin", percentage: 20, value: 1241.00, color: "#3CB371" }, // Зелений
            { coin: "Tether", percentage: 15, value: 989.00, color: "#4682B4" }, // Блакитний
            { coin: "Dogecoin", percentage: 8, value: 546.00, color: "#BA55D3" } // Рожевий
        ],

        // 4. Блок "Recent Transactions" (Таблиця)
        transactions: [
            { date: "21-09-25 16:32", pair: "BTC USDT", sent: 0.023, received: 920.00 },
            { date: "21-09-25 11:28", pair: "LTC ETH", sent: 0.545, received: 0.03 },
            { date: "20-09-25 18:12", pair: "DOGE USDT", sent: 345.00, received: 69.00 },
            { date: "20-09-25 15:42", pair: "USDT LTC", sent: 160.00, received: 0.80 },
            { date: "19-09-25 20:08", pair: "ETH USDT", sent: 0.15, received: 69.00 }
        ],

        // 5. Блок "Watchlist" (Таблиця) - Часто використовує дані з блоку assets, але може бути окремим
        watchlist: [
            { coin: "Bitcoin", symbol: "BTC", price: 40000.00, change: 3.82 },
            { coin: "Ethereum", symbol: "ETH", price: 3000.00, change: 1.18 },
            { coin: "Litecoin", symbol: "LTC", price: 200.00, change: -0.78 },
            { coin: "Tether", symbol: "USDT", price: 1.00, change: -0.23 },
            { coin: "Dogecoin", symbol: "DOGE", price: 0.20, change: -2.05 }
        ]
    };
    res.render('dashboard', mockData);
});

const assetsData = {
    // 0. Базовий URL для іконок
    iconBaseUrl: "https://cdn.jsdelivr.net/gh/atomiclabs/cryptocurrency-icons/svg/color/",


    // 1. Секція Total Value
    totalValue: 12450.75,
    dailyChange: 2.15,
    weeklyChange: -3.64,
    // 2. Секція Performers
    bestPerformer: {
        coin: "Bitcoin",
        symbol: "BTC",
        percentChange: 3.82,
        valueChange: 482,
    },
    worstPerformer: {
        coin: "Litecoin",
        symbol: "LTC",
        percentChange: -0.78,
        valueChange: -323,
    },

    // 3. Таблиця Assets
    assets: [
        { coin: "Bitcoin", symbol: "BTC", price: 40000.00, balance: 0.12, value: 4800.00, change24h: 3.82, share: 30.00 },
        { coin: "Ethereum", symbol: "ETH", price: 3000.00, balance: 1.023, value: 3008.00, change24h: 1.18, share: 27.00 },
        { coin: "Litecoin", symbol: "LTC", price: 200.00, balance: 11.00, value: 2200.00, change24h: -0.78, share: 20.00 },
        { coin: "Tether", symbol: "USDT", price: 1.00, balance: 849.00, value: 849.00, change24h: -0.23, share: 15.00 },
        { coin: "Dogecoin", symbol: "DOGE", price: 0.20, balance: 1540.00, value: 750.00, change24h: -2.05, share: 8.00 }
    ],

    watchlist: [
        { coin: "Bitcoin", symbol: "BTC", price: 40000.00, change: 3.82, change7d: 5.10, change31d: 8.20 },
        { coin: "Ethereum", symbol: "ETH", price: 3000.00, change: 1.18, change7d: 0.50, change31d: -1.50 },
        { coin: "Litecoin", symbol: "LTC", price: 200.00, change: -0.78, change7d: -1.20, change31d: -3.00 },
        { coin: "Tether", symbol: "USDT", price: 1.00, change: -0.23, change7d: -0.10, change31d: 0.05 },
        { coin: "Dogecoin", symbol: "DOGE", price: 0.20, change: -2.05, change7d: -4.50, change31d: -6.00 }
    ]
};

app.get('/assets', (req, res) => {
    res.render('assets', assetsData);
});

const transactionsData = {
    // Базовий URL для іконок (для використання в EJS)
    iconBaseUrl: "https://cdn.jsdelivr.net/gh/atomiclabs/cryptocurrency-icons/svg/color/",

    // Дані для таблиці транзакцій
    transactions: [
        {
            type: "Sell",
            date: "21-09-25 16:32",
            pair: "BTC USDT",
            sent: 0.023,
            received: 920.00,
            fee: 5.04,
            status: "Processing"
        },
        {
            type: "Swap",
            date: "21-09-25 11:28",
            pair: "LTC ETH",
            sent: 0.545,
            received: 0.033,
            fee: 1.67,
            status: "Completed"
        },
        {
            type: "Sell",
            date: "20-09-25 18:12",
            pair: "DOGE USDT",
            sent: 345.00,
            received: 69.00,
            fee: 0.99,
            status: "Completed"
        },
        {
            type: "Buy",
            date: "20-09-25 15:42",
            pair: "USDT LTC",
            sent: 160.00,
            received: 0.80,
            fee: 1.32,
            status: "Pending"
        },
        {
            type: "Sell",
            date: "19-09-25 20:08",
            pair: "ETH USDT",
            sent: 0.15,
            received: 450.00,
            fee: 2.38,
            status: "Completed"
        },
        {
            type: "Buy",
            date: "19-09-25 10:05",
            pair: "USD BTC",
            sent: 500.00,
            received: 0.01,
            fee: 10.00,
            status: "Failed"
        }
    ]
};

app.get('/transactions', (req, res) => {
    res.render('transactions.ejs', { data: transactionsData });
});

app.listen(PORT, () => {
    console.log(`Сервер запущено на http://localhost:${PORT}`);
});