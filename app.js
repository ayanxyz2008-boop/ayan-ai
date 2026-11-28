const messages = document.querySelector('#messages');
const form = document.querySelector('#chatForm');
const input = document.querySelector('#prompt');
const settings = document.querySelector('#settings');

const micBtn = document.querySelector('#micBtn');
const speakBtn = document.querySelector('#speakBtn');

const API_URL = '/api/chat';

let latestReply = '';
let recognition = null;
let isListening = false;

// Display a chat message
function addMessage(text, who = 'assistant') {
  const row = document.createElement('div');
  row.className = 'msg ' + who;

  if (who === 'assistant') {
    const av = document.createElement('div');
    av.className = 'avatar';
    av.textContent = '✦';
    row.append(av);
  }

  const bubble = document.createElement('div');
  bubble.textContent = text;
  bubble.className = 'bubble';

  row.append(bubble);
  messages.append(row);
  messages.scrollTop = messages.scrollHeight;

  return bubble;
}

// Send message to Gemini
async function send(text) {
  text = (text || input.value).trim();
  if (!text) return;

  const welcome = document.querySelector('#welcome');
  if (welcome) welcome.style.display = 'none';

  addMessage(text, 'user');
  input.value = '';
  input.style.height = 'auto';

  const loading = addMessage(
    'AYAN AI is thinking...',
    'assistant'
  );

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ message: text })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'AI request failed');
    }

    const reply = data.reply;

    if (!reply) {
      throw new Error('No reply received');
    }

    loading.textContent = reply;
    latestReply = reply;

  } catch (error) {
    console.error(error);
    loading.textContent =
      'AYAN AI could not connect. Please try again.';
  }
}

// Chat form
if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    await send(input.value);
  });
}

// Text area resizing
input.addEventListener('input', () => {
  input.style.height = 'auto';
  input.style.height =
    Math.min(input.scrollHeight, 110) + 'px';
});

// Quick prompts
document.querySelectorAll('.quick').forEach(button => {
  button.addEventListener('click', () => {
    input.value = button.dataset.prompt;
    input.focus();
  });
});

// Settings
const settingsOpen = document.querySelector('#settingsOpen');

if (settingsOpen && settings) {
  settingsOpen.addEventListener('click', () => {
    settings.showModal();
  });
}

// Clear chat
const clearChat = document.querySelector('#clearChat');

if (clearChat) {
  clearChat.addEventListener('click', () => {
    messages.replaceChildren();
    latestReply = '';
    addMessage(
      'Conversation cleared. What shall we explore next?'
    );
    settings.close();
  });
}

// Voice input using browser speech recognition
const SpeechRecognition =
  window.SpeechRecognition ||
  window.webkitSpeechRecognition;

if (micBtn) {
  if (SpeechRecognition) {
    recognition = new SpeechRecognition();
    recognition.lang = 'en-IN';
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      isListening = true;
      micBtn.textContent = '🔴';
      micBtn.title = 'Listening...';
    };

    recognition.onresult = (event) => {
      const spokenText =
        event.results[0][0].transcript;

      input.value = spokenText;
      send(spokenText);
    };

    recognition.onerror = (event) => {
      console.error('Voice error:', event.error);
      addMessage(
        'Voice input error. Please check microphone permission.'
      );
    };

    recognition.onend = () => {
      isListening = false;
      micBtn.textContent = '🎙️';
      micBtn.title = 'Voice input';
    };

    micBtn.addEventListener('click', () => {
      if (isListening) {
        recognition.stop();
      } else {
        recognition.start();
      }
    });

  } else {
    micBtn.addEventListener('click', () => {
      addMessage(
        'Voice recognition is not supported in this browser. Try Chrome.'
      );
    });
  }
}

// Read latest AI reply aloud
if (speakBtn) {
  speakBtn.addEventListener('click', () => {
    if (!latestReply) {
      addMessage('There is no AI reply to read yet.');
      return;
    }

    if (!('speechSynthesis' in window)) {
      addMessage('Speech output is not supported here.');
      return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(latestReply);
    speech.lang = 'en-IN';
    speech.rate = 1;
    speech.pitch = 1;

    window.speechSynthesis.speak(speech);
  });
}

// Service worker
if (
  'serviceWorker' in navigator &&
  location.protocol.startsWith('http')
) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('./sw.js')
      .catch(error => console.error(error));
  });
}
