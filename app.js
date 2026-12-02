// Shared JavaScript for navigation, theme, scenarios, search, quiz and feedback.
document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
    });
  }

  const themeButton = document.querySelector(".theme-toggle");
  const savedTheme = localStorage.getItem("de-theme");
  if (savedTheme === "dark") document.body.classList.add("dark");
  if (themeButton) themeButton.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    localStorage.setItem("de-theme", document.body.classList.contains("dark") ? "dark" : "light");
  });

  // Guideline search: filters the six allocated-topic learning sections.
  const search = document.getElementById("ruleSearch");
  if (search) {
    const cards = [...document.querySelectorAll(".rule-card")];
    const count = document.getElementById("ruleCount");
    search.addEventListener("input", () => {
      const term = search.value.trim().toLowerCase();
      let visible = 0;
      cards.forEach(card => {
        const match = (card.innerText + " " + card.dataset.search).toLowerCase().includes(term);
        card.hidden = !match;
        if (match) visible++;
      });
      count.textContent = `${visible} guideline${visible === 1 ? "" : "s"}`;
    });
  }

  // Scenario activity with immediate explanatory feedback.
  const scenarios = [
    {tag:"CLASS GROUP CHAT",title:"A classmate shares a confusing message in the group.",text:"You are not sure what they mean. What is the best response?",options:["Reply with a sarcastic comment so everyone laughs.","Ask politely what they meant.","Take a screenshot and share it elsewhere."],correct:1,why:"A polite clarification avoids assumptions and keeps the group respectful."},
    {tag:"PRIVACY & CONSENT",title:"Your friend sends you a personal photo.",text:"Someone asks you to post it on your public story. What should you do?",options:["Post it because your friend sent it to you.","Ask your friend for clear permission first.","Post it but do not mention their name."],correct:1,why:"Receiving a photo does not mean you have permission to publish it. Ask first."},
    {tag:"VERIFY BEFORE SHARING",title:"A message claims that an important campus announcement is true.",text:"It is being forwarded widely, but there is no official source attached. What should you do?",options:["Check the official notice or a reliable source before forwarding.","Forward it quickly so everyone knows.","Add “I think this is true” and forward it."],correct:0,why:"Popularity is not proof. Verify the original source and date before sharing."},
    {tag:"RESPECTFUL DISAGREEMENT",title:"A person disagrees with your comment online.",text:"How can you respond constructively?",options:["Attack their character.","Keep sending messages until they agree.","Explain your point calmly and accept that views may differ."],correct:2,why:"A respectful discussion focuses on ideas, not personal attacks."}
  ];
  const panel = document.getElementById("scenarioPanel");
  if (panel) {
    let current = 0, answered = false;
    const title = document.getElementById("scenarioTitle"), desc = document.getElementById("scenarioText");
    const options = document.getElementById("scenarioOptions"), feedback = document.getElementById("scenarioFeedback");
    const next = document.getElementById("nextScenario"), step = document.getElementById("scenarioStep"), bar = document.getElementById("scenarioProgress");
    function render() {
      const s = scenarios[current]; answered = false;
      step.textContent = `Scenario ${current + 1} of ${scenarios.length}`;
      bar.style.width = `${((current + 1) / scenarios.length) * 100}%`;
      panel.querySelector(".scenario-tag").textContent = s.tag;
      title.textContent = s.title; desc.textContent = s.text;
      options.innerHTML = "";
      s.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.type = "button"; button.className = "scenario-option"; button.textContent = `${String.fromCharCode(65 + index)}. ${option}`;
        button.addEventListener("click", () => {
          if (answered) return;
          answered = true;
          [...options.children].forEach((b, i) => { b.disabled = true; if (i === s.correct) b.classList.add("selected"); });
          const right = index === s.correct;
          feedback.hidden = false; feedback.className = `scenario-feedback${right ? "" : " incorrect"}`;
          feedback.textContent = `${right ? "Good choice! " : "Not quite. "} ${s.why}`;
          next.disabled = false;
        });
        options.appendChild(button);
      });
      feedback.hidden = true; next.disabled = true;
      next.textContent = current === scenarios.length - 1 ? "Finish activity ✓" : "Next scenario →";
    }
    next.addEventListener("click", () => {
      if (!answered) return;
      if (current < scenarios.length - 1) { current++; render(); }
      else { title.textContent = "You completed all four scenarios."; desc.textContent = "Keep applying these habits in your everyday online conversations."; options.innerHTML = ""; feedback.hidden = false; feedback.className = "scenario-feedback"; feedback.textContent = "Activity complete. You can restart to practise again."; next.disabled = true; step.textContent = "Completed"; }
    });
    document.getElementById("restartScenarios").addEventListener("click", () => { current = 0; render(); });
    render();
  }

  // Quiz: required-answer validation, scoring and DOM result update.
  const quiz = document.getElementById("quizForm");
  if (quiz) quiz.addEventListener("submit", event => {
    event.preventDefault();
    const answers = {q1:"b",q2:"c",q3:"a",q4:"c",q5:"b"};
    let score = 0, unanswered = [];
    Object.keys(answers).forEach(name => {
      const selected = quiz.querySelector(`input[name="${name}"]:checked`);
      if (!selected) unanswered.push(name);
      else if (selected.value === answers[name]) score++;
    });
    const result = document.getElementById("quizResult");
    result.hidden = false;
    if (unanswered.length) {
      result.innerHTML = `<strong>Please answer all five questions.</strong><p>${unanswered.length} question(s) still need an answer.</p>`;
      result.scrollIntoView({behavior:"smooth",block:"center"});
      return;
    }
    const message = score === 5 ? "Excellent work! You understand the key principles." : score >= 3 ? "Good effort. Review the guidelines to strengthen your understanding." : "Keep learning. Revisit the guidelines and try again.";
    result.innerHTML = `<h2>Your score: ${score}/5</h2><p>${message}</p><button type="button" class="reset-link" id="retryQuiz">Try again</button>`;
    document.getElementById("retryQuiz").addEventListener("click", () => { quiz.reset(); result.hidden = true; });
    result.scrollIntoView({behavior:"smooth",block:"center"});
  });

  // Client-side form validation and local-only demo storage.
  const feedbackForm = document.getElementById("feedbackForm");
  if (feedbackForm) feedbackForm.addEventListener("submit", event => {
    event.preventDefault();
    const name = document.getElementById("studentName"), email = document.getElementById("studentEmail");
    const rating = document.getElementById("rating"), message = document.getElementById("message");
    const error = document.getElementById("formError"), success = document.getElementById("feedbackSuccess");
    error.textContent = ""; success.hidden = true;
    if (name.value.trim().length < 2) error.textContent = "Please enter a name with at least 2 characters.";
    else if (!email.validity.valid || !email.value.trim()) error.textContent = "Please enter a valid email address.";
    else if (!rating.value) error.textContent = "Please select a usefulness rating.";
    else if (message.value.trim().length < 10) error.textContent = "Please write at least 10 characters of feedback.";
    else {
      const entry = {name:name.value.trim(),email:email.value.trim(),rating:rating.value,message:message.value.trim(),savedAt:new Date().toISOString()};
      const saved = JSON.parse(localStorage.getItem("de-feedback") || "[]");
      saved.push(entry); localStorage.setItem("de-feedback", JSON.stringify(saved));
      feedbackForm.reset(); success.hidden = false;
      success.textContent = "Thank you! Your feedback has been saved in this browser for the demonstration.";
    }
  });
});