// Пробуем импортировать SparkMD5
import SparkMD5 from 'spark-md5';

self.onmessage = function (e) {
  try {
    const file = e.data;
    console.log("📥 Воркер начал чтение файла:", file.name);
    
    const spark = new SparkMD5.ArrayBuffer();
    const reader = new FileReader();

    const chunkSize = 2 * 1024 * 1024; // 2MB
    let currentChunk = 0;

    reader.onload = function (event) {
      spark.append(event.target.result);
      currentChunk++;

      if (currentChunk < file.size / chunkSize) {
        loadNext();
      } else {
        const hash = spark.end();
        console.log("✅ Хеш посчитан:", hash);
        self.postMessage({ status: 'done', hash: hash });
      }
    };

    function loadNext() {
      const start = currentChunk * chunkSize;
      const end = Math.min(start + chunkSize, file.size);
      reader.readAsArrayBuffer(file.slice(start, end));
    }

    loadNext();
  } catch (error) {
    console.error("❌ Ошибка в воркере:", error);
    self.postMessage({ status: 'error', message: error.message });
  }
};