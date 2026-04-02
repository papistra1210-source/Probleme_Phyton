function Card(titre, prix, features) {
  const container = document.createElement('div');
  container.classList.add('pricing');

  const titleEl = document.createElement('h2');
  titleEl.classList.add('title');
  titleEl.textContent = titre;

  const priceEl = document.createElement('p');
  priceEl.classList.add('price');
  priceEl.textContent = prix;

  const ul = document.createElement('ul');
  ul.classList.add('features');
  features.forEach(feature => {
    const li = document.createElement('li');
    li.textContent = feature;
    ul.appendChild(li);
  });

  const btn = document.createElement('button');
  btn.classList.add('btn');
  btn.textContent = "Démarrer l'essai";
  btn.addEventListener('click', () => alert(`${titre} sélectionné !`));

  container.append(titleEl, priceEl, ul, btn);
  return container;
}

// Ajout de cartes dynamiquement
const pricingContainer = document.getElementById('pricing-container');
pricingContainer.appendChild(Card("Forfait de base", "9,99 $/mois", ["1 Go de stockage", "Assistance de base", "Toutes les fonctionnalités principales"]));
pricingContainer.appendChild(Card("Forfait Pro", "19,99 $/mois", ["10 Go de stockage", "Support prioritaire", "Fonctionnalités avancées"]));
pricingContainer.appendChild(Card("Forfait Premium", "29,99 $/mois", ["100 Go de stockage", "Support 24/7", "Toutes les fonctionnalités plus"]));