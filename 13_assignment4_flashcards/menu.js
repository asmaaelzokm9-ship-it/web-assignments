class MenuScreen {
  constructor(containerElement, app) {
    this.containerElement = containerElement;
    const choices = containerElement.querySelector('#choices');

    FLASHCARD_DECKS.forEach(deck => {
      const button = document.createElement('div');
      button.classList.add('choice');
      button.textContent = deck.title;
      button.addEventListener('click', () => app.startDeck(deck));
      choices.appendChild(button);
    });
  }

  show() { this.containerElement.classList.remove('hidden'); }
  hide() { this.containerElement.classList.add('hidden'); }
}
