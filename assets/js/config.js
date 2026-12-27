/* ============================================================================
   EVERYTHING YOU MIGHT WANT TO CHANGE LIVES IN THIS FILE.

   SWAPPING THE PHOTOS
   -------------------
   Put your own pictures in  assets/img/  and point the paths below at them.
   The five slots are:

     charm1  - heart charm on the letter      (square works best)
     charm2  - heart charm on the letter      (square works best)
     wall[0] - left polaroid                  (square or 4:5)
     wall[1] - middle polaroid                (square or 4:5)
     wall[2] - right polaroid                 (square or 4:5)

   A .jpg works exactly like a .webp, just change the path:
       src: 'assets/img/our-photo-1.jpg'

   Keep pictures under about 300 KB each so the page opens fast on a phone.
   The captions under each photo are in this file too.
   ========================================================================== */

window.CONFIG = {

  site: {
    title: 'for you'
  },

  photos: {
    charm1: {
      src: 'assets/img/p1.webp',
      alt: 'Two friends walking down a street, seen from behind',
      caption: 'Us, being us.'
    },
    charm2: {
      src: 'assets/img/p2.webp',
      alt: 'Two hands sharing snacks over a table',
      caption: 'This one always makes me smile.'
    },
    wall: [
      {
        src: 'assets/img/p3.webp',
        alt: 'Two friends on a rooftop at dusk, seen from behind',
        caption: 'That day we did nothing and it was perfect.'
      },
      {
        src: 'assets/img/p4.webp',
        alt: 'Two friends hugging at an airport, seen from behind',
        caption: 'Still my favourite kind of chaos.'
      },
      {
        src: 'assets/img/p5.webp',
        alt: 'A figure in a winter coat walking a snowy street, seen from behind',
        caption: 'Different countries, same friendship.'
      }
    ]
  },

  screens: {
    opener: {
      heading: 'SUN NA!',
      line1: 'I made something for you',
      line2: 'do you want to see?',
      yes: 'Yes',
      no: 'No'
    },
    no: {
      heading: 'ACHA?!',
      line: 'Wrong button. You came all this way, you are seeing it.',
      button: 'okay, take me back'
    },
    yes: {
      heading: "THAT'S MY GIRL",
      line: 'okay. come here.',
      button: 'show me'
    },
    greet: {
      heading: 'THREE MONTHS IN',
      line1: 'new country. new cold. same you.',
      line2: 'and I am still here, being annoying.',
      button: 'next'
    },
    envelope: {
      heading: 'A LETTER',
      line: 'written for the girl who left',
      button: 'tap to open'
    },
    letter1: {
      button: 'keep reading'
    },
    letter2: {
      button: 'one more thing'
    },
    wall: {
      heading: 'LOOK AT US',
      button: 'next'
    },
    gift: {
      heading: "HERE'S A SURPRISE",
      line: 'go on, open it',
      button: 'open it'
    },
    quiz: {
      heading: 'QUICK CHECK',
      question: 'Three months in Canada. Someone bumps into you on the street. What do you say?',
      answer: 'Yep. It is over. You are Canadian now. Send the passport back and get on a flight home.',
      ask: 'obviously, sorry',
      next: 'okay okay, next'
    },
    prank: {
      label: "don't touch",
      reply: "I knew it. You never listen. 😂 That's exactly why I miss you."
    },
    close: {
      heading: 'GO BE GREAT',
      line1: 'I will keep the chai hot and your seat empty.',
      line2: 'Thousands of kilometres. Barely anything, really.',
      signature: '- always, from home',
      button: 'start again'
    }
  },

  /* The letter, in his words. Blank lines between paragraphs are ignored;
     each line below is its own paragraph. */
  letter: {
    paragraphs: [
      'Hey!',
      "It's been around three months since you started your new journey in Canada.",
      "I hope you're enjoying your new life, meeting amazing people, exploring new places and achieving everything you've dreamed of.",
      'I genuinely hope this new chapter brings you endless happiness and success.',
      'But you know what? Things are a little different here without you.',
      'I miss those random conversations, silly moments, laughter and all the memories we made.',
      'No matter how far Canada is, some friendships never become distant.',
      'Keep growing, keep smiling and never forget your people back home.',
      "And please don't become too Canadian and forget us! 😂❤️",
      'Miss you!'
    ],
    signature: '- always, from home',
    /* Which paragraphs go on the first letter screen and which on the second. */
    splitAt: 5
  }
};
