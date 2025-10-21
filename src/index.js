import { loadHome } from "./home";
import { loadNav } from "./nav";
import { loadMenu } from "./menu";
import { loadAbout } from "./about";



loadNav();

const content = document.querySelector('#content');
const homeBtn = document.querySelector('#home');
const menuBtn = document.querySelector('#menu');
const aboutBtn = document.querySelector('#about');

function clearContent() {
  content.textContent = '';
}

// Tab switching logic
homeBtn.addEventListener('click', () => {
  clearContent();
  loadHome();
});

menuBtn.addEventListener('click', () => {
  clearContent();
  loadMenu();
});

aboutBtn.addEventListener('click', () => {
  clearContent();
  loadAbout();
});

// Charger la page d’accueil par défaut
loadHome();




