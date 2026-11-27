@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

:root {
  --bg: #080c18;
  --panel: rgba(20, 29, 51, .78);
  --card: rgba(255,255,255,.055);
  --border: rgba(255,255,255,.10);
  --text: #f4f6ff;
  --muted: #9ba8c5;
  --accent: #a78bfa;
  --accent2: #60a5fa;
  --shadow: 0 20px 60px rgba(0,0,0,.25);
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  min-height: 100vh;
  font-family: Inter, sans-serif;
  color: var(--text);
  background:
    radial-gradient(circle at 12% 15%, #172b55 0, transparent 35%),
    radial-gradient(circle at 90% 75%, #48205e 0, transparent 32%),
    var(--bg);
  background-attachment: fixed;
}

button, input, textarea {
  font: inherit;
}

button {
  cursor: pointer;
  color: var(--text);
}

.topbar {
  max-width: 1100px;
  margin: auto;
  padding: 22px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--border);
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
  font-weight: 800;
  letter-spacing: 1px;
}

.brand small {
  display: block;
  color: var(--muted);
  font-size: 9px;
  letter-spacing: 2px;
  margin-top: 4px;
}

.brand-icon {
  width: 42px;
  height: 42px;
  border-radius: 14px;
  background: linear-gradient(135deg, var(--accent), var(--accent2));
  box-shadow: 0 0 25px #8b5cf655;
}

#themeBtn {
  border: 1px solid var(--border);
  background: var(--card);
  border-radius: 14px;
  padding: 12px 16px;
}

main {
  width: min(100% - 32px, 900px);
  margin: 28px auto 70px;
}

#welcome {
  padding: 30px 12px;
}

#welcome h1 {
  font-size: clamp(28px, 5vw, 46px);
  margin-bottom: 10px;
}

#welcome p,
small,
.muted {
  color: var(--muted);
}

.quick-grid,
.template-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 12px;
  margin-top: 22px;
}

.quick-grid button,
.template-grid button {
  min-height: 75px;
  padding: 16px;
  text-align: left;
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 18px;
  transition: .25s ease;
}

.quick-grid button:hover,
.template-grid button:hover {
  transform: translateY(-3px);
  border-color: var(--accent);
  background: rgba(167,139,250,.12);
}

#chat,
.chat-panel,
#studio,
.writing-desk,
.panel {
  background: var(--panel);
  border: 1px solid var(--border);
  border-radius: 24px;
  padding: 20px;
  margin: 18px 0;
  box-shadow: var(--shadow);
  backdrop-filter: blur(22px);
}

#messages {
  display: flex;
  flex-direction: column;
  gap: 18px;
  max-height: 520px;
  overflow-y: auto;
  padding: 12px 4px 20px;
  scroll-behavior: smooth;
}

.message {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  max-width: 90%;
  animation: appear .25s ease both;
}

.message.user {
  align-self: flex-end;
  flex-direction: row-reverse;
}

.avatar {
  flex-shrink: 0;
  width: 36px;
  height: 36px;
  display: grid;
  place-items: center;
  border-radius: 12px;
  background: linear-gradient(135deg, var(--accent), var(--accent2));
  color: white;
  font-size: 12px;
  font-weight: 700;
}

.bubble {
  padding: 13px 16px;
  border: 1px solid var(--border);
  border-radius: 17px;
  background: rgba(255,255,255,.07);
  line-height: 1.65;
  overflow-wrap: anywhere;
  font-size: 14px;
}

.message.user .bubble {
  background: linear-gradient(135deg, #6045a8, #345c9c);
  border-color: transparent;
  border-bottom-right-radius: 5px;
}

.message.assistant .bubble {
  border-bottom-left-radius: 5px;
}

#prompt {
  width: 100%;
  min-height: 52px;
  resize: vertical;
  color: var(--text);
  background: rgba(0,0,0,.25);
  border: 1px solid var(--border);
  border-radius: 16px;
  outline: none;
  padding: 16px;
}

#prompt:focus {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px #a78bfa22;
}

#sendBtn,
#micBtn,
#photoBtn,
#clearBtn,
#speakBtn,
#imageBtn,
#choosePhoto,
#removePhoto {
  border: 1px solid var(--border);
  background: var(--card);
  border-radius: 13px;
  padding: 11px 15px;
  margin: 5px 3px;
  transition: .2s ease;
}

#sendBtn {
  background: linear-gradient(135deg, #8b5cf6, #3b82f6);
  border: none;
  font-weight: 700;
}

#sendBtn:hover,
#micBtn:hover,
#photoBtn:hover,
#clearBtn:hover,
#speakBtn:hover {
  transform: translateY(-2px);
  filter: brightness(1.15);
}

