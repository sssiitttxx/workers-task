import "./css/style.css";
import "./js/app.js";

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/service-worker.js')
    .then(reg => console.log('Service Worker зарегестрирован'))
    .catch(err => console.error('Ошибка SW: ', err));
  });
}