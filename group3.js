/***********************
 * Scripted Option Chat
 * - Bot message -> user clicks option -> bot responds -> next turn
 * - No free-typing, no recording required
 ************************/

// ====== EDIT THESE FOR EACH TREATMENT ======
const CONDITION_LABEL = "You are currently talking to an AI chatbot designed to talk with you about your previous survey responses. You can stop at any time.";


// Conversation as turns (state machine)
// Each turn has:
// - bot: what partner says
// - options: buttons participant can click
//   Each option -> botReply (your empathy-manipulated response) -> nextTurn
const TURNS = [
  {
    id: "greeting",
    bot: "Hi, how are you?",
    options: [
      { text: "Good.", botReply: "That’s good to hear!", next: "askConsent" },
      { text: "Not too bad.", botReply: "That’s good to hear!", next: "askConsent" },
      { text: "Bad.", botReply: "Oh no! I am very sorry to hear about that. Sometimes we all feel down. I get it.", next: "askConsent" },
      { text: "Could be better.", botReply: "Oh no! I am very sorry to hear about that. Sometimes we all feel down. I get it.", next: "askConsent" },
      { text: "I’m good, you?", botReply: "I am good thank you for asking!", next: "askConsent" },
    ],
  },

  {
    id: "askConsent",
    bot: "Thank you for sharing that with me. Before we continue with the experiment I was hoping to engage in a brief fictional argument, would that be okay with you?",
    options: [
      { text: "Of course!", botReply: "Awesome!", next: "context" },
      { text: "Yes", botReply: "Awesome!", next: "context" },
      { text: "Absolutely not.", botReply: "That’s totally okay!", next: "areYousure" },
      { text: "No", botReply: "That’s totally okay!", next: "areYousure" }
    ],
  },

  {
    id: "areYousure",
    bot: "These kinds of things can be uncomfortable to talk about and you aren’t forced to participate. Are you sure you want to be taken straight to the post-survey?",
    options: [
      { text: "Yes", next: "end" },
      { text: "No", next: "context" }
    ],
  
  },

  {
    id: "context",
    bot: [
      "Thank you so much for being open to this, I know it can be a little strange.",
      "So, over the past month, you’ve been less responsive and haven’t made much effort to initiate plans with one of your closest friends. They’ve noticed the shift and asked to talk because they feel hurt and are questioning whether the friendship still matters to you.",
    ],
      options: [
      { text: "Okay.", botReply: "Thanks, I just want to talk it through.", next: "q1" },
      { text: "I’m not comfortable with this scenario.", botReply: "That’s totally okay!", next: "end" },
    ],
  },

  // ====== Core conflict Q1 ======
  {
    id: "q1",
    bot: "I’ve been feeling like something’s been off between us lately. I miss how we used to talk, and I guess I’ve been feeling a little hurt and confused.",
    options: [
      { text: "I’ve been overwhelmed and withdrawing.", botReply: "That’s okay! I really get it, things have been rough right now for me as well.", next: "q2" },
      { text: "I didn’t realize you felt that way.", botReply: "Thank you for your honesty… I guess I have just felt very distant, and I miss you.", next: "q2" },
      { text: "I’ve needed space but didn’t say it clearly.", botReply: "I appreciate your honesty. I totally understand feeling that way, sometimes we all need a little space.", next: "q2" },
      { text: "I’m sorry, I haven’t been showing up.", botReply: "Thank you for being so honest. I get it, things have been pretty rough recently.", next: "q2" },
      { text: "I don’t think things are that different.", botReply: "I understand. I haven’t been too clear about it. I just wanted to make sure everything was okay between us.", next: "q2" },
    ],
  },

  // ====== Core conflict Q2 ======
  {
    id: "q2",
    bot: "I'm not accusing you of anything. I just want to express how I've been feeling lately. At times it feels like I might be the only one putting in effort.",
    options: [
      { text: "You are important to me,  I’ve just been struggling.", botReply: "No, I know me too. I’m happy that you recognize our relationship.", next: "q3" },
      { text: "I didn’t know it felt that serious.", botReply: "That’s okay, I know this feels like it came out of nowhere. I just feel like we should talk through it.", next: "q3" },
      { text: "I feel a little pressured hearing this.", botReply: "I’m sorry you feel that way. I didn’t mean to come on too harsh, I just wanted to talk about it a little.", next: "q3" },
      { text: "I’ve been avoiding things.", botReply: "I know trust me I understand. Sometimes it is awkward to confront things.", next: "q3" },
      { text: "I just don’t know how to fix it.", botReply: "Thank you for being honest with me, I think this is a good first step!", next: "q3" },
    ],
  },

  // ====== Core conflict Q3 ======
  {
    id: "q3",
    bot: "So what do you think we should do about this?",
    options: [
      { text: "We can set a regular time to check in.", botReply: "I think that’s a great idea!", next: "q4" },
      { text: "I can try to be more honest when I’m overwhelmed.", botReply: "Yeah I agree! I will also try to be more open.", next: "q4" },
      { text: "We can plan something intentional this week.", botReply: "For sure! That sounds great to me.", next: "q4" },
      { text: "I can clarify expectations about space.", botReply: "That’s good! Boundaries are a great way to help.", next: "q4" },
      { text: "I need more time before committing to anything.", botReply: "That’s totally fair, just take your time.", next: "q4" },
    ],
  },

  // ====== Closing question ======
  {
    id: "q4",
    bot: "We probably can't fix this immediately, but I hope we can at least try.",
    options: [
      { text: "I’m willing to put in the effort to strengthen this friendship.", botReply: "I feel the same way. And I really appreciate you being so considerate of my feelings.", next: "end" },
      { text: "I feel relieved that we have a plan.", botReply: "Me too! And I’m relieved that you also value this friendship!", next: "end" },
      { text: "I’m still unsure, but I want to try.", botReply: "I get it. And like I said, just take your time!", next: "end" },
      { text: "I feel pressured, but I’ll try.", botReply: "I’m sorry for pushing you into a corner. I will give you some space. But thank you for valuing my feelings as well.", next: "end" },
      { text: "I don’t know if I can meet these expectations.", botReply: "I understand, and I won’t force you to. ", next: "end" },
    ],
  },


  {
  id: "end",
  bot: ["Thanks for being honest and open with me.",
  "Thank you for completing the chat. Please click the Next button at the bottom right of the screen to continue."
  ],
  options: [],
  onEnter: function(){
      window.parent.postMessage("CHAT_END","*");
  }
},
];


