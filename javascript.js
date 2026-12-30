const litost_button = document.getElementById("send-litost")
var mira = 67
const zlo_button = document.getElementById("zlo")
const lista = document.getElementById("pad")
const procenta = document.getElementById("procenta")
function zmenBarvu() {
    let hue = 120 - (mira * 1.2);

    let barva = `hsl(${hue}, 100%, 55%)`;
    let glow = `hsla(${hue}, 100%, 55%, 0.65)`;
    let soft = `hsla(${hue}, 100%, 55%, 0.15)`;

    document.documentElement.style.setProperty("--mood", barva);
    document.documentElement.style.setProperty("--mood-glow", glow);
    document.documentElement.style.setProperty("--mood-soft", soft);
}
litost_button.addEventListener("click",function(){
    mira -= 5;
    lista.style.width = String(mira)+"%";
    procenta.textContent = mira+"% na ceste k zhrouceni..."
    zmenBarvu();
    if (mira >= 100) {
        window.location.href = "zhrouceni.html";
    }
    if (mira <= 0){
        window.location.href = "rainbow_and_sunshine.html";
    }

})
zlo_button.addEventListener("click",function(){
    mira +=5;
    lista.style.width = String(mira)+"%";
    procenta.textContent = mira+"% na ceste k zhrouceni..."
    zmenBarvu();
    if (mira >= 100) {
        window.location.href = "zhrouceni.html";
    }
    if (mira <= 0){
        window.location.href = "rainbow_and_sunshine.html";
    }
})

































let sekundy = 7 * 24 * 60 * 60 + 23 * 60 * 60 + 58 * 60 + 30;

setInterval(function() {
    sekundy++;

    let dny = Math.floor(sekundy / 86400);
    let hodiny = Math.floor((sekundy % 86400) / 3600);
    let minuty = Math.floor((sekundy % 3600) / 60);
    let sek = sekundy % 60;

    document.getElementById("timer").textContent =
        dny + " dní " +
        String(hodiny).padStart(2, "0") + ":" +
        String(minuty).padStart(2, "0") + ":" +
        String(sek).padStart(2, "0");

}, 1000);