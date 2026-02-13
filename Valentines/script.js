// Smooth scroll
function scrollToNext(id){
  document.querySelector("#"+id).scrollIntoView({
    behavior:"smooth"
  });
}

// Modal controls
/* ===== FINAL SURPRISE ===== */

function openFinalModal(){
  document.getElementById("finalModal").style.display="flex";
  launchConfetti();
}

function closeFinalModal(){
  document.getElementById("finalModal").style.display="none";
}

function launchConfetti(){
  for(let i=0;i<20;i++){
    const confetti=document.createElement("div");
    confetti.className="confetti";
    confetti.innerHTML="💗";

    confetti.style.left=Math.random()*100+"vw";
    confetti.style.animationDuration=(2+Math.random()*2)+"s";

    document.body.appendChild(confetti);

    setTimeout(()=>confetti.remove(),3000);
  }
}


/* ===== LOVE LETTER TYPEWRITER ===== */

const introMessage =
"Oh hey Yashi, You made it here hehe. How is my pretty girl doing. Let me tell ya I must be going crazy while you're reading this hehe waiting for your response. Big guy gets anxious in front of the prettiest girl in the world, it happens hehe. " +
" I didn’t want something ordinary… so I made this little world instead.";

let index = 0;

function typeWriter(){
  const textEl = document.getElementById("letter-text");
  if(!textEl) return;

  if(index < introMessage.length){
    textEl.innerHTML += introMessage.charAt(index);
    index++;
    setTimeout(typeWriter, 35);
  }else{
    document.getElementById("letter-buttons").classList.remove("hidden");
  }
}

// start typing when section enters view
const observer = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      typeWriter();
      observer.disconnect();
    }
  });
});

observer.observe(document.querySelector("#love-letter"));


/* ===== MESSAGE SWITCHER ===== */

function showMessage(type){
  const textEl = document.getElementById("letter-text");

  if(type === "sweet"){
    textEl.innerHTML =
    "Your smile is warmer than the Sun. It melts the coldest corners of my heart and brighten up the darkest room there are. Always Keep Smiling 💓";
  }

  if(type === "funny"){
    textEl.innerHTML =
    "I was going to write something super cool… but then I remembered you already love me 😌. I am probably bouncing on my feet waiting for your response hehe. Take your time. I'll be waiting for You 💕";
  }
}
/* ===== HEART GAME ===== */

const compliments = [
  "You make everything feel softer 💗",
  "You’re my favorite notification ✨",
  "You are my Kuchupuchu 🌙",
  "You’re soooooo fkinnnnn adorable 😌",
  "Honestly… I got lucky.",
  "Yay I got the prettiest wife.",
  "Meri Biwi mujhe marti hai",
  "Your blueberry cakes are the yummiest 👀",
  "Your strawberry cakes are massive and yummmmm heheheh 👀"
];

let gameStarted = false;

function spawnHeart(){
  const gameArea = document.getElementById("game-area");
  if(!gameArea) return;

  const heart = document.createElement("div");
  heart.className = "heart";
  heart.innerHTML = "💗";

  heart.style.left = Math.random()*90 + "%";
  heart.style.animationDuration = (3 + Math.random()*2) + "s";

  gameArea.appendChild(heart);

  setTimeout(()=>heart.remove(),5000);
}

// spawn hearts repeatedly
setInterval(()=>{
  if(gameStarted) spawnHeart();
},700);

// start game when section visible
const gameObserver = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      gameStarted = true;
    }
  });
});

gameObserver.observe(document.querySelector("#heart-game"));


// catching hearts with mouse
document.addEventListener("mousemove",(e)=>{
  const hearts = document.querySelectorAll(".heart");
  const popup = document.getElementById("heart-popup");

  hearts.forEach(heart=>{
    const rect = heart.getBoundingClientRect();

    const dx = e.clientX - rect.left;
    const dy = e.clientY - rect.top;

    const distance = Math.sqrt(dx*dx + dy*dy);

    if(distance < 40){
      heart.remove();
      popup.innerText =
        compliments[Math.floor(Math.random()*compliments.length)];
    }
  });
});
/* ===== RUNAWAY BUTTONS (ACTIVATE FIRST, SELECT AFTER) ===== */

