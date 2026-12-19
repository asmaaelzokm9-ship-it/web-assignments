class App {
  constructor() {
    this.menu = new MenuScreen(document.querySelector('#menu'), this);
    this.flashcards = new FlashcardScreen(document.querySelector('#main'));
    this.results = new ResultsScreen(document.querySelector('#results'), this);

    this.flashcards.onRoundFinished =
      (right, wrong, total) => this.showResults(right, wrong, total);

    this.showMenu();
  }

  showMenu() {
    this.results.hide();
    this.flashcards.hide();
    this.menu.show();
  }

  startDeck(deck) {
    const entries = Object.entries(deck.words)
      .map(([word, definition]) => ({ word, definition }));
    this.menu.hide();
    this.results.hide();
    this.flashcards.show(entries);
  }

  showResults(right, wrong, total) {
    this.flashcards.hide();
    this.results.show(right, wrong, total);
  }

  // "Continue" (only the wrong cards) or "Start over?" (perfect score)
  continueOrRestart(perfect) {
    this.results.hide();
    if (perfect) this.flashcards.restart();
    else this.flashcards.continueRound();
  }
}
