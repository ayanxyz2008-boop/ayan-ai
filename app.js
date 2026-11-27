const messages=document.querySelector('#messages');
const form=document.querySelector('#chatForm');
const input=document.querySelector('#prompt');
const settings=document.querySelector('#settings');
function addMessage(text,who='assistant'){
  const row=document.createElement('div');row.className='msg '+who;
  if(who==='assistant'){const av=document.createElement('div');av.className='avatar';av.textContent='✦';row.append(av);}
  const bubble=document.createElement('div');bubble.className='bubble';bubble.textContent=text;row.append(bubble);
  messages.append(row);messages.scrollTop=messages.scrollHeight;
}
function previewReply(text){
  const t=text.toLowerCase();
  if(/study|explain|learn|physics|chemistry|biology/.test(t)) return "Let's learn it step by step. First, tell me the exact topic or question, and I'll help break it into simple parts.";
  if(/write|essay|caption|bio|message/.test(t)) return "I can help polish your writing. Paste your draft and tell me the tone you want: friendly, formal, concise, or creative.";
  if(/translat|meaning/.test(t)) return "Sure — paste the text and tell me the language you'd like it translated into.";
  if(/idea|creative|name/.test(t)) return "Let's brainstorm. Tell me the subject, the style you like, and any limits I should follow.";
  return "Thanks for your message! This is the AYAN AI preview, so replies are sample guidance rather than live AI. The next development step is connecting a secure AI backend.";
}
form.addEventListener('submit',e=>{
  e.preventDefault();const text=input.value.trim();if(!text)return;
  addMessage(text,'user');input.value='';input.style.height='auto';
  setTimeout(()=>addMessage(previewReply(text)),350);
});
input.addEventListener('input',()=>{input.style.height='auto';input.style.height=Math.min(input.scrollHeight,110)+'px';});
document.querySelectorAll('.quick').forEach(b=>b.addEventListener('click',()=>{input.value=b.dataset.prompt;input.focus();}));
document.querySelector('#settingsOpen').addEventListener('click',()=>settings.showModal());
document.querySelector('#clearChat').addEventListener('click',()=>{messages.replaceChildren();addMessage("Conversation cleared. What shall we explore next?");settings.close();});
if('serviceWorker' in navigator && location.protocol.startsWith('http')) window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
