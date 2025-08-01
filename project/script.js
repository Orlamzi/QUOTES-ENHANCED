const quotes = [
    "You are your thoughts, your mindset; and sometimes your deeds, your age... Not your looks.",
    "The best revenge is massive success.",
    "Your own experience is your best teacher. Not really others'.",
    "Never complain about a path you refused to leave.",
    "Energy doesn't lie. Protect your vibe.",
    "You become what you repeatedly do.",
    "If someone walks away from you because they've had enough of your nonsense, it means they've stopped tolerating it.",
    "People who tolerate nonsense tend to attract more of it.",
    "History doesn't equal destiny.",
    "Just because they were there at the beginning doesn't mean they're meant for the rest of the journey.",
    "Growth means knowing when it's time to stop forcing what's no longer flowing.",
    "Let it go and let peace in...",
    "Stay sharp, cut ties clean, and move with purpose.",
    "Success isn't just about good planning - sometimes luck plays a bigger role than we think.",
    "Bad deeds usually don't end well for those who do them.",
    "Every lesson comes at a price.",
    "Growth is always better than nostalgia.",
    "Stay real, protect your peace, and keep moving. No dead weight in the next chapter.",
    "The only impossible journey is the one you never begin.",
    "Your current situation is not your final destination.",
    "Don't let yesterday take up too much of today."
];

const quoteText = document.getElementById('quote');
const button = document.getElementById('new-quote');

function onClick() {
    // Add loading effect
    quoteText.classList.add('quote-loading');
    
    setTimeout(() => {
        const randomIndex = Math.floor(Math.random() * quotes.length);
        quoteText.textContent = quotes[randomIndex];
        quoteText.classList.remove('quote-loading');
    }, 300);
}

button.addEventListener('click', onClick);
