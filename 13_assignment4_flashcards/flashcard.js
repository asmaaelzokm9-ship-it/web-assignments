// One draggable, flippable card.
class Flashcard {
  constructor(containerElement, frontText, backText, onRelease) {
    this.frontText = frontText;
    this.backText = backText;
    this.onRelease = onRelease;           // called with true (right) / false (wrong)
    this.showingFront = true;

    this.startX = 0;
    this.startY = 0;
    this.dragging = false;
    this.moved = false;

    this.element = document.createElement('div');
    this.element.classList.add('flashcard-box', 'front', 'slide-in');
    this.textElement = document.createElement('div');
    this.textElement.classList.add('flashcard-text');
    this.textElement.textContent = frontText;
    this.element.appendChild(this.textElement);
    containerElement.appendChild(this.element);

    this.onPointerDown = this.onPointerDown.bind(this);
    this.onPointerMove = this.onPointerMove.bind(this);
    this.onPointerUp = this.onPointerUp.bind(this);

    // pointer events cover mouse AND touch
    this.element.addEventListener('pointerdown', this.onPointerDown);
    this.element.addEventListener('pointermove', this.onPointerMove);
    this.element.addEventListener('pointerup', this.onPointerUp);
    this.element.addEventListener('pointercancel', this.onPointerUp);
  }

  flip() {
    this.showingFront = !this.showingFront;
    this.textElement.textContent = this.showingFront ? this.frontText : this.backText;
    this.element.classList.toggle('front', this.showingFront);
    this.element.classList.toggle('back', !this.showingFront);
  }

  onPointerDown(event) {
    this.dragging = true;
    this.moved = false;
    this.startX = event.clientX;
    this.startY = event.clientY;
    this.element.setPointerCapture(event.pointerId);
    this.element.classList.remove('slide-in');
    this.element.style.transition = 'none';      // follow the pointer instantly
  }

  onPointerMove(event) {
    if (!this.dragging) return;
    const dx = event.clientX - this.startX;
    const dy = event.clientY - this.startY;
    if (Math.abs(dx) > 5 || Math.abs(dy) > 5) this.moved = true;
    if (this.moved) {
      this.element.style.transform = `translate(${dx}px, ${dy}px) rotate(${dx * 0.04}deg)`;
    }
  }

  onPointerUp(event) {
    if (!this.dragging) return;
    this.dragging = false;
    const dx = event.clientX - this.startX;

    if (!this.moved) {                    // a click / tap -> flip the card
      this.flip();
    } else if (dx > 150) {                // released on the right -> correct
      this.element.remove();
      this.onRelease(true);
    } else if (dx < -150) {               // released on the left -> wrong
      this.element.remove();
      this.onRelease(false);
    } else {                              // released in the middle -> go back (0.6s)
      this.element.style.transition = 'transform 0.6s ease';
      this.element.style.transform = 'translate(0, 0) rotate(0deg)';
    }
  }
}
