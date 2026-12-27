const moduleNames={overview:"Visão geral",ai:"AI Center",social:"Social Hub",games:"Games",marketplace:"Marketplace",tools:"Tools",analytics:"Analytics",settings:"Configurações"};
const pages=document.querySelectorAll(".page");
const sidebar=document.getElementById("sidebar");
const toast=document.getElementById("toast");
let messageCount=0,postCount=0;
let toastTimer;

function notify(message){
  toast.textContent=message;toast.classList.add("show");
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),3600);
}
function navigate(view){
  const selected=moduleNames[view]?view:"overview";
  pages.forEach(page=>page.classList.toggle("active",page.id==="view-"+selected));
  document.getElementById("currentSection").textContent=moduleNames[selected];
  document.querySelectorAll(".nav-item").forEach(item=>item.classList.toggle("active",item.dataset.view===selected));
  sidebar.classList.remove("open");
}
document.querySelectorAll("[data-view]").forEach(button=>button.addEventListener("click",()=>navigate(button.dataset.view)));
document.querySelectorAll("[data-go]").forEach(button=>button.addEventListener("click",()=>navigate(button.dataset.go)));
document.getElementById("menuToggle").addEventListener("click",()=>sidebar.classList.toggle("open"));
document.addEventListener("keydown",event=>{if(event.key==="Escape")sidebar.classList.remove("open");});

const chatMessages=document.getElementById("chatMessages");
const chatInput=document.getElementById("chatInput");
const chatHistory=document.getElementById("chatHistory");
const welcomeMarkup=chatMessages.innerHTML;
function addBubble(text,role){
  const bubble=document.createElement("div");
  bubble.className="chat-bubble "+role;
  bubble.textContent=text;
  chatMessages.appendChild(bubble);
  chatMessages.scrollTop=chatMessages.scrollHeight;
}
function sendChat(text){
  const message=text.trim();if(!message)return;
  if(chatMessages.querySelector(".welcome-message"))chatMessages.innerHTML="";
  addBubble(message,"user");
  addBubble("A interface de conversa está funcionando, mas o serviço de inteligência artificial ainda não foi conectado. Para receber respostas geradas por IA, precisamos configurar um provedor de IA em um servidor seguro. Esta mensagem não é uma resposta gerada por IA.","assistant");
  messageCount++;
  document.getElementById("messageStat").textContent=messageCount;
  if(chatHistory.querySelector(".history-empty"))chatHistory.innerHTML="";
  const historyItem=document.createElement("button");
  historyItem.className="history-item";
  historyItem.type="button";
  historyItem.textContent=message.length>29?message.slice(0,29)+"…":message;
  historyItem.addEventListener("click",()=>notify("O histórico completo ainda não é salvo entre sessões."));
  chatHistory.prepend(historyItem);
}
document.getElementById("chatForm").addEventListener("submit",event=>{
  event.preventDefault();sendChat(chatInput.value);chatInput.value="";chatInput.focus();
});
document.getElementById("newChat").addEventListener("click",()=>{
  chatMessages.innerHTML=welcomeMarkup;chatHistory.querySelectorAll(".history-item").forEach(item=>item.classList.remove("selected"));
});
document.querySelectorAll("[data-prompt]").forEach(button=>button.addEventListener("click",()=>{chatInput.value=button.dataset.prompt;chatInput.focus();}));

document.getElementById("postForm").addEventListener("submit",event=>{
  event.preventDefault();
  const input=document.getElementById("postText");
  const value=input.value.trim();if(!value){notify("Escreva algo antes de publicar.");return;}
  const feed=document.getElementById("socialFeed");
  if(feed.querySelector(".empty-state"))feed.innerHTML="";
  const item=document.createElement("article");item.className="feed-item";
  const author=document.createElement("strong");author.textContent="Visitante · agora";
  const body=document.createElement("p");body.textContent=value;
  item.append(author,body);feed.prepend(item);input.value="";
  postCount++;document.getElementById("postStat").textContent=postCount;
  notify("Publicação adicionada somente nesta prévia.");
});
document.getElementById("sellerInfo").addEventListener("click",()=>notify("Para vender de verdade, será necessário cadastrar produtos e conectar um meio de pagamento."));
document.getElementById("countText").addEventListener("input",event=>{
  const value=event.target.value;
  document.getElementById("charCount").textContent=value.length;
  document.getElementById("wordCount").textContent=value.trim()?value.trim().split(/\s+/).length:0;
});
document.getElementById("quickNote").addEventListener("input",()=>{
  document.getElementById("noteStatus").textContent="Anotação digitada nesta sessão; não sincronizada";
});