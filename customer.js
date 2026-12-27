(()=>{"use strict";
const $=id=>document.getElementById(id),panel=$("customerAccess"),status=$("customerRequestStatus"),messages=$("customerChatMessages");
if(!panel||!status||!messages)return;
let session=null,seen="";
const key="startupb2b_customer_session_v1";let pollTimer=null;
function save(s){session=s;try{localStorage.setItem(key,JSON.stringify(s))}catch(_){}}
function load(){try{return JSON.parse(localStorage.getItem(key)||"null")}catch(_){return null}}
async function api(path,options={}){const r=await fetch((window.AUTORECEPTION_CONFIG?.apiBaseUrl||"").replace(/\/$/,"")+path,{...options,headers:{"Content-Type":"application/json","Authorization":"Bearer "+session.customer_chat_token,...(options.headers||{})}});const d=await r.json().catch(()=>({}));if(!r.ok)throw new Error(d.detail||"Ошибка сервера "+r.status);return d}
function render(items){const signature=items.map(x=>x.message_id).join("|");if(signature===seen)return;seen=signature;messages.replaceChildren();if(!items.length){messages.textContent="Переписки пока нет. Вы можете написать сотруднику.";return}for(const m of items){const p=document.createElement("p");p.className="summary-row";p.textContent=(m.sender==="staff"?"Сотрудник: ":"Вы: ")+m.body+" · "+new Date(m.created_at).toLocaleString("ru-RU");messages.append(p)}}
async function refresh(){if(!session)return;try{const [s,chat]=await Promise.all([api("/api/v1/requests/"+encodeURIComponent(session.request_id)),api("/api/v1/requests/"+encodeURIComponent(session.request_id)+"/messages")]);status.textContent=s.status_label||s.status;render(chat)}catch(e){status.textContent="Не удалось обновить обращение: "+e.message}}
function startPolling(){if(pollTimer)clearInterval(pollTimer);pollTimer=setInterval(refresh,10000)}
window.addEventListener("autoreception:request-created",e=>{const d=e.detail||{};if(!d.request_id||!d.customer_chat_token)return;save({request_id:d.request_id,customer_chat_token:d.customer_chat_token});panel.hidden=false;refresh();startPolling()});
$("customerChatSend").addEventListener("click",async()=>{if(!session)return;const input=$("customerChatInput"),body=input.value.trim();if(!body)return;const b=$("customerChatSend");b.disabled=true;try{await api("/api/v1/requests/"+encodeURIComponent(session.request_id)+"/messages",{method:"POST",body:JSON.stringify({body})});input.value="";seen="";await refresh()}catch(e){status.textContent="Сообщение не отправлено: "+e.message}finally{b.disabled=false}});
session=load();if(session){panel.hidden=false;refresh();startPolling()}
})();