#status {
  color: var(--muted);
  font-size: 12px;
  margin: 10px 4px;
}

#preview {
  min-height: 180px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 12px;
  border: 1px dashed var(--border);
  border-radius: 18px;
  background: rgba(255,255,255,.025);
  overflow: hidden;
}

#preview img {
  max-width: 100%;
  max-height: 400px;
  object-fit: contain;
  border-radius: 14px;
}

#studio h2,
.writing-desk h2 {
  margin-top: 8px;
}

@keyframes appear {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

body.light {
  --bg: #eef2ff;
  --panel: rgba(255,255,255,.88);
  --card: rgba(40,50,90,.06);
  --border: rgba(40,50,90,.14);
  --text: #17213b;
  --muted: #64708b;
  --shadow: 0 15px 45px rgba(40,50,90,.10);
  background: #eef2ff;
}

body.light #prompt {
  background: white;
}

@media (max-width: 600px) {
  .topbar {
    padding: 16px;
  }

  main {
    width: min(100% - 20px, 900px);
    margin-top: 14px;
  }

  #chat,
  .chat-panel,
  #studio,
  .writing-desk,
  .panel {
    padding: 14px;
    border-radius: 19px;
  }

  .message {
    max-width: 100%;
  }

  #messages {
    max-height: 440px;
  }
}const $=s=>document.querySelector(s);const messages=$('#messages'),promptBox=$('#prompt');
let history=JSON.parse(localStorage.getItem('ayan-history')||'[]');
function addMessage(text,who='user'){const row=document.createElement('div');row.className='message '+who;const av=document.createElement('div');av.className='avatar';av.textContent=who==='assistant'?'✦':'You';const b=document.createElement('div');b.className='bubble';b.textContent=text;row.append(av,b);messages.append(row);messages.scrollTop=messages.scrollHeight;return b}
function persist(){localStorage.setItem('ayan-history',JSON.stringify(history))}
function send(text){text=(text||promptBox.value).trim();if(!text)return;$('#welcome').style.display='none';addMessage(text,'user');history.push({role:'user',text});persist();promptBox.value='';const reply='I have saved your message in this browser. Live AI is not connected yet, so I cannot generate an AI answer. You can still use the writing templates, photo preview, and voice tools. Ask a parent or guardian to help set up a secure AI connection later.';addMessage(reply,'assistant');history.push({role:'assistant',text:reply});persist()}
history.forEach(m=>addMessage(m.text,m.role==='user'?'user':'assistant'));
$('#sendBtn').onclick=()=>send();promptBox.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();send()}});
document.querySelectorAll('[data-prompt]').forEach(b=>b.onclick=()=>{promptBox.value=b.dataset.prompt;promptBox.focus()});
document.querySelectorAll('[data-template]').forEach(b=>b.onclick=()=>{promptBox.value=b.dataset.template;promptBox.focus();window.scrollTo({top:document.body.scrollHeight,behavior:'smooth'})});
$('#clearBtn').onclick=()=>{history=[];persist();messages.innerHTML='';addMessage('Chat cleared. What would you like to work on?','assistant');$('#welcome').style.display='block'};
$('#themeBtn').onclick=()=>{document.body.classList.toggle('light');localStorage.setItem('ayan-light',document.body.classList.contains('light'))};if(localStorage.getItem('ayan-light')==='true')document.body.classList.add('light');
let latest=()=>[...messages.querySelectorAll('.message.assistant .bubble')].at(-1)?.textContent||'';
$('#speakBtn').onclick=()=>{if(!('speechSynthesis'in window)){alert('Text-to-speech is not available in this browser.');return}speechSynthesis.cancel();speechSynthesis.speak(new SpeechSynthesisUtterance(latest()))};
function voice(){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){alert('Voice typing is not supported in this Safari version. You can use the iPad keyboard microphone instead.');return}const rec=new SR();rec.lang='en-IN';rec.onresult=e=>{promptBox.value+=(promptBox.value?' ':'')+e.results[0][0].transcript};rec.onerror=()=>alert('Voice input was unavailable. Try the keyboard microphone.');rec.start()}
$('#micBtn').onclick=voice;
const photoInput=$('#photoInput');function pick(){photoInput.click()}$('#photoBtn').onclick=pick;$('#choosePhoto').onclick=pick;$('#imageBtn').onclick=()=>$('#studio').scrollIntoView({behavior:'smooth'});
photoInput.onchange=()=>{const f=photoInput.files[0];if(!f)return;const url=URL.createObjectURL(f);$('#preview').innerHTML='';const img=document.createElement('img');img.src=url;$('#preview').append(img);};
$('#removePhoto').onclick=()=>{$('#preview').innerHTML='<span>✧</span><small>Your image preview will appear here</small>';photoInput.value=''};
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
