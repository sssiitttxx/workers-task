import "./css/style.css";
import "./js/app.js";

// Регистрируем SW только в production-сборке (npm run build)
// В режиме разработки (npm start) его нет, чтобы не мешать
if (process.env.NODE_ENV === 'production' && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/workers-task/service-worker.js')
      .then(reg => console.log('Service Worker зарегистрирован, scope:', reg.scope))
      .catch(err => console.error('Ошибка SW: ', err));
  });
}