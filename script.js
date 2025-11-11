<script>
// Smooth Scroll
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Animasi Judul
const title = document.querySelector('header h1');
title.style.opacity = 0;
setTimeout(() => {
    title.style.transition = "1s";
    title.style.opacity = 1;
}, 300);

// Tombol kembali ke atas
const button = document.createElement("button");
button.innerText = "↑ Ke Atas";
button.style.position = "fixed";
button.style.bottom = "70px";
button.style.right = "20px";
button.style.padding = "10px 15px";
button.style.background = "#1B5E20";
button.style.color = "white";
button.style.border = "none";
button.style.borderRadius = "5px";
button.style.cursor = "pointer";
button.style.display = "none";
document.body.appendChild(button);

window.addEventListener('scroll', () => {
    button.style.display = (window.scrollY > 200) ? "block" : "none";
});

button.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});
</script>
