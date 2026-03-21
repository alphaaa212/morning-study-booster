document.getElementById("startBtn").addEventListener("click", () => {
  const statusDiv = document.getElementById("status");
  statusDiv.textContent = "計測中...";
  alert("タイマーを開始しました！");
});
