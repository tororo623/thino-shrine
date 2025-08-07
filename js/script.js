document.addEventListener("DOMContentLoaded", () => {
  // おみくじ処理
  const omikujiBtn = document.getElementById("omikuji-btn");
  const resultDiv = document.getElementById("omikuji-result");

  if (omikujiBtn) {
    omikujiBtn.addEventListener("click", () => {
      const results = ["大吉", "中吉", "小吉", "吉", "末吉", "凶"];
      const result = results[Math.floor(Math.random() * results.length)];
      resultDiv.textContent = `結果：${result}`;
      console.log("おみくじ結果:", result);
    });
  }
  
  // フェードイン表示
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
});
