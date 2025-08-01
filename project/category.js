const quotesByCategory = {
    motivation: [
      "Discipline weighs ounces, regret weighs tons.",
      "Some days you win. Other days you learn.",
      "You become what you repeatedly do.",
      "The only impossible journey is the one you never begin.",
      "Your current situation is not your final destination.",
      "Success isn't just about good planning - sometimes luck plays a bigger role than we think."
    ],
    love: [
      "Real love stays even when no one else does.",
      "Love doesn't find you. You create it with effort.",
      "Energy doesn't lie. Protect your vibe.",
      "People who tolerate nonsense tend to attract more of it."
    ],
    pain: [
      "Pain is a reminder that you're still alive... Use it!",
      "Even scars have stories worth telling.",
      "Growth means knowing when it's time to stop forcing what's no longer flowing.",
      "Every lesson comes at a price.",
      "Growth is always better than nostalgia.",
      "Don't let yesterday take up too much of today."
    ],
    hustle: [
      "Hustle in silence, let success make the noise.",
      "Work until your signature becomes an autograph.",
      "The best revenge is massive success.",
      "Stay sharp, cut ties clean, and move with purpose.",
      "Stay real, protect your peace, and keep moving. No dead weight in the next chapter.",
      "History doesn't equal destiny."
    ]
  };
  
  const categorySelect = document.getElementById("categorySelect");
  const quoteList = document.getElementById("quoteList");
  
  function displayQuotes(category) {
    // Add loading effect
    quoteList.style.opacity = '0.5';
    
    setTimeout(() => {
    quoteList.innerHTML = "";
    quotesByCategory[category].forEach((q) => {
      const p = document.createElement("p");
      p.textContent = `"${q}"`;
      quoteList.appendChild(p);
    });
      quoteList.style.opacity = '1';
    }, 200);
  }
  
  // Load default category
  displayQuotes(categorySelect.value);
  
  categorySelect.addEventListener("change", (e) => {
    displayQuotes(e.target.value);
  });