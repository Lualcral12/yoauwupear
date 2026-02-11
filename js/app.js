document.addEventListener("DOMContentLoaded", () => {
  const yesBtn = document.getElementById("yesBtn");
  const noBtn = document.getElementById("noBtn");
  const backBtn = document.getElementById("backBtn");

  const screenAsk = document.getElementById("screenAsk");
  const screenYes = document.getElementById("screenYes");

  if (!yesBtn || !noBtn || !backBtn || !screenAsk || !screenYes) return;

  let noCount = 0;

  const noPhrases = [
    "No 💔",
    "¿Segura? 🥺",
    "Dale a Sí por favor 💞",
    "Netaaa???",
    "Ándeleeee 🥹",
    "No seas mala 😔",
    "Te juro que será bonito 💘",
    "No te creo 🥹",
    "Ya dale Sí 😭💖",
    "Ok… me rindo (mentira) 😼"
  ];

  function updateButtons(){
    const scaleYes = 1 + Math.min(noCount * 0.12, 2);
    const scaleNo = Math.max(1 - noCount * 0.12, 0.25);

    yesBtn.style.transform = `scale(${scaleYes})`;
    noBtn.style.transform = `scale(${scaleNo})`;
    noBtn.style.opacity = Math.max(0.3, 1 - noCount * 0.1);

    const i = Math.min(noCount, noPhrases.length - 1);
    noBtn.textContent = noPhrases[i];
  }

  function resetNo(){
    noCount = 0;
    updateButtons();
  }

  noBtn.addEventListener("mouseenter", () => {
    noCount++;
    updateButtons();
  });

  noBtn.addEventListener("click", (e) => {
    e.preventDefault();
    noCount++;
    updateButtons();
  });

  yesBtn.addEventListener("click", () => {
    screenAsk.style.display = "none";
    screenYes.style.display = "block";
  });

  backBtn.addEventListener("click", () => {
    screenYes.style.display = "none";
    screenAsk.style.display = "block";
    resetNo();
  });

  updateButtons();
});
