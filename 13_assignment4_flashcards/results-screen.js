class ResultsScreen {
  constructor(containerElement, app) {
    this.containerElement = containerElement;
    this.percentElement = containerElement.querySelector('.percent');
    this.correctElement = containerElement.querySelector('.correct');
    this.incorrectElement = containerElement.querySelector('.incorrect');
    this.continueButton = containerElement.querySelector('.continue');
    this.perfect = false;

    this.continueButton.addEventListener('click', () => app.continueOrRestart(this.perfect));
    containerElement.querySelector('.to-menu')
      .addEventListener('click', () => app.showMenu());
  }

  show(right, wrong, total) {
    const percent = Math.round((right / total) * 100);    // nearest whole number
    this.percentElement.textContent = percent;
    this.correctElement.textContent = right;
    this.incorrectElement.textContent = wrong;

    this.perfect = (right === total);
    this.continueButton.textContent = this.perfect ? 'Start over?' : 'Continue';
    this.containerElement.classList.remove('hidden');
  }

  hide() { this.containerElement.classList.add('hidden'); }
}
