// CUSTOM CURSOR
const cursor = document.getElementById("cursor");
const ring = document.getElementById("cursorRing");
let mx =  0, my = 0, rx =  0, ry = 0;
document.addEventListener("mousemove", e=> {mx = e.clientX; my = e.clientY;});
(function animate(){
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    cursor.style.transform = `translate(${mx - 6}px, ${my -6}px)`;
    ring.style.transform   = `translate(${rx - 18}px, ${ry  - 18}px)`;
    requestAnimationFrame(animate);
})();

// HOVER EFFECT ON INTERACTIVE ELEMENTS
document.querySelectorAll("a, .tag, .card, .cta-btn").forEach(el => {
    el.addEventListener("mouseenter", () => {cursor.style.transform +=  ' scale(1.8)'; ring.style.opacity = '1'; ring.style.borderColor = 'rgba(0,229,204,0.9)';});
    el.addEventListener("mouseleave", () => {ring.style.opacity  = ('0.5'); ring.style.borderColor = "var(--cyan)"});
});