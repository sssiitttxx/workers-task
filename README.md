# Web Workers & Service Workers

[![Deploy to GitHub Pages](https://github.com/sssiitttxx/workers-task/actions/workflows/deploy.yml/badge.svg)](https://github.com/sssiitttxx/workers-task/actions/workflows/deploy.yml)

**Ссылка на проект (GitHub Pages):** https://sssiitttxx.github.io/workers-task/

## Описание
Домашнее задание к занятию "12. WebWorkers, ServiceWorkers".

### Реализовано:
1. **Hasher (Web Worker)** — вычисление MD5-хеша файла в фоновом потоке (без зависаний интерфейса).
2. **Loading Styling (Service Worker)** — отображение экрана загрузки, кеширование статики через Workbox, обработка ошибок соединения.

## Бэкенд
Для работы экрана загрузки используется сервер на Koa (с искусственной задержкой).
**Как запустить бэкенд локально:**
```bash
cd backend
npm install
node server.js