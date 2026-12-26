// Menu mobile, langue et formulaire de contact, communs à toutes les pages.
const menuBtn = document.getElementById('menuBtn');
const menu = document.getElementById('menuMobile');
function ouvrirMenu(ouvert) {
  menu.hidden = !ouvert;
  document.body.classList.toggle('menu-open', ouvert);
  menuBtn.setAttribute('aria-expanded', ouvert);
}
menuBtn.addEventListener('click', () => ouvrirMenu(menu.hidden));
document.addEventListener('keydown', e => { if (e.key === 'Escape') ouvrirMenu(false); });

// Le texte français est dans le HTML, la traduction dans l'attribut data-en.
const textes = document.querySelectorAll('[data-en]');
textes.forEach(el => { el.dataset.fr = el.innerHTML; });
const bouton = document.getElementById('lang');
let langue = 'fr';
function changerLangue(l) {
  langue = l;
  document.documentElement.lang = l;
  textes.forEach(el => { el.innerHTML = el.dataset[l]; });
  bouton.textContent = l === 'fr' ? 'EN' : 'FR';
  bouton.setAttribute('aria-label', l === 'fr' ? 'Switch to English' : 'Passer en français');
  try { localStorage.setItem('langue', l); } catch (e) {}
}
bouton.addEventListener('click', () => changerLangue(langue === 'fr' ? 'en' : 'fr'));
try { if (localStorage.getItem('langue') === 'en') changerLangue('en'); } catch (e) {}

const form = document.getElementById('contactForm');
if (form) {
  const etat = document.getElementById('etat');
  const dire = (fr, en) => { etat.textContent = langue === 'fr' ? fr : en; };
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const envoyer = form.querySelector('button');
    envoyer.disabled = true;
    dire('Envoi en cours…', 'Sending…');
    try {
      emailjs.init('5-HsUlV6JhjjqTAF1');
      await emailjs.sendForm('service_49e1z7q', 'template_3fww74r', form);
      form.reset();
      dire('Merci, votre message est envoyé.', 'Thank you, your message has been sent.');
    } catch (err) {
      dire("Le message n'est pas parti. Réessayez, ou écrivez-moi sur LinkedIn.", 'The message was not sent. Please try again, or contact me on LinkedIn.');
    }
    envoyer.disabled = false;
  });
}
