const quotes = [
  "Believe you can and you're halfway there.",
  "Do what you can, with what you have, where you are.",
  "Success is not final, failure is not fatal.",
  "Happiness depends upon ourselves.",
  "Dream big and dare to fail.",

  "Push yourself, because no one else is going to do it for you.",
  "Great things never come from comfort zones.",
  "Don’t stop when you’re tired. Stop when you’re done.",
  "Wake up with determination. Go to bed with satisfaction.",
  "Do something today that your future self will thank you for.",

  "Little things make big days.",
  "It’s going to be hard, but hard does not mean impossible.",
  "Don’t wait for opportunity. Create it.",
  "Sometimes we’re tested not to show our weaknesses, but to discover our strengths.",
  "The key to success is to focus on goals, not obstacles.",

  "Dream it. Wish it. Do it.",
  "Stay positive, work hard, make it happen.",
  "Don’t limit your challenges. Challenge your limits.",
  "Success doesn’t just find you. You have to go out and get it.",
  "The harder you work for something, the greater you’ll feel when you achieve it.",

  "Dream bigger. Do bigger.",
  "Don’t stop until you’re proud.",
  "Work hard in silence, let success make the noise.",
  "Don’t wish for it. Work for it.",
  "Stay focused and never give up.",

  "Doubt kills more dreams than failure ever will.",
  "Failure is the opportunity to begin again more intelligently.",
  "Opportunities don't happen. You create them.",
  "Try not to become a person of success, but rather a person of value.",
  "Everything you’ve ever wanted is on the other side of fear.",

  "Hardships often prepare ordinary people for an extraordinary destiny.",
  "Don’t watch the clock; do what it does. Keep going.",
  "Start where you are. Use what you have. Do what you can.",
  "Act as if what you do makes a difference. It does.",
  "Quality is not an act, it is a habit.",

  "Well done is better than well said.",
  "If you can dream it, you can do it.",
  "Everything has beauty, but not everyone sees it.",
  "Turn your wounds into wisdom.",
  "The purpose of our lives is to be happy.",

  "Life is what happens when you're busy making other plans.",
  "Get busy living or get busy dying.",
  "You only live once, but if you do it right, once is enough.",
  "In the end, we only regret the chances we didn’t take.",
  "Be yourself; everyone else is already taken.",

  "Be the change that you wish to see in the world.",
  "If opportunity doesn’t knock, build a door.",
  "What we think, we become.",
  "Happiness is not by chance, but by choice.",
  "Do what you love and the money will follow.",

  "Success usually comes to those who are too busy to be looking for it.",
  "Don’t be afraid to give up the good to go for the great."
];

console.log(quotes[ Math.floor(Math.random() * 50)]);


let button = document.querySelector('#button')
let result = document.querySelector('#result')

button.addEventListener('click',()=>{
   
    result.textContent = quotes[ Math.floor(Math.random() * 50)]
})

