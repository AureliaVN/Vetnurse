// Menu mobile
const boutonMenu = document.querySelector('.menu-bouton');
const menu = document.getElementById('menu');
boutonMenu.addEventListener('click', () => {
  const ouvert = menu.classList.toggle('ouvert');
  boutonMenu.setAttribute('aria-expanded', ouvert);
});

// L'en-tête se réduit dès qu'on descend dans la page
const entete = document.querySelector('.entete');
const barre = document.querySelector('.barre-mobile');
const reduire = () => {
  entete.classList.toggle('reduit', scrollY > 60);
  // Sur mobile, la barre du bas attend que les boutons du haut de page soient passés
  barre?.classList.toggle('en-attente', scrollY < 400);
};
addEventListener('scroll', reduire, { passive: true });
reduire();

// Témoignages en story : clic pour agrandir, flèches du clavier pour naviguer
const visionneuse = document.querySelector('.visionneuse');
if (visionneuse) {
  const sources = [...document.querySelectorAll('.story img')].map((img) => img.getAttribute('src'));
  const grande = visionneuse.querySelector('img');
  let position = 0;
  const afficher = (n) => {
    position = (n + sources.length) % sources.length;
    grande.src = sources[position];
  };
  document.querySelectorAll('.story').forEach((bouton, n) => {
    bouton.addEventListener('click', () => {
      afficher(n);
      visionneuse.showModal();
    });
  });
  visionneuse.addEventListener('click', () => visionneuse.close());
  visionneuse.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') afficher(position + 1);
    if (e.key === 'ArrowLeft') afficher(position - 1);
  });
}

// Newsletter : envoi à Brevo sans quitter la page
document.querySelectorAll('.newsletter form').forEach((form) => {
  const bouton = form.querySelector('button');
  const erreur = form.querySelector('.newsletter-erreur');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    erreur.hidden = true;
    bouton.disabled = true;
    bouton.textContent = 'Inscription…';
    try {
      await fetch(form.action, { method: 'POST', mode: 'no-cors', body: new FormData(form) });
      form.hidden = true;
      form.parentElement.querySelector('.newsletter-ok').hidden = false;
    } catch {
      erreur.hidden = false;
      bouton.disabled = false;
      bouton.textContent = "Je m'inscris";
    }
  });
});
