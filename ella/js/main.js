// ==========================================
// 4. INICIALIZACIÓN PRINCIPAL EN INDEX
// ==========================================
function initApp() {
    const yearEl = document.getElementById("currentYear");
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    attachCouplePhotoFallback();
    fnafGameLoop();
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initApp);
} else {
    initApp();
}
