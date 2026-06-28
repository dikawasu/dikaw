// ===========================================
// FFKIPAS BY DIKAW
// Cyberpunk Script v1.0
// ===========================================

// Loading Screen
window.addEventListener("load", () => {
    setTimeout(() => {
        const loader = document.getElementById("loading");
        loader.style.opacity = "0";
        loader.style.pointerEvents = "none";

        setTimeout(() => {
            loader.remove();
        }, 600);

    }, 1800);
});

// ===========================================
// Counter Animation

function animateCounter(id, end) {

    const el = document.getElementById(id);

    let start = 0;

    const speed = Math.ceil(end / 150);

    const timer = setInterval(() => {

        start += speed;

        if (start >= end) {

            start = end;

            clearInterval(timer);

        }

        el.innerHTML = start.toLocaleString("id-ID");

    }, 20);

}

animateCounter("counter",31228341);

// ===========================================
// Scroll Reveal

const observer = new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0px)";

}

});

});

document.querySelectorAll(".card,.box,.faq div").forEach(el=>{

el.style.opacity="0";

el.style.transform="translateY(40px)";

el.style.transition=".7s";

observer.observe(el);

});

// ===========================================
// Ripple Button

document.querySelectorAll("button").forEach(btn=>{

btn.addEventListener("click",function(e){

const ripple=document.createElement("span");

const x=e.offsetX;

const y=e.offsetY;

ripple.style.left=x+"px";

ripple.style.top=y+"px";

ripple.classList.add("ripple");

this.appendChild(ripple);

setTimeout(()=>{

ripple.remove();

},600);

});

});

// ===========================================
// Realtime Clock

function updateClock(){

const now=new Date();

const jam=String(now.getHours()).padStart(2,"0");

const menit=String(now.getMinutes()).padStart(2,"0");

const detik=String(now.getSeconds()).padStart(2,"0");

document.title=`(${jam}:${menit}:${detik}) FFKIPAS BY DIKAW`;

}

setInterval(updateClock,1000);

// ===========================================
// Popup Update

if(!localStorage.getItem("welcome")){

setTimeout(()=>{

alert("🔥 Selamat Datang di FFKIPAS BY DIKAW\n\nOfficial Download Center");

localStorage.setItem("welcome","1");

},2500);

}

// ===========================================
// DOWNLOAD SYSTEM

const iklan="https://sfl.gl/rfQJc";

function gateDownload(url){

let klik=parseInt(localStorage.getItem("dikaw")||"0");

klik++;

localStorage.setItem("dikaw",klik);

if(false){

window.open(iklan,"_blank");

alert("Lewati iklan terlebih dahulu ("+klik+"/2)");

return;

}

localStorage.removeItem("dikaw");

window.open(url,"_blank");

}

// ===========================================
// BUTTON

document.getElementById("androidBtn").onclick=()=>{

gateDownload("https://sfl.gl/EQQN6O1");

}

document.getElementById("configBtn").onclick=()=>{

gateDownload("https://sfl.gl/rfQJc");

}

document.getElementById("jsonBtn").onclick=()=>{

gateDownload("https://sfl.gl/rfQJc");

}

// ===========================================
// Neon Mouse Glow

document.addEventListener("mousemove",e=>{

document.documentElement.style.setProperty(

'--mouse-x',

e.clientX+"px"

);

document.documentElement.style.setProperty(

'--mouse-y',

e.clientY+"px"

);

});

// ===========================================
console.log("%cFFKIPAS BY DIKAW",
"color:#b245ff;font-size:35px;font-weight:bold;");

const reveal = document.querySelectorAll(".reveal");

function revealScroll(){

    reveal.forEach(item=>{

        let tinggi = window.innerHeight;
        let posisi = item.getBoundingClientRect().top;

        if(posisi < tinggi - 120){
            item.classList.add("active");
        }

    });

}

window.addEventListener("scroll", revealScroll);

revealScroll();