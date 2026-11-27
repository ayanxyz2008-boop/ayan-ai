const $=s=>document.querySelector(s);const messages=$('#messages'),promptBox=$('#prompt');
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
