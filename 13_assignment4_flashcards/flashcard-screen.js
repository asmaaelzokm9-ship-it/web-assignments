class FlashcardScreen {
  constructor(containerElement) {
    this.containerElement = containerElement;
    this.cardContainer = containerElement.querySelector('#flashcard-container');
    this.rightElement = containerElement.querySelector('.correct');
    this.wrongElement = containerElement.querySelector('.incorrect');
    this.onRoundFinished = null;            // set by App
  }

  // start a brand-new session with every card of a deck
  show(entries) {
    this.allEntries = entries;
    this.total = entries.length;
    this.right = 0;                         // cumulative across rounds
    this.startRound(entries);
    this.containerElement.classList.remove('hidden');
  }

  startRound(entries) {
    this.queue = entries.slice();
    this.wrong = 0;                         // wrong answers of THIS round
    this.wrongEntries = [];
    this.cardContainer.innerHTML = '';
    this.updateStatus();
    this.showNextCard();
  }

  restart() { this.show(this.allEntries); }

  // "Continue": only the cards answered wrongly in the last round
  continueRound() {
    this.startRound(this.wrongEntries);
    this.containerElement.classList.remove('hidden');
  }

  hide() {
    this.containerElement.classList.add('hidden');
    this.cardContainer.innerHTML = '';
  }

  updateStatus() {
    this.rightElement.textContent = this.right;
    this.wrongElement.textContent = this.wrong;
  }

  showNextCard() {
    if (this.queue.length === 0) {          // last card done -> results screen
      this.onRoundFinished(this.right, this.wrong, this.total);
      return;
    }
    const entry = this.queue.shift();
    new Flashcard(this.cardContainer, entry.word, entry.definition,
                  correct => this.onCardAnswered(entry, correct));
  }

  onCardAnswered(entry, correct) {
    if (correct) {
      this.right++;
    } else {
      this.wrong++;
      this.wrongEntries.push(entry);
    }
    this.updateStatus();
    this.showNextCard();
  }
}
