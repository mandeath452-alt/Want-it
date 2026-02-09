/* =========================
   SCENE SYSTEM
========================= */

const scenes = document.querySelectorAll(".scene");
const buttons = document.querySelectorAll(".next");

buttons.forEach(button => {
  button.addEventListener("click", () => {

    const nextId = button.getAttribute("data-next");
    const nextScene = document.getElementById(nextId);

    if(!nextScene) return;

    // remove active
    scenes.forEach(scene => scene.classList.remove("active"));

    // show next
    nextScene.classList.add("active");

    // scroll to it
    nextScene.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

  });
});


/* =========================
   GAME 1 – CATCH LOVE
========================= */

const game1 = document.getElementById("game1");

if(game1){
  for(let i=0;i<12;i++){
    const box = document.createElement("div");
    box.className = "box";
    box.innerText = "❤️";

    box.onclick = () => {
      box.innerText = "💖";
      box.style.transform = "scale(1.2)";
      setTimeout(()=>{
        box.style.transform = "scale(1)";
      },200);
    };

    game1.appendChild(box);
  }
}


/* =========================
   GAME 2 – TAP LOVE
========================= */

const game2 = document.getElementById("game2");

if(game2){
  for(let i=0;i<12;i++){
    const box = document.createElement("div");
    box.className = "box";
    box.innerText = "💞";

    box.onclick = () => {
      box.innerText = "✨";
      box.style.background = "gold";
    };

    game2.appendChild(box);
  }
}