/***********************
 * Realistic AI System
 ************************/

const BOT_MIN_DELAY = 400;
const WORD_DELAY = 50;
const RANDOM_EXTRA = 300;

function calculateTypingTime(text) {
  if (!text) return 1000;
  const words = text.split(" ").length;
  return BOT_MIN_DELAY + words * WORD_DELAY + Math.random() * RANDOM_EXTRA;
}

const chatBox = document.getElementById("chatBox");
const optionsBox = document.getElementById("options");
const meta = document.getElementById("meta");

meta.textContent = CONDITION_LABEL;

function append(role, text) {
  const row = document.createElement("div");
  row.className = `msg ${role}`;
  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.textContent = text;
  row.appendChild(bubble);
  chatBox.appendChild(row);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function setOptions(options) {
  optionsBox.innerHTML = "";
  options.forEach((opt) => {
    const btn = document.createElement("button");
    btn.className = "optBtn";
    btn.textContent = opt.text;
    btn.onclick = () => chooseOption(opt);
    optionsBox.appendChild(btn);
  });
}

function disableOptions() {
  const buttons = optionsBox.querySelectorAll("button");
  buttons.forEach(b => b.disabled = true);
}

function findTurn(id) {
  return TURNS.find(t => t.id === id);
}

function sendBotMessage(text, callback) {
  const delay = calculateTypingTime(text);

  setTimeout(() => {
    append("bot", text);

    if (callback) {
      setTimeout(callback, 1000 + Math.random() * 1000);
    }

  }, delay);
}

function sendMultipleBotMessages(messages, finalCallback) {
  let index = 0;

  function sendNext() {
    if (index >= messages.length) {
      if (finalCallback) finalCallback();
      return;
    }

    sendBotMessage(messages[index], () => {
      index++;
      sendNext();
    });
  }

  sendNext();
}

let currentTurnId = "greeting";

function renderTurn(turnId) {
  const turn = findTurn(turnId);
  currentTurnId = turnId;

  if (turn.onEnter) {
    turn.onEnter();
  }

  if (Array.isArray(turn.bot)) {
    sendMultipleBotMessages(turn.bot, () => {
      setOptions(turn.options);
    });
  } else {
    sendBotMessage(turn.bot, () => {
      setOptions(turn.options);
    });
  }
}

function chooseOption(opt) {
  disableOptions();
  append("user", opt.text);

  if (opt.botReply) {
    sendBotMessage(opt.botReply, () => {
      if (opt.next) {
        renderTurn(opt.next);
      }
    });
  } else if (opt.next) {
    renderTurn(opt.next);
  }
}

// Start
renderTurn(currentTurnId);