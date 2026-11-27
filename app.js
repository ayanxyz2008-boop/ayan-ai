const messages = document.querySelector('#messages');
const form = document.querySelector('#chatForm');
const input = document.querySelector('#prompt');
const settings = document.querySelector('#settings');

const API_URL =
  'https://ayan-ai-backend.ayanxyz2008.workers.dev/api/chat';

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
}

async const API_URL =
  'https://ayan-ai-backend.ayanxyz2008.workers.dev/api/chat';

async function send(text) {
  text = (text || promptBox.value).trim();
  if (!text) return;

  $('#welcome').style.display = 'none';

  addMessage(text, 'user');
  history.push({ role: 'user', text });
  persist();
  promptBox.value = '';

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
      throw new Error(data.error || 'AI connection failed');
    }

    const reply = data.reply;

    if (!reply) throw new Error('Empty AI response');

    loading.textContent = reply;

    history.push({
      role: 'assistant',
      text: reply
    });

    persist();

  } catch (error) {
    console.error(error);
    loading.textContent =
      'AYAN AI could not connect. Please try again.';
  }
},
      body: JSON.stringify({
        message: text
      })
    });

    const data = await response.json();
    loading.remove();

    if (!response.ok) {
      throw new Error(data.error || 'AI request failed');
    }

    addMessage(data.reply || 'No reply received.');

  } catch (error) {
    loading.remove();
    console.error(error);

    addMessage(
      'Sorry, I could not connect to AYAN AI. Please try again.'
    );
  }
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const text = input.value.trim();
  if (!text) return;

  input.value = '';
  input.style.height = 'auto';

  await sendMessage(text);
});

input.addEventListener('input', () => {
  input.style.height = 'auto';
  input.style.height =
    Math.min(input.scrollHeight, 110) + 'px';
});

document.querySelectorAll('.quick').forEach(button => {
  button.addEventListener('click', () => {
    input.value = button.dataset.prompt;
    input.focus();
  });
});

document.querySelector('#settingsOpen')
  .addEventListener('click', () => settings.showModal());

document.querySelector('#clearChat')
  .addEventListener('click', () => {
    messages.replaceChildren();
    addMessage('Conversation cleared. What shall we explore next?');
    settings.close();
  });

if ('serviceWorker' in navigator &&
    location.protocol.startsWith('http')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}
