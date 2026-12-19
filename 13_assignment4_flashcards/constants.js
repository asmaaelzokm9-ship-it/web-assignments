// the only global data besides `app` (main.js)
const FLASHCARD_DECKS = [
  {
    title: 'Web Basics',
    words: {
      'HTML': 'The markup language that gives a web page its structure.',
      'CSS': 'The style sheet language that controls how a page looks.',
      'JavaScript': 'The programming language that makes pages interactive.',
      'DOM': 'A tree-shaped representation of the page that scripts can change.',
      'Viewport': 'The visible area of a web page on the user\'s screen.'
    }
  },
  {
    title: 'Flexbox & Grid',
    words: {
      'display: flex': 'Turns an element into a flex container.',
      'justify-content': 'Aligns flex items along the main axis.',
      'align-items': 'Aligns flex items along the cross axis.',
      'grid-template-columns': 'Defines the column tracks of a grid.',
      'gap': 'Sets the space between rows and columns.'
    }
  },
  {
    title: 'JavaScript Terms',
    words: {
      'Closure': 'A function that remembers the variables of the scope where it was created.',
      'Promise': 'An object representing a value that will be available later.',
      'JSON': 'A text format for exchanging structured data.',
      'Event listener': 'A function that runs when a given event happens.',
      'Array': 'An ordered list of values.'
    }
  }
];