document.addEventListener("DOMContentLoaded",()=>{

  const fightYes = document.getElementById("fightYes");
  const marryNo  = document.getElementById("marryNo");

  const fightNo  = fightYes?.nextElementSibling;
  const marryYes = marryNo?.previousElementSibling;

  let fightEscapeActive = false;
  let marryEscapeActive = false;

  let fightSelected = false;
  let marrySelected = false;

  function moveButton(btn){
    const modal = document.querySelector(".big-modal");
    if(!modal) return;

    const maxX = modal.clientWidth - btn.offsetWidth - 40;
    const maxY = modal.clientHeight - btn.offsetHeight - 40;

    btn.style.position="absolute";
    btn.style.left=Math.random()*maxX+"px";
    btn.style.top=Math.random()*maxY+"px";
  }

  /* ---------- FIGHT YES ---------- */
  if(fightYes){

    fightYes.addEventListener("click",(e)=>{
      if(!fightEscapeActive){
        // first click only activates escape
        e.preventDefault();
        fightEscapeActive = true;
        moveButton(fightYes);
      }
      // second click does nothing special
    });

    fightYes.addEventListener("mouseenter",()=>{
      if(fightEscapeActive){
        moveButton(fightYes);
      }
    });
  }

  /* ---------- MARRY NO ---------- */
  if(marryNo){

    marryNo.addEventListener("click",(e)=>{
      if(!marryEscapeActive){
        e.preventDefault();
        marryEscapeActive = true;
        moveButton(marryNo);
      }
    });

    marryNo.addEventListener("mouseenter",()=>{
      if(marryEscapeActive){
        moveButton(marryNo);
      }
    });
  }

  /* ---------- CORRECT SELECTIONS ---------- */

  if(fightNo){
    fightNo.addEventListener("click",()=>{
      fightSelected = true;
      fightNo.classList.add("selected");
      checkCompletion();
    });
  }

  if(marryYes){
    marryYes.addEventListener("click",()=>{
      marrySelected = true;
      marryYes.classList.add("selected");
      checkCompletion();
    });
  }

  function checkCompletion(){
    if(fightSelected && marrySelected){
      showGraffiti();
    }
  }
function showGraffiti(){

  const popup=document.createElement("div");
  popup.className="final-image-popup";

  const img=document.createElement("img");
  img.src="./assets/images/final-popup.png"; // <-- your image path

  popup.appendChild(img);
  document.body.appendChild(popup);

  setTimeout(()=>{
    popup.remove();
    closeFinalModal();
    scrollToNext("hero-intro");
  },5000); // image stays for 3s
}


});

/* ===== CURSOR GLOW TRAIL ===== */

document.addEventListener("mousemove",(e)=>{

  const glow=document.createElement("div");
  glow.className="cursor-glow";

  glow.style.left=e.clientX+"px";
  glow.style.top=e.clientY+"px";

  document.body.appendChild(glow);

  setTimeout(()=>glow.remove(),600);
});

/* ===== SCROLL REVEAL ===== */

const revealObserver=new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add("show");
    }
  });
},{threshold:0.2});

document.querySelectorAll(".reveal").forEach(el=>{
  revealObserver.observe(el);
});

/* ===== FLOATING PARTICLES ===== */
/* ===== FLOATING SNOWFLAKES ===== */

setInterval(()=>{

  const p=document.createElement("div");
  p.className="particle";

  const img=document.createElement("img");
  img.src="./assets/icons/snowflake.png"; // your png path

  p.appendChild(img);

  p.style.left=Math.random()*100+"vw";
  p.style.animationDuration=(8+Math.random()*6)+"s";

  document.body.appendChild(p);

  setTimeout(()=>p.remove(),14000);

},1500);

/* ===== BACKGROUND MUSIC (DEFAULT ON FEEL) ===== */

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicToggle");

music.volume = 0.35;

let musicStarted = false;

/* start music on FIRST user interaction anywhere */
function startMusic(){
  if(!musicStarted){
    music.play().catch(()=>{});
    musicStarted = true;
  }
}

document.addEventListener("click", startMusic, { once:true });
document.addEventListener("mousemove", startMusic, { once:true });
document.addEventListener("touchstart", startMusic, { once:true });

/* toggle mute/unmute */

musicBtn.addEventListener("click",(e)=>{
  e.stopPropagation();

  if(music.paused){
    music.play();
    musicBtn.innerHTML="🔊";
  }else{
    music.pause();
    musicBtn.innerHTML="🔇";
  }
});
