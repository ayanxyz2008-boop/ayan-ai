const $ = s => document.querySelector(s);

const messages = $('#messages');
const promptBox = $('#prompt');

// Load saved chat history
let history = JSON.parse(localStorage.getItem('ayan-history') || '[]');

// Save chat history
function persist() {
  localStorage.setItem('ayan-history', JSON.stringify(history));
}

// Display a message
function addMessage(text, who = 'user') {
  const row = document.createElement('div');
  row.className = 'message ' + who;

  const av = document.createElement('div');
  av.className = 'avatar';
  av.textContent = who === 'assistant' ? '✦' : 'You';

  const bubble = document.createElement('div');
  bubble.className = 'bubble';
  bubble.textContent = text;

  row.append(av, bubble);
  messages.append(row);
  messages.scrollTop = messages.scrollHeight;

  return bubble;
}

// Voice output: AYAN AI speaks
function speakText(text) {
  if (!('speechSynthesis' in window)) {
      console.log('Speech synthesis not
supported');                  
    return;
  }

  speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-IN';
  utterance.rate = 1;
  utterance.pitch = 1;

  speechSynthesis.speak(utterance);
}

// Send a message
function send(text) {
  text = (text || promptBox.value).trim();

  if (!text) return;

  $('#welcome').style.display = 'none';

  addMessage(text, 'user');

  history.push({
    role: 'user',
    text: text
  });

  persist();
  promptBox.value = '';

  // Demo reply (real AI is not connected yet)
  const reply =
    'I have received your message. Live AI is not connected yet, but my voice assistance is working!';

  addMessage(reply, 'assistant');

  // Automatically speak the reply
  speakText(reply);

  history.push({
    role: 'assistant',
    text: reply
  });

  persist();
}

// Restore chat history
history.forEach(m => {
  addMessage(
    m.text,
    m.role === 'user' ? 'user' : 'assistant'
  );
});

// Send button
$('#sendBtn').onclick = () => send();

// Enter key
promptBox.addEventListener('keydown', e => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    send();
  }
});

// Quick prompts
document.querySelectorAll('[data-prompt]').forEach(b => {
  b.onclick = () => {
    promptBox.value = b.dataset.prompt;
    promptBox.focus();
  };
});

// Writing templates
document.querySelectorAll('[data-template]').forEach(b => {
  b.onclick = () => {
    promptBox.value = b.dataset.template;
    promptBox.focus();

    window.scrollTo({
      top: document.body.scrollHeight,
      behavior: 'smooth'
    });
  };
});

// Clear chat
$('#clearBtn').onclick = () => {
  history = [];
  persist();
  messages.innerHTML = '';

  if ('speechSynthesis' in window) {
    speechSynthesis.cancel();
  }

  addMessage(
    'Chat cleared. What would you like to work on?',
    'assistant'
  );

  $('#welcome').style.display = 'block';
};

// Theme toggle
$('#themeBtn').onclick = () => {
  document.body.classList.toggle('light');

  localStorage.setItem(
    'ayan-light',
    document.body.classList.contains('light')
  );
};

if (localStorage.getItem('ayan-light') === 'true') {
  document.body.classList.add('light');
}

// Read latest assistant reply
function latest() {
  const replies = messages.querySelectorAll(
    '.message.assistant .bubble'
  );

  return replies.length
    ? replies[replies.length - 1].textContent
    : '';
}

// Read aloud button
$('#speakBtn').onclick = () => {
  const text = latest();

  if (text) {
    speakText(text);
  }
};

// Voice input
function voice() {
  const SR =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

  if (!SR) {
    alert(
      'Voice typing is not supported in this browser. Try your keyboard microphone.'
    );
    return;
  }

  const rec = new SR();

  rec.lang = 'en-IN';
  rec.interimResults = false;

  rec.onresult = e => {
    const spokenText = e.results[0][0].transcript;

    promptBox.value +=
      (promptBox.value ? ' ' : '') + spokenText;

    promptBox.focus();
  };

  rec.onerror = () => {
    alert('Voice input failed. Please check microphone permission.');
  };

  rec.start();
}

$('#micBtn').onclick = voice;

// Photo preview
const photoInput = $('#photoInput');

function pick() {
  photoInput.click();
}

$('#photoBtn').onclick = pick;
$('#choosePhoto').onclick = pick;

$('#imageBtn').onclick = () => {
  $('#studio').scrollIntoView({
    behavior: 'smooth'
  });
};

photoInput.onchange = () => {
  const f = photoInput.files[0];

  if (!f) return;

  const url = URL.createObjectURL(f);

  $('#preview').innerHTML = '';

  const img = document.createElement('img');
  img.src = url;

  $('#preview').append(img);
};

// Remove photo
$('#removePhoto').onclick = () => {
  $('#preview').innerHTML =
    '<span>✧</span><small>Your image preview will appear here</small>';

  photoInput.value = '';
};

// Service worker
if (
  'serviceWorker' in navigator &&
  location.protocol.startsWith('http')
) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('./sw.js')
      .catch(() => {});
  });
}
