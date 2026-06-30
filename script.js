

  /* ---------------- Question bank ---------------- */
  const QUESTION_BANK = {
    science: {
      label: "Science",
      easy: [
        { q: "What gas do plants absorb from the air for photosynthesis?", options: ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"], answer: 1 },
        { q: "What is the boiling point of water at sea level (°C)?", options: ["90", "100", "110", "120"], answer: 1 },
        { q: "Which organ pumps blood through the human body?", options: ["Liver", "Lungs", "Heart", "Kidney"], answer: 2 },
        { q: "What force pulls objects toward the Earth?", options: ["Magnetism", "Friction", "Gravity", "Tension"], answer: 2 },
        { q: "Which planet is known as the Red Planet?", options: ["Venus", "Mars", "Jupiter", "Saturn"], answer: 1 },
        { q: "What is the chemical symbol for water?", options: ["H2O", "CO2", "O2", "NaCl"], answer: 0 },
        { q: "Which sense organ is used to see?", options: ["Ear", "Eye", "Nose", "Tongue"], answer: 1 },
      ],
      medium: [
        { q: "What is the powerhouse of the cell?", options: ["Nucleus", "Ribosome", "Mitochondria", "Golgi body"], answer: 2 },
        { q: "Which gas makes up about 78% of Earth's atmosphere?", options: ["Oxygen", "Nitrogen", "Argon", "Carbon dioxide"], answer: 1 },
        { q: "What is the SI unit of electric current?", options: ["Volt", "Ohm", "Ampere", "Watt"], answer: 2 },
        { q: "Which blood cells help fight infection?", options: ["Red blood cells", "White blood cells", "Platelets", "Plasma"], answer: 1 },
        { q: "What type of energy is stored in a stretched rubber band?", options: ["Kinetic", "Potential", "Thermal", "Chemical"], answer: 1 },
        { q: "Which element has the atomic number 1?", options: ["Helium", "Hydrogen", "Lithium", "Carbon"], answer: 1 },
        { q: "What is the process by which plants lose water vapor?", options: ["Respiration", "Transpiration", "Photosynthesis", "Germination"], answer: 1 },
      ],
      hard: [
        { q: "Which law states that for every action there is an equal and opposite reaction?", options: ["Newton's First Law", "Newton's Second Law", "Newton's Third Law", "Law of Gravitation"], answer: 2 },
        { q: "What particle has no electric charge and resides in the nucleus?", options: ["Proton", "Electron", "Neutron", "Positron"], answer: 2 },
        { q: "Which hormone regulates blood sugar levels?", options: ["Adrenaline", "Insulin", "Thyroxine", "Estrogen"], answer: 1 },
        { q: "What is the speed of light in a vacuum (approx.)?", options: ["3 x 10^5 m/s", "3 x 10^8 m/s", "3 x 10^6 m/s", "3 x 10^4 m/s"], answer: 1 },
        { q: "Which scientist proposed the theory of general relativity?", options: ["Isaac Newton", "Niels Bohr", "Albert Einstein", "Max Planck"], answer: 2 },
        { q: "What is the pH value of a neutral solution?", options: ["0", "7", "14", "10"], answer: 1 },
      ],
    },
    mathematics: {
      label: "Mathematics",
      easy: [
        { q: "What is 7 x 8?", options: ["54", "56", "64", "48"], answer: 1 },
        { q: "What is the square root of 81?", options: ["8", "9", "7", "11"], answer: 1 },
        { q: "What is 15% of 200?", options: ["20", "25", "30", "35"], answer: 2 },
        { q: "How many sides does a hexagon have?", options: ["5", "6", "7", "8"], answer: 1 },
        { q: "What is the value of pi rounded to two decimals?", options: ["3.12", "3.14", "3.16", "3.18"], answer: 1 },
        { q: "What is 100 divided by 4?", options: ["20", "25", "30", "40"], answer: 1 },
        { q: "What is the sum of angles in a triangle?", options: ["90°", "180°", "270°", "360°"], answer: 1 },
      ],
      medium: [
        { q: "Solve for x: 2x + 5 = 17", options: ["5", "6", "7", "8"], answer: 1 },
        { q: "What is the area of a circle with radius 7 (use π≈22/7)?", options: ["154", "144", "164", "174"], answer: 0 },
        { q: "What is the next number in 2, 4, 8, 16, ...?", options: ["18", "24", "32", "20"], answer: 2 },
        { q: "What is the LCM of 4 and 6?", options: ["8", "10", "12", "24"], answer: 2 },
        { q: "What is the value of 3^4?", options: ["12", "64", "81", "243"], answer: 2 },
        { q: "If a triangle has sides 3,4,5 what type is it?", options: ["Equilateral", "Isosceles", "Right-angled", "Obtuse"], answer: 2 },
        { q: "What is the median of 3, 7, 9, 15, 21?", options: ["7", "9", "15", "11"], answer: 1 },
      ],
      hard: [
        { q: "What is the derivative of x²?", options: ["x", "2x", "x²", "2"], answer: 1 },
        { q: "What is the value of log₁₀(1000)?", options: ["2", "3", "4", "10"], answer: 1 },
        { q: "How many ways can 5 people be arranged in a row?", options: ["60", "100", "120", "150"], answer: 2 },
        { q: "What is the determinant of a 2x2 identity matrix?", options: ["0", "1", "2", "-1"], answer: 1 },
        { q: "Solve: if sin(θ) = 1, what is θ (in degrees, 0–360)?", options: ["0°", "90°", "180°", "270°"], answer: 1 },
        { q: "What is the sum of the first 10 natural numbers?", options: ["45", "50", "55", "60"], answer: 2 },
      ],
    },
    history: {
      label: "History",
      easy: [
        { q: "Who is known as the Father of the Nation in India?", options: ["Jawaharlal Nehru", "Mahatma Gandhi", "Subhas Chandra Bose", "B.R. Ambedkar"], answer: 1 },
        { q: "In which year did World War II end?", options: ["1943", "1945", "1947", "1950"], answer: 1 },
        { q: "Which ancient civilization built the pyramids of Giza?", options: ["Roman", "Greek", "Egyptian", "Persian"], answer: 2 },
        { q: "Who was the first President of the United States?", options: ["Abraham Lincoln", "George Washington", "Thomas Jefferson", "John Adams"], answer: 1 },
        { q: "India gained independence in which year?", options: ["1942", "1945", "1947", "1950"], answer: 2 },
        { q: "Which empire was ruled by Julius Caesar?", options: ["Greek Empire", "Roman Empire", "Ottoman Empire", "Persian Empire"], answer: 1 },
      ],
      medium: [
        { q: "The French Revolution began in which year?", options: ["1789", "1799", "1804", "1776"], answer: 0 },
        { q: "Who wrote the Indian Constitution's draft as chairman of the drafting committee?", options: ["Jawaharlal Nehru", "B.R. Ambedkar", "Sardar Patel", "Rajendra Prasad"], answer: 1 },
        { q: "The Renaissance began in which country?", options: ["France", "England", "Italy", "Spain"], answer: 2 },
        { q: "Which war was fought between 1914 and 1918?", options: ["World War II", "World War I", "Cold War", "Korean War"], answer: 1 },
        { q: "Who was the first woman Prime Minister of India?", options: ["Sonia Gandhi", "Indira Gandhi", "Pratibha Patil", "Sushma Swaraj"], answer: 1 },
        { q: "The Berlin Wall fell in which year?", options: ["1985", "1989", "1991", "1995"], answer: 1 },
      ],
      hard: [
        { q: "Which treaty officially ended World War I?", options: ["Treaty of Versailles", "Treaty of Paris", "Treaty of Vienna", "Treaty of Rome"], answer: 0 },
        { q: "Who was the last Mughal emperor of India?", options: ["Akbar", "Aurangzeb", "Bahadur Shah Zafar", "Shah Jahan"], answer: 2 },
        { q: "The Magna Carta was signed in which year?", options: ["1066", "1215", "1492", "1605"], answer: 1 },
        { q: "Which battle marked Napoleon's final defeat?", options: ["Battle of Trafalgar", "Battle of Waterloo", "Battle of Austerlitz", "Battle of Leipzig"], answer: 1 },
        { q: "Which dynasty built the Great Wall extensions most extensively?", options: ["Tang Dynasty", "Han Dynasty", "Ming Dynasty", "Qing Dynasty"], answer: 2 },
      ],
    },
    programming: {
      label: "Programming",
      easy: [
        { q: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Text Markup Language", "Hyperlink and Text Markup Language", "Home Tool Markup Language"], answer: 0 },
        { q: "Which symbol is used for single-line comments in JavaScript?", options: ["#", "//", "<!--", "**"], answer: 1 },
        { q: "Which data type represents true/false in most languages?", options: ["String", "Boolean", "Integer", "Float"], answer: 1 },
        { q: "What does CSS stand for?", options: ["Cascading Style Sheets", "Computer Style Sheets", "Creative Style System", "Cascading Sheet Style"], answer: 0 },
        { q: "Which keyword declares a variable in modern JavaScript?", options: ["var", "let", "int", "define"], answer: 1 },
        { q: "Which of these is a programming language?", options: ["HTTP", "Python", "HTML", "DNS"], answer: 1 },
      ],
      medium: [
        { q: "What is the time complexity of binary search?", options: ["O(n)", "O(log n)", "O(n²)", "O(1)"], answer: 1 },
        { q: "Which data structure uses LIFO order?", options: ["Queue", "Stack", "Array", "Linked List"], answer: 1 },
        { q: "What does 'API' stand for?", options: ["Application Programming Interface", "Applied Programming Instance", "Application Process Integration", "Advanced Programming Interface"], answer: 0 },
        { q: "Which JavaScript method converts a string to JSON object?", options: ["JSON.stringify()", "JSON.parse()", "String.parse()", "JSON.toObject()"], answer: 1 },
        { q: "What does SQL primarily manage?", options: ["Images", "Relational databases", "Networks", "Operating systems"], answer: 1 },
        { q: "Which HTTP method is used to retrieve data?", options: ["POST", "GET", "DELETE", "PUT"], answer: 1 },
      ],
      hard: [
        { q: "What is the time complexity of quicksort in the average case?", options: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"], answer: 1 },
        { q: "In OOP, what is 'encapsulation'?", options: ["Hiding internal state behind an interface", "Inheriting from multiple classes", "Overloading functions", "Compiling code faster"], answer: 0 },
        { q: "Which sorting algorithm has the best worst-case time complexity?", options: ["Bubble sort", "Merge sort", "Selection sort", "Insertion sort"], answer: 1 },
        { q: "What does 'recursion' require to avoid infinite looping?", options: ["A loop counter", "A base case", "A global variable", "A try-catch block"], answer: 1 },
        { q: "Which of these is NOT a NoSQL database?", options: ["MongoDB", "Redis", "PostgreSQL", "Cassandra"], answer: 2 },
      ],
    },
    gk: {
      label: "General Knowledge",
      easy: [
        { q: "Which is the largest ocean on Earth?", options: ["Atlantic", "Indian", "Arctic", "Pacific"], answer: 3 },
        { q: "How many continents are there on Earth?", options: ["5", "6", "7", "8"], answer: 2 },
        { q: "What is the national currency of Japan?", options: ["Won", "Yuan", "Yen", "Ringgit"], answer: 2 },
        { q: "Which is the tallest mountain in the world?", options: ["K2", "Kangchenjunga", "Mount Everest", "Lhotse"], answer: 2 },
        { q: "Which animal is known as the King of the Jungle?", options: ["Tiger", "Lion", "Elephant", "Leopard"], answer: 1 },
        { q: "Which country is known as the Land of the Rising Sun?", options: ["China", "Japan", "Thailand", "South Korea"], answer: 1 },
      ],
      medium: [
        { q: "Which is the longest river in the world?", options: ["Amazon", "Nile", "Yangtze", "Mississippi"], answer: 1 },
        { q: "Which country has the most natural lakes?", options: ["USA", "Russia", "Canada", "Finland"], answer: 2 },
        { q: "What is the capital city of Australia?", options: ["Sydney", "Melbourne", "Canberra", "Perth"], answer: 2 },
        { q: "Which organization is headquartered in Geneva and focuses on global health?", options: ["UNESCO", "WHO", "UNICEF", "WTO"], answer: 1 },
        { q: "What is the smallest country in the world by area?", options: ["Monaco", "San Marino", "Vatican City", "Liechtenstein"], answer: 2 },
        { q: "Which gas is most responsible for the greenhouse effect?", options: ["Oxygen", "Carbon dioxide", "Nitrogen", "Helium"], answer: 1 },
      ],
      hard: [
        { q: "Which currency union do most European Union countries share?", options: ["Pound Sterling", "Euro", "Franc", "Dollar"], answer: 1 },
        { q: "Which Indian state has the longest coastline?", options: ["Tamil Nadu", "Maharashtra", "Gujarat", "Kerala"], answer: 2 },
        { q: "What is the term for a government by the people through elected representatives?", options: ["Monarchy", "Democracy", "Autocracy", "Theocracy"], answer: 1 },
        { q: "Which international body awards the Nobel Peace Prize?", options: ["United Nations", "Norwegian Nobel Committee", "International Red Cross", "European Union"], answer: 1 },
        { q: "The Strait of Gibraltar connects which two bodies of water?", options: ["Pacific & Atlantic", "Atlantic & Mediterranean", "Red Sea & Indian Ocean", "Baltic & North Sea"], answer: 1 },
      ],
    },
  };

  /* ---------------- Storage helpers ---------------- */
  const STORE_HISTORY = "examhall_history_v1";
  const STORE_NAME = "examhall_player_name";
  const STORE_BOTS = "examhall_bots_v1";

  const Storage = {
    getHistory(){ try{ return JSON.parse(localStorage.getItem(STORE_HISTORY)) || []; }catch(e){ return []; } },
    saveAttempt(attempt){
      const h = Storage.getHistory();
      h.push(attempt);
      localStorage.setItem(STORE_HISTORY, JSON.stringify(h));
    },
    clearHistory(){ localStorage.removeItem(STORE_HISTORY); },
    getName(){ return localStorage.getItem(STORE_NAME) || ""; },
    setName(n){ localStorage.setItem(STORE_NAME, n); },
    getBots(){
      let bots = JSON.parse(localStorage.getItem(STORE_BOTS) || "null");
      if(!bots){
        const names = ["R. Iyer","S. Khan","P. Mehta","A. Singh","T. Roy","N. Verma","K. Das","J. Pillai","M. Reddy","D. Joshi"];
        bots = names.map(n => ({
          name: n,
          category: Object.keys(QUESTION_BANK)[Math.floor(Math.random()*Object.keys(QUESTION_BANK).length)],
          score: Math.round(55 + Math.random()*42),
          time: Math.round(8 + Math.random()*20),
        }));
        localStorage.setItem(STORE_BOTS, JSON.stringify(bots));
      }
      return bots;
    }
  };

  /* ---------------- App state ---------------- */
  let state = {};

  function resetState(){
    state = {
      category: null, difficulty: null, totalQuestions: 10, secondsPerQuestion: 30,
      questions: [], currentIndex: 0, answers: [], // {selected: idx|null, correct: idx, skipped: bool, timeTakenSec}
      timerInterval: null, timeLeft: 0, questionStartTs: 0,
    };
  }
  resetState();

  /* ---------------- Utilities ---------------- */
  function shuffle(arr){
    const a = arr.slice();
    for(let i=a.length-1;i>0;i--){
      const j = Math.floor(Math.random()*(i+1));
      [a[i],a[j]] = [a[j],a[i]];
    }
    return a;
  }

  function pickQuestions(category, difficulty, count){
    const pool = shuffle(QUESTION_BANK[category][difficulty]);
    const chosen = pool.slice(0, Math.min(count, pool.length));
    // if not enough in exact difficulty, top up from other difficulties of same category
    if(chosen.length < count){
      const others = Object.keys(QUESTION_BANK[category]).filter(k => k !== difficulty && k !== "label");
      for(const d of others){
        if(chosen.length >= count) break;
        const more = shuffle(QUESTION_BANK[category][d]);
        for(const m of more){
          if(chosen.length >= count) break;
          chosen.push(m);
        }
      }
    }
    // randomize option order per question, tracking correct index
    return chosen.map(orig => {
      const optIdx = orig.options.map((opt,i)=>({opt,i}));
      const shuffled = shuffle(optIdx);
      return {
        q: orig.q,
        options: shuffled.map(o=>o.opt),
        answer: shuffled.findIndex(o=>o.i === orig.answer),
      };
    });
  }

  function fmtSeconds(s){ return `${Math.round(s)}s`; }
  function fmtDate(ts){
    const d = new Date(ts);
    return d.toLocaleDateString(undefined,{day:"2-digit",month:"short"}) + " " + d.toLocaleTimeString(undefined,{hour:"2-digit",minute:"2-digit"});
  }

  /* ---------------- View routing ---------------- */
  function showView(name){
    document.querySelectorAll(".view").forEach(v=>v.classList.remove("active"));
    document.getElementById(`view-${name}`).classList.add("active");
    document.querySelectorAll(".nav-btn").forEach(b=>b.classList.toggle("active", b.dataset.view===name));
    if(name === "history") renderHistory();
    if(name === "leaderboard") renderLeaderboard();
  }

  document.getElementById("topnav").addEventListener("click",(e)=>{
    const btn = e.target.closest(".nav-btn");
    if(!btn) return;
    showView(btn.dataset.view);
  });

  /* ---------------- Setup form ---------------- */
  function buildCategoryChips(){
    const wrap = document.getElementById("category-chips");
    wrap.innerHTML = "";
    Object.entries(QUESTION_BANK).forEach(([key, val])=>{
      const b = document.createElement("button");
      b.type = "button"; b.className = "chip"; b.dataset.value = key; b.textContent = val.label;
      wrap.appendChild(b);
    });
  }
  buildCategoryChips();

  function setupChipGroup(containerId, onSelect){
    const wrap = document.getElementById(containerId);
    wrap.addEventListener("click",(e)=>{
      const chip = e.target.closest(".chip");
      if(!chip) return;
      wrap.querySelectorAll(".chip").forEach(c=>c.classList.remove("active"));
      chip.classList.add("active");
      onSelect(chip.dataset.value);
    });
  }
  setupChipGroup("category-chips", v => state.category = v);
  setupChipGroup("difficulty-chips", v => state.difficulty = v);
  setupChipGroup("count-chips", v => state.totalQuestions = parseInt(v,10));
  setupChipGroup("time-chips", v => state.secondsPerQuestion = parseInt(v,10));

  // preload name
  document.getElementById("player-name").value = Storage.getName();

  document.getElementById("setup-form").addEventListener("submit", (e)=>{
    e.preventDefault();
    const errorEl = document.getElementById("setup-error");
    const name = document.getElementById("player-name").value.trim();
    if(!name){ errorEl.textContent = "Please enter your name to begin."; return; }
    if(!state.category){ errorEl.textContent = "Please choose a subject."; return; }
    if(!state.difficulty){ errorEl.textContent = "Please choose a difficulty."; return; }
    errorEl.textContent = "";
    Storage.setName(name);
    startQuiz();
  });

  /* ---------------- Quiz engine ---------------- */
  function startQuiz(){
    state.questions = pickQuestions(state.category, state.difficulty, state.totalQuestions);
    state.currentIndex = 0;
    state.answers = state.questions.map(()=>({selected:null, skipped:false, timeTakenSec:0}));

    document.getElementById("quiz-category-tag").textContent = QUESTION_BANK[state.category].label;
    document.getElementById("quiz-difficulty-tag").textContent = state.difficulty[0].toUpperCase()+state.difficulty.slice(1);

    buildBubbles();
    showView("quiz");
    renderQuestion();
  }

  function buildBubbles(){
    const wrap = document.getElementById("bubbles");
    wrap.innerHTML = "";
    state.questions.forEach((_, i)=>{
      const b = document.createElement("div");
      b.className = "bubble";
      b.textContent = i+1;
      b.id = `bubble-${i}`;
      wrap.appendChild(b);
    });
    updateBubbles();
  }

  function updateBubbles(){
    state.questions.forEach((_, i)=>{
      const b = document.getElementById(`bubble-${i}`);
      b.classList.remove("done","skip","current");
      const a = state.answers[i];
      if(i === state.currentIndex) b.classList.add("current");
      else if(a.skipped) b.classList.add("skip");
      else if(a.selected !== null) b.classList.add("done");
    });
  }

  function renderQuestion(){
    clearInterval(state.timerInterval);
    const idx = state.currentIndex;
    const q = state.questions[idx];
    const a = state.answers[idx];

    document.getElementById("q-counter").textContent = `Question ${idx+1} of ${state.questions.length}`;
    document.getElementById("q-text").textContent = q.q;
    document.getElementById("progress-fill").style.width = `${(idx/state.questions.length)*100}%`;

    const optsWrap = document.getElementById("options");
    optsWrap.innerHTML = "";
    const letters = ["A","B","C","D","E","F"];
    q.options.forEach((opt, i)=>{
      const b = document.createElement("button");
      b.type = "button"; b.className = "option";
      b.innerHTML = `<span class="opt-letter">${letters[i]}</span><span>${opt}</span>`;
      b.addEventListener("click", ()=> selectOption(i));
      optsWrap.appendChild(b);
    });

    document.getElementById("next-btn").disabled = true;
    document.getElementById("next-btn").textContent = idx === state.questions.length-1 ? "Finish & submit \u2192" : "Next question \u2192";

    // if previously answered (navigating back not supported, but defensive)
    if(a.selected !== null) reflectSelection();

    updateBubbles();
    startTimer();
  }

  function startTimer(){
    const total = state.secondsPerQuestion;
    state.timeLeft = total;
    state.questionStartTs = Date.now();
    const ring = document.getElementById("timer-ring-fg");
    const circumference = 100.5;
    ring.style.strokeDasharray = circumference;
    updateTimerDisplay(total, total);

    state.timerInterval = setInterval(()=>{
      state.timeLeft -= 1;
      updateTimerDisplay(state.timeLeft, total);
      if(state.timeLeft <= 0){
        clearInterval(state.timerInterval);
        handleTimeUp();
      }
    }, 1000);
  }

  function updateTimerDisplay(left, total){
    document.getElementById("timer-num").textContent = Math.max(left,0);
    const ring = document.getElementById("timer-ring-fg");
    const circumference = 100.5;
    const offset = circumference * (1 - Math.max(left,0)/total);
    ring.style.strokeDashoffset = offset;
    const timerBox = document.getElementById("timer");
    timerBox.classList.toggle("urgent", left <= Math.ceil(total*0.2));
  }

  function selectOption(i){
    const idx = state.currentIndex;
    if(state.answers[idx].locked) return;
    state.answers[idx].selected = i;
    state.answers[idx].skipped = false;
    reflectSelection();
    document.getElementById("next-btn").disabled = false;
    updateBubbles();
  }

  function reflectSelection(){
    const idx = state.currentIndex;
    const sel = state.answers[idx].selected;
    document.querySelectorAll("#options .option").forEach((el,i)=>{
      el.classList.toggle("selected", i===sel);
    });
  }

  function handleTimeUp(){
    const idx = state.currentIndex;
    if(state.answers[idx].selected === null){
      state.answers[idx].skipped = true;
    }
    finalizeQuestionTiming();
    goNext(true);
  }

  function finalizeQuestionTiming(){
    const idx = state.currentIndex;
    const elapsed = (Date.now() - state.questionStartTs)/1000;
    state.answers[idx].timeTakenSec = Math.min(elapsed, state.secondsPerQuestion);
  }

  document.getElementById("skip-btn").addEventListener("click", ()=>{
    const idx = state.currentIndex;
    state.answers[idx].selected = null;
    state.answers[idx].skipped = true;
    finalizeQuestionTiming();
    goNext(true);
  });

  document.getElementById("next-btn").addEventListener("click", ()=>{
    finalizeQuestionTiming();
    goNext(false);
  });

  document.getElementById("submit-early").addEventListener("click", ()=>{
    if(!confirm("Submit the paper now? Unanswered questions will be marked as skipped.")) return;
    // mark remaining as skipped
    for(let i = state.currentIndex; i < state.answers.length; i++){
      if(state.answers[i].selected === null) state.answers[i].skipped = true;
    }
    finishQuiz();
  });

  function goNext(auto){
    clearInterval(state.timerInterval);
    if(state.currentIndex < state.questions.length - 1){
      state.currentIndex += 1;
      renderQuestion();
    } else {
      finishQuiz();
    }
  }

  /* ---------------- Scoring & results ---------------- */
  function finishQuiz(){
    clearInterval(state.timerInterval);
    let correct=0, wrong=0, skipped=0, totalTime=0;
    state.answers.forEach((a, i)=>{
      const q = state.questions[i];
      if(a.skipped || a.selected === null){ skipped++; }
      else if(a.selected === q.answer){ correct++; }
      else { wrong++; }
      totalTime += a.timeTakenSec || 0;
    });
    const total = state.questions.length;
    const pct = Math.round((correct/total)*100);
    const avgTime = totalTime/total;

    const attempt = {
      id: Date.now(),
      name: Storage.getName(),
      category: state.category,
      categoryLabel: QUESTION_BANK[state.category].label,
      difficulty: state.difficulty,
      total, correct, wrong, skipped,
      pct, avgTime,
      totalTimeSec: totalTime,
      date: Date.now(),
      questions: state.questions.map((q,i)=>({
        q: q.q, options: q.options, correctIdx: q.answer,
        selectedIdx: state.answers[i].selected, skipped: state.answers[i].skipped,
      })),
    };
    Storage.saveAttempt(attempt);
    renderResults(attempt);
    showView("results");
  }

  function renderResults(attempt){
    document.getElementById("score-pct").textContent = `${attempt.pct}%`;
    const ring = document.getElementById("score-ring-fg");
    const circumference = 327;
    ring.style.strokeDasharray = circumference;
    requestAnimationFrame(()=>{
      ring.style.strokeDashoffset = circumference * (1 - attempt.pct/100);
    });
    ring.style.stroke = attempt.pct >= 70 ? "var(--teal)" : attempt.pct >= 40 ? "var(--amber)" : "var(--red)";

    const headline = attempt.pct >= 80 ? "Excellent paper. Outstanding work."
      : attempt.pct >= 60 ? "Solid attempt — a little more practice and you'll be there."
      : attempt.pct >= 40 ? "Decent start. Review the misses below."
      : "Tough paper — the review below shows exactly where to focus.";
    document.getElementById("result-headline").textContent = headline;

    document.getElementById("stat-correct").textContent = attempt.correct;
    document.getElementById("stat-wrong").textContent = attempt.wrong;
    document.getElementById("stat-skipped").textContent = attempt.skipped;
    document.getElementById("stat-time").textContent = fmtSeconds(attempt.avgTime);

    const list = document.getElementById("review-list");
    list.innerHTML = "";
    const letters = ["A","B","C","D","E","F"];
    attempt.questions.forEach((item, i)=>{
      const div = document.createElement("div");
      const status = item.skipped ? "is-skipped" : (item.selectedIdx===item.correctIdx ? "is-correct" : "is-wrong");
      div.className = `review-item ${status}`;
      const statusLabel = item.skipped ? "Skipped" : (item.selectedIdx===item.correctIdx ? "Correct" : "Incorrect");
      const yourAns = item.skipped || item.selectedIdx===null ? "No answer" : `${letters[item.selectedIdx]}. ${item.options[item.selectedIdx]}`;
      const correctAns = `${letters[item.correctIdx]}. ${item.options[item.correctIdx]}`;
      div.innerHTML = `
        <div class="review-head">
          <span class="review-q">${i+1}. ${item.q}</span>
          <span class="review-status">${statusLabel}</span>
        </div>
        <div class="review-answers">
          <span>Your answer: <b>${yourAns}</b></span>
          ${status !== "is-correct" ? `<span>Correct answer: <b>${correctAns}</b></span>` : ``}
        </div>`;
      list.appendChild(div);
    });
  }

  document.getElementById("retake-btn").addEventListener("click", ()=>{
    resetState();
    document.getElementById("player-name").value = Storage.getName();
    document.querySelectorAll(".chip-row .chip").forEach(c=>c.classList.remove("active"));
    document.getElementById("setup-error").textContent = "";
    showView("home");
  });
  document.getElementById("view-history-btn").addEventListener("click", ()=> showView("history"));

  /* ---------------- History & analytics ---------------- */
  function renderHistory(){
    const history = Storage.getHistory();
    const tbody = document.getElementById("history-tbody");
    tbody.innerHTML = "";
    document.getElementById("history-empty").style.display = history.length ? "none" : "block";

    history.slice().reverse().forEach(att=>{
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${fmtDate(att.date)}</td>
        <td>${att.categoryLabel}</td>
        <td>${att.difficulty[0].toUpperCase()+att.difficulty.slice(1)}</td>
        <td class="score-cell">${att.pct}%</td>
        <td>${att.correct}/${att.total}</td>
        <td>${fmtSeconds(att.totalTimeSec)}</td>
        <td><button data-id="${att.id}" class="view-attempt-btn">Review</button></td>`;
      tbody.appendChild(tr);
    });

    tbody.querySelectorAll(".view-attempt-btn").forEach(btn=>{
      btn.addEventListener("click", ()=>{
        const att = history.find(a=>a.id === parseInt(btn.dataset.id,10));
        if(att){ renderResults(att); showView("results"); }
      });
    });

    drawTrendChart(history);
    drawSubjectChart(history);
  }

  document.getElementById("clear-history-btn").addEventListener("click", ()=>{
    if(!confirm("Clear all locally stored result history? This cannot be undone.")) return;
    Storage.clearHistory();
    renderHistory();
  });

  function setCardEmpty(cardId, isEmpty){
    document.getElementById(cardId).closest(".card").classList.toggle("empty", isEmpty);
  }

  function drawTrendChart(history){
    setCardEmpty("chart-trend", history.length === 0);
    if(history.length === 0) return;
    const canvas = document.getElementById("chart-trend");
    const ctx = canvas.getContext("2d");
    const W = canvas.width, H = canvas.height;
    ctx.clearRect(0,0,W,H);
    const pad = {l:36, r:14, t:14, b:26};
    const plotW = W - pad.l - pad.r, plotH = H - pad.t - pad.b;

    // axes
    ctx.strokeStyle = "rgba(241,236,221,0.18)";
    ctx.lineWidth = 1;
    for(let g=0; g<=4; g++){
      const y = pad.t + (plotH/4)*g;
      ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(W-pad.r, y); ctx.stroke();
      ctx.fillStyle = "rgba(241,236,221,0.45)";
      ctx.font = "10px IBM Plex Mono";
      ctx.fillText(`${100-g*25}`, 4, y+3);
    }

    const pts = history.map((a,i)=>({x: i, y: a.pct}));
    const n = pts.length;
    const stepX = n>1 ? plotW/(n-1) : 0;
    ctx.beginPath();
    pts.forEach((p,i)=>{
      const x = pad.l + (n>1 ? i*stepX : plotW/2);
      const y = pad.t + plotH*(1-p.y/100);
      if(i===0) ctx.moveTo(x,y); else ctx.lineTo(x,y);
    });
    ctx.strokeStyle = "#57b6a8"; ctx.lineWidth = 2.5; ctx.stroke();

    pts.forEach((p,i)=>{
      const x = pad.l + (n>1 ? i*stepX : plotW/2);
      const y = pad.t + plotH*(1-p.y/100);
      ctx.beginPath(); ctx.arc(x,y,3.5,0,Math.PI*2);
      ctx.fillStyle = "#e6a93b"; ctx.fill();
    });
  }

  function drawSubjectChart(history){
    setCardEmpty("chart-subject", history.length === 0);
    if(history.length === 0) return;
    const canvas = document.getElementById("chart-subject");
    const ctx = canvas.getContext("2d");
    const W = canvas.width, H = canvas.height;
    ctx.clearRect(0,0,W,H);

    const bySubject = {};
    history.forEach(a=>{
      if(!bySubject[a.categoryLabel]) bySubject[a.categoryLabel] = {sum:0, count:0};
      bySubject[a.categoryLabel].sum += a.pct;
      bySubject[a.categoryLabel].count += 1;
    });
    const entries = Object.entries(bySubject).map(([label, v])=>({label, avg: v.sum/v.count}));

    const pad = {l:14, r:14, t:14, b:34};
    const plotW = W - pad.l - pad.r, plotH = H - pad.t - pad.b;
    const barGap = 18;
    const barW = (plotW - barGap*(entries.length-1)) / entries.length;

    entries.forEach((e,i)=>{
      const x = pad.l + i*(barW+barGap);
      const barH = plotH * (e.avg/100);
      const y = pad.t + plotH - barH;
      const grad = ctx.createLinearGradient(0,y,0,y+barH);
      grad.addColorStop(0,"#e6a93b"); grad.addColorStop(1,"#57b6a8");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.roundRect ? ctx.roundRect(x,y,barW,barH,[6,6,0,0]) : ctx.rect(x,y,barW,barH);
      ctx.fill();

      ctx.fillStyle = "#ece7d8";
      ctx.font = "11px IBM Plex Mono";
      ctx.textAlign = "center";
      ctx.fillText(`${Math.round(e.avg)}%`, x+barW/2, y-6);
      ctx.fillStyle = "rgba(241,236,221,0.6)";
      ctx.font = "10px IBM Plex Sans";
      const label = e.label.length > 10 ? e.label.slice(0,9)+"…" : e.label;
      ctx.fillText(label, x+barW/2, H-12);
    });
    ctx.textAlign = "left";
  }

  /* ---------------- Leaderboard ---------------- */
  function buildLeaderboardFilters(){
    const wrap = document.getElementById("lb-filter");
    Object.entries(QUESTION_BANK).forEach(([key,val])=>{
      if(wrap.querySelector(`[data-value="${key}"]`)) return;
      const b = document.createElement("button");
      b.className = "chip"; b.dataset.value = key; b.textContent = val.label;
      wrap.appendChild(b);
    });
    wrap.addEventListener("click",(e)=>{
      const chip = e.target.closest(".chip");
      if(!chip) return;
      wrap.querySelectorAll(".chip").forEach(c=>c.classList.remove("active"));
      chip.classList.add("active");
      renderLeaderboard(chip.dataset.value);
    });
  }
  buildLeaderboardFilters();

  function renderLeaderboard(filter="all"){
    const history = Storage.getHistory();
    const bots = Storage.getBots();
    const name = Storage.getName() || "You";

    // best score per user, optionally filtered by category
    const userAttempts = history.filter(a => filter==="all" || a.category===filter);
    let userBest = null;
    userAttempts.forEach(a=>{
      if(!userBest || a.pct > userBest.pct || (a.pct===userBest.pct && a.avgTime < userBest.avgTime)){
        userBest = a;
      }
    });

    const botRows = bots
      .filter(b => filter==="all" || b.category===filter)
      .map(b => ({ name: b.name, score: b.score, time: b.time, isYou:false }));

    const rows = botRows.slice();
    if(userBest){
      rows.push({ name, score: userBest.pct, time: Math.round(userBest.avgTime), isYou:true });
    }

    rows.sort((a,b)=> b.score - a.score || a.time - b.time);

    const list = document.getElementById("leaderboard-list");
    list.innerHTML = "";
    if(rows.length === 0){
      list.innerHTML = `<p class="empty-note" style="display:block;">No scores for this subject yet — take a practice paper to join the board.</p>`;
      return;
    }
    rows.forEach((r,i)=>{
      const li = document.createElement("li");
      li.className = `lb-row ${r.isYou ? "is-you":""}`;
      li.innerHTML = `
        <span class="lb-rank">#${i+1}</span>
        <span class="lb-name">${r.name}${r.isYou ? `<span class="you-tag">YOU</span>`:``}</span>
        <span class="lb-sub">${fmtSeconds(r.time)} avg/Q</span>
        <span class="lb-score">${r.score}%</span>`;
      list.appendChild(li);
    });
  }

  /* ---------------- Init ---------------- */
  showView("home");
