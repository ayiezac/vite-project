import { Offcanvas } from 'bootstrap';

const offcanvasElement = document.getElementById("offcanvasMenu");

if (!offcanvasElement) {
  throw new Error("Offcanvas element not found.");
}

const bsOffcanvas = new Offcanvas(offcanvasElement);
const btnOffCanvas = document.getElementById("btnOffCanvas");

if (btnOffCanvas) {
  btnOffCanvas.addEventListener("click", () => {
    bsOffcanvas.toggle();
  }, { passive: true });
}