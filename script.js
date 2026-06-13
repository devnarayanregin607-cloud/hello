const chatForm = document.getElementById('chatForm');
const userInput = document.getElementById('userInput');
const chatWindow = document.getElementById('chatWindow');

const responses = [
  {
    keywords: ['name', 'who'],
    answer: 'My name is Regin KN. I am a fabricator working at KBR in Saudi Arabia.'
  },
  {
    keywords: ['fabricator', 'kbr', 'work'],
    answer: 'I work as a fabricator at KBR, where I focus on mechanical assembly and fabrication tasks.'
  },
  {
    keywords: ['skill', 'mechanical', 'fabrication'],
    answer: 'I have good mechanical skills and practical fabrication experience. I enjoy working with metal assemblies and strong systems.'
  },
  {
    keywords: ['contact', 'email'],
    answer: 'You can contact me at reginkn@gmail.com.'
  },
  {
    keywords: ['hello', 'hi', 'hey'],
    answer: 'Hello! I am your personal assistant. Ask me about Regin, his experience, or his skills.'
  }
];

function addMessage(message, sender) {
  const messageElement = document.createElement('div');
  messageElement.className = `chat-message ${sender}`;
  messageElement.textContent = message;
  chatWindow.appendChild(messageElement);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

function getBotResponse(text) {
  const normalized = text.toLowerCase();
  for (const item of responses) {
    if (item.keywords.some(keyword => normalized.includes(keyword))) {
      return item.answer;
    }
  }
  return 'I am your assistant for questions about Regin. Try asking about his experience, skills, or contact information.';
}

chatForm.addEventListener('submit', event => {
  event.preventDefault();
  const message = userInput.value.trim();
  if (!message) return;

  addMessage(message, 'user');
  userInput.value = '';

  setTimeout(() => {
    const reply = getBotResponse(message);
    addMessage(reply, 'bot');
  }, 400);
});
