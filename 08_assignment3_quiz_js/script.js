class Quiz {
  constructor() {
    this.questionIds = ['one', 'two', 'three'];
    this.answers = {};                       // { one: 'blep', two: 'sleepy', ... }

    this.items = document.querySelectorAll('.choice-grid-item');
    this.resultsSection = document.querySelector('#results');
    this.resultTitle = document.querySelector('#result-title');
    this.resultContents = document.querySelector('#result-contents');
    this.restartButton = document.querySelector('#restart-button');

    this.onChoiceClick = this.onChoiceClick.bind(this);
    this.restart = this.restart.bind(this);

    this.items.forEach(item => item.addEventListener('click', this.onChoiceClick));
    this.restartButton.addEventListener('click', this.restart);
  }

  isComplete() {
    return this.questionIds.every(id => this.answers[id] !== undefined);
  }

  onChoiceClick(event) {
    // once all 3 questions are answered the quiz is locked
    if (this.isComplete()) return;

    const item = event.currentTarget;
    const questionId = item.dataset.questionId;
    this.answers[questionId] = item.dataset.choiceId;
    this.updateQuestionStyles(questionId, item);

    if (this.isComplete()) this.showResult();
  }

  // checked / background for the selected item, opacity for the other items
  // of THIS question only
  updateQuestionStyles(questionId, selectedItem) {
    const sameQuestion = document.querySelectorAll(
      `.choice-grid-item[data-question-id='${questionId}']`);

    sameQuestion.forEach(item => {
      const checkbox = item.querySelector('.checkbox');
      if (item === selectedItem) {
        item.classList.add('selected');
        item.classList.remove('unselected');
        checkbox.src = 'images/checked.png';
      } else {
        item.classList.add('unselected');
        item.classList.remove('selected');
        checkbox.src = 'images/unchecked.png';
      }
    });
  }

  // tally the data-choice-ids; a tie is won by the earliest question
  computeResultKey() {
    const counts = {};
    this.questionIds.forEach(q => {
      const key = this.answers[q];
      counts[key] = (counts[key] || 0) + 1;
    });
    const maxCount = Math.max(...Object.values(counts));

    for (const q of this.questionIds) {           // first question first
      if (counts[this.answers[q]] === maxCount) return this.answers[q];
    }
  }

  showResult() {
    const result = RESULTS_MAP[this.computeResultKey()];
    this.resultTitle.textContent = 'You got: ' + result.title;
    this.resultContents.textContent = result.contents;
    this.resultsSection.hidden = false;
  }

  restart() {
    this.answers = {};
    this.items.forEach(item => {
      item.classList.remove('selected', 'unselected');
      item.querySelector('.checkbox').src = 'images/unchecked.png';
    });
    this.resultsSection.hidden = true;
    document.querySelector('#question-one').scrollIntoView();
  }
}

new Quiz();
