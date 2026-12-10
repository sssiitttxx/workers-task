// ==========================================
// 1. ЛОГИКА WEB WORKER (HASHER)
// ==========================================
const worker = new Worker(
  new URL("../workers/hasher.worker.js", import.meta.url),
);

const fileInput = document.getElementById("file-input");
const btnHash = document.getElementById("btn-hash");
const statusText = document.getElementById("status-text");
const hashResult = document.getElementById("hash-result");
const fileLabel = document.getElementById("file-label");
const resultContainer = document.getElementById("result-container");

worker.onerror = (error) => {
  console.error("❌ Ошибка воркера:", error.message);
  statusText.textContent = "Ошибка воркера (смотри консоль)";
  btnHash.disabled = false;
};

fileInput.addEventListener("change", () => {
  if (fileInput.files.length > 0) {
    fileLabel.textContent = fileInput.files[0].name;
  }
});

btnHash.addEventListener("click", () => {
  const file = fileInput.files[0];
  if (!file) {
    statusText.textContent = "Сначала выберите файл!";
    return;
  }
  statusText.textContent = "Чтение файла и расчет хеша...";
  btnHash.disabled = true;
  hashResult.textContent = "";
  worker.postMessage(file);
});

worker.onmessage = (event) => {
  const data = event.data;
  if (data.status === "done") {
    statusText.textContent = "Готово!";
    hashResult.textContent = data.hash;
    btnHash.disabled = false;
    resultContainer.classList.add("active");
  } else if (data.status === "error") {
    statusText.textContent = "Ошибка: " + data.message;
    btnHash.disabled = false;
  }
};

// ==========================================
// 2. ЛОГИКА SERVICE WORKER (LOADING STYLING)
// ==========================================
const loader = document.getElementById("loader-screen");
const errorScreen = document.getElementById("error-screen");
const dataScreen = document.getElementById("data-screen");
const dataContent = document.getElementById("data-content");
const retryBtn = document.getElementById("retry-btn");

async function loadData() {
  // Показываем лоадер
  loader.classList.remove("hidden");
  errorScreen.classList.add("hidden");
  dataScreen.classList.add("hidden");

  try {
    const response = await fetch("http://localhost:3000/api/data");
    if (!response.ok) throw new Error("Ошибка сервера");

    const data = await response.json();

    // Успех: скрываем лоадер, показываем данные
    loader.classList.add("hidden");
    dataScreen.classList.remove("hidden");
    dataContent.textContent = data.message;

    // Через 2 секунды скрываем экран данных, чтобы показать хешер
    setTimeout(() => {
      dataScreen.classList.add("hidden");
    }, 2000);
  } catch (err) {
    // Ошибка: скрываем лоадер, показываем экран ошибки
    loader.classList.add("hidden");
    errorScreen.classList.remove("hidden");
  }
}

loadData();
retryBtn.addEventListener("click", loadData);
