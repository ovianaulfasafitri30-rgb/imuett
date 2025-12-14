function nextPage(pageNumber) {
  const pages = document.querySelectorAll(".page");
  pages.forEach(page => page.classList.remove("active"));
  document.getElementById("page" + pageNumber).classList.add("active");
}

function chooseMood(mood) {
  let text = "";

  if (mood === "happy") {
    text = "wahh bahagia sekali, aku turut bahagia, pertahankan terus senyum manismu itu ya!!";
  } else if (mood === "sad") {
    text = "aku turut sedih mendengar itu, tapi jangan terlalu sedih terus ya, aku tau kamu bisa melewati hal ini";
  } else if (mood === "angry") {
    text = "wah aku juga turut kesal nihh 😡 tapi jangan keterusan marah ya, ga baikk, ayo kamu pasti bisa ngelewati ini, biarin aja kalau kayak begitu";
  }

  document.getElementById("resultText").innerText = text;
  nextPage(3);
}
