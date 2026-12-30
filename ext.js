`Dior Homme Intense,13500,82,30,70,48,85,Лаванда Ирис Амбра Кедр
Dior Hypnotic Poison,11800,6,95,76,30,82,Миндаль Жасмин Ваниль Мускус
Chanel Allure Homme Sport,11900,90,18,82,12,62,Лимон Перец Кедр Мускус
Prada L'Homme,10800,70,45,60,35,68,Ирис Перец Амбра Кедр
Prada Paradoxe,12200,8,93,80,18,76,Бергамот Жасмин Амбра Мускус
Gucci Bloom,11000,5,95,68,30,70,Жасмин Тубероза Роза
Gucci Guilty Pour Homme,8800,86,20,66,18,64,Лимон Лаванда Пачули Кедр
Givenchy L'Interdit,10400,6,94,78,22,76,Вишня Тубероза Пачули Ваниль
YSL Y,10900,88,20,90,10,80,Бергамот Лаванда Кедр Амбра
Valentino Born in Roma,11600,75,35,80,22,75,Морская_соль Лаванда Ваниль Кожа
Azzaro The Most Wanted,8900,88,22,84,18,88,Мускатный_орех Ваниль Амбра
Montblanc Explorer,6500,88,15,75,15,70,Бергамот Кожа Пачули Амбра
Hugo Boss Bottled,6200,87,16,80,6,62,Лимон Ваниль Кедр Сандал
Calvin Klein CK One,3900,52,52,78,8,38,Лимон Ананас Жасмин Мускус
Davidoff Cool Water,3500,90,12,74,5,45,Морская_соль Лаванда Мускус
Issey Miyake L'Eau d'Issey,7600,20,85,66,25,58,Лимон Роза Мускус
Kenzo Flower,7400,8,92,58,35,70,Роза Ваниль Мускус
Mugler Angel,10200,10,92,68,55,95,Малина Пачули Ваниль Кофе
Guerlain L'Homme Idéal,10600,84,28,60,40,74,Миндаль Вишня Кожа Сандал
Amouage Interlude Man,31000,85,25,45,92,98,Перец Уд Амбра Кожа
Amouage Reflection Man,30000,70,42,55,75,85,Жасмин Ирис Сандал
Nishane Hacivat,22000,68,45,68,70,90,Ананас Грейпфрут Кедр Пачули
Memo Irish Leather,23000,72,38,38,90,86,Перец Ирис Кожа
Ex Nihilo Fleur Narcotique,26000,28,80,62,80,82,Бергамот Жасмин Мускус Амбра
Juliette Has A Gun Not A Perfume,9900,45,62,60,65,55,Амбра Мускус
Escentric Molecules 01,9800,50,50,70,75,48,Кедр Мускус
Maison Margiela By the Fireplace,13800,60,48,72,60,75,Перец Ваниль Кедр
Frederic Malle Portrait of a Lady,34000,25,82,52,85,95,Роза Пачули Сандал Амбра
Penhaligon's Halfeti,28000,66,48,42,88,90,Грейпфрут Роза Уд Кожа
Thomas Kosmala No 4,13000,55,50,58,62,84,Бергамот Морская_соль Амбра Мускус`.split('\n').forEach(l=>{const [n,p,m,f,po,ni,st,r]=l.split(',');P.push([n,+p,+m,+f,+po,+ni,+st,r.split(' ').map(x=>A(x.replace('_',' ')))])});
P.push(['Gagarin Vanilla Exclusive',14900,55,58,86,78,89,[A('Бергамот'),A('Кофе'),A('Ваниль'),A('Амбра'),A('Сандал')]]);

// собственные дизайны флаконов: форма и цвет зависят от названия
const SH=['M10 30h40v52q0 6-6 6H16q-6 0-6-6z','M30 28a30 30 0 1 1-.1 0z','M18 28h24l10 60H8z','M14 28h32q6 30 0 60H14q-6-30 0-60z','M8 44l14-16h16l14 16v32L38 88H22L8 76z','M20 26h20v62H20z'];
const svg=b=>{const h=[...b.n].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7),d=SH[h%6],col=`hsl(${h%360} 65% 48%)`,id='c'+h+'_'+b.v,y=88-60*b.v/100,gg=b.n.startsWith('Gagarin');
return`<svg width="60" height="92" viewBox="0 0 60 92" style="flex:none"><clipPath id="${id}"><path d="${d}"/></clipPath><rect x="0" y="${y}" width="60" height="92" fill="${gg?'#e2b04a':col}" clip-path="url(#${id})"/><path d="${d}" fill="none" stroke="var(--ink)" stroke-width="2"/><rect x="25" y="20" width="10" height="9" fill="var(--mut)"/><rect x="${h%2?19:22}" y="${4+h%5}" width="${h%2?22:16}" height="${17-h%5}" rx="${h%3*4}" fill="var(--ink)"/><rect x="17" y="52" width="26" height="18" rx="2" fill="var(--card)"/><text x="30" y="65" font-size="11" text-anchor="middle" fill="var(--ink)">${gg?'★':clean(b.n)[0]}</text>${gg?'<ellipse cx="30" cy="61" rx="17" ry="6" fill="none" stroke="#5b3f8c" transform="rotate(-20 30 61)"/>':''}<path d="M16 38v36" stroke="#fff" stroke-width="3" opacity=".45"/></svg>`};
const card0=card;card=(b,e)=>card0(b,e).replace(/<div class="bt"[^>]*><\/div>/,()=>svg(b));

// сезоны, коллекция, награды, сюрприз
const season=()=>[['Весна',b=>b.f>b.m],['Лето',b=>b.st<60],['Осень',b=>b.ni>=65],['Зима',b=>b.st>=75]][Math.floor(G.day/7)%4];
const value0=value;value=b=>value0(b)*(season()[1](b)?1.25:1);
const AW=[['Первые 10 ароматов',()=>G.seen.length>=10,10000],['30 ароматов',()=>G.seen.length>=30,30000],['Алхимик: 5 своих духов',()=>G.made>=5,15000],['Гуру: репутация 80',()=>G.rep>=80,20000],['Миллионер',()=>G.money>=1e6,50000],['Нашёл Гагарина',()=>G.seen.includes('Gagarin Vanilla Exclusive'),12000]];
function box(){if(G.money<9000)return say('Не хватает денег.');G.money-=9000;const p=R(P.length),q=Math.random()<.3?1+R(3):0;G.shelf.push({...bottle(p),q,v:30+R(8)*10});say('В коробке: '+P[p][0]);draw()}

// аккаунты и общие комнаты (Firebase)
let db,me,room='',RL={},CH={},MB={},FR={},timer;
if(window.firebase&&window.FB?.apiKey){firebase.initializeApp(FB);db=firebase.database();firebase.auth().onAuthStateChanged(async u=>{if(!u){me=null;return draw()}me=u;const s=(await db.ref('saves/'+u.uid).get()).val();if(s)G=JSON.parse(s);else if(G.owner&&G.owner!==u.uid){G=fresh();G.lots=[];G.debt=0;offers();order()}G.owner=u.uid;fix();
db.ref('inbox/'+u.uid).on('child_added',x=>{const m=x.val();x.ref.remove();if(m.money)G.money+=num(m.money,0,1e7);if(m.b)G.shelf.push(parse(m.b));say(m.b?'Друг прислал вам флакон!':'Ваш лот купили!');draw()});
db.ref('users/'+u.uid+'/friends').on('value',x=>{FR=x.val()||{};draw()});if(G.room)enter(G.room);draw()})}
function fix(){G.seen||=[];G.aw||=[];G.id||=me?.uid;G.lots||=[];I.forEach((_,i)=>{G.ing[i]??=0;G.trend[i]??=1})}
const parse=j=>{const b=JSON.parse(j);return{n:clean(b.n),base:num(b.base,1,1e7),m:num(b.m),f:num(b.f),po:num(b.po),ni:num(b.ni),st:num(b.st),v:num(b.v),q:num(b.q,0,3),r:b.r.filter(i=>I[i])}};
const login0=()=>{const l=$('lg').value.trim().toLowerCase(),p=$('pw').value;if(!/^[a-z0-9_]{3,16}$/.test(l)||p.length<6)return say('Логин: 3–16 латинских букв или цифр. Пароль от 6 знаков.');return[l,l+'@flakon.game',p]};
async function auth(nw){const x=login0();if(!x)return;try{if(nw){const c=await firebase.auth().createUserWithEmailAndPassword(x[1],x[2]);await db.ref('names/'+x[0]).set(c.user.uid);await db.ref('users/'+c.user.uid+'/nick').set(x[0])}else await firebase.auth().signInWithEmailAndPassword(x[1],x[2])}catch(e){say('Не вышло: '+e.code)}}
const nick=()=>me.email.split('@')[0];
function enter(c){c=clean(c||$('code').value).trim().toLowerCase().replace(/[^a-z0-9]/g,'')||Math.random().toString(36).slice(2,8);exit();room=G.room=c;const r=db.ref('rooms/'+c);r.child('lots').on('value',x=>{RL=x.val()||{};draw()});r.child('chat').limitToLast(8).on('value',x=>{CH=x.val()||{};draw()});r.child('members/'+me.uid).set(nick());r.child('members').on('value',x=>{MB=x.val()||{};draw()})}
function exit(){if(room)['lots','chat','members'].forEach(k=>db.ref('rooms/'+room+'/'+k).off());room=G.room='';RL={};CH={};MB={};draw()}
function talk(){const t=clean($('say').value);if(t)db.ref('rooms/'+room+'/chat').push(clean(nick()+': '+t));$('say').value=''}
function sale(){const k=+$('lotk').value,price=num($('price').value,0,1e7),b=G.shelf[k];if(!b||!price)return say('Выберите флакон и цену.');G.shelf.splice(k,1);db.ref('rooms/'+room+'/lots').push({s:me.uid,n:nick(),price,j:JSON.stringify(b)});draw()}
async function take(id){const l=RL[id],mine=l.s===me.uid,price=num(l.price,1,1e7);if(!mine&&G.money<price)return say('Не хватает денег.');const ref=db.ref('rooms/'+room+'/lots/'+id),t=await ref.transaction(c=>c===null?c:c.buyer?undefined:{...c,buyer:me.uid});if(!t.committed||t.snapshot.val()?.buyer!==me.uid)return say('Лот уже забрали.');G.shelf.push(parse(l.j));if(!mine){G.money-=price;db.ref('inbox/'+l.s).push({money:price})}ref.remove();draw()}
async function addf(){const id=(await db.ref('names/'+clean($('fn').value).trim().toLowerCase()).get()).val();if(!id||id===me.uid)return say('Игрок не найден.');await db.ref('users/'+me.uid+'/friends/'+id).set(true);say('Друг добавлен.')}
async function look(id){const u=(await db.ref('users/'+id).get()).val()||{};say(`${clean(u.nick)}: ${F(num(u.money,0,1e9))}, репутация ${num(u.rep)}, коллекция ${num(u.seen,0,999)}`)}
function gift(id){const b=G.shelf.shift();if(!b)return say('Полка пуста.');db.ref('inbox/'+id).push({b:JSON.stringify(b)});say('Отправлен первый флакон с полки.');draw()}
V.net=()=>{if(!db)return'<div class="c">Онлайн не настроен: заполните config.js.</div>';if(!me)return`<div class="c"><h3>Аккаунт</h3><input id="lg" placeholder="Логин"><input id="pw" type="password" placeholder="Пароль">${btn('auth()','Войти','p')+btn('auth(1)','Регистрация')}</div>`;
const prof=`<div class="c"><h3>Профиль ${nick()}</h3><p>Коллекция ${G.seen.length} из ${P.length}. Награды: ${G.aw.map(i=>AW[i][0]).join(', ')||'пока нет'}</p><input id="fn" placeholder="Логин друга">${btn('addf()','Добавить')}${Object.keys(FR).map((id,i)=>`<div class="r"><span>Друг ${i+1}</span><span>${btn(`look('${clean(id)}')`,'Профиль')+btn(`gift('${clean(id)}')`,'Подарить')}</span></div>`).join('')}${btn('firebase.auth().signOut();exit()','Выйти из аккаунта')}</div>`;
if(!room)return prof+`<div class="c"><h3>Комнаты</h3><input id="code" placeholder="Код (пусто: новая)">${btn('enter()','Войти','p')}</div>`;
return prof+`<div class="c"><h3>Комната ${room}</h3><small>${Object.values(MB).map(clean).join(', ')}</small>${Object.values(CH).map(x=>`<div>${clean(x)}</div>`).join('')}<input id="say" placeholder="Сообщение">${btn('talk()','Отправить')+btn('exit()','Покинуть')}</div><div class="c"><h3>Продать</h3><select id="lotk" style="max-width:100%">${G.shelf.map((b,k)=>`<option value="${k}">${b.n}</option>`).join('')}</select><input id="price" type="number" placeholder="Цена">${btn('sale()','Выставить','p')}</div>`+Object.entries(RL).map(([id,l])=>card(parse(l.j),`<p><b>${F(num(l.price,0,1e7))}</b>, ${clean(l.n)}</p>${btn(`take('${clean(id)}')`,l.s===me.uid?'Снять':'Купить','p')}`)).join('')};
const m1=V.market;V.market=()=>`<div class="c"><h3>${season()[0]}</h3><p>Сезонные ароматы дороже на 25%.</p>${btn('box()','Коробка-сюрприз 9 000 ₽','p')}</div>`+m1();
const save0=save;save=()=>{G.shelf.forEach(b=>{if(P.some(p=>p[0]===b.n)&&!G.seen.includes(b.n))G.seen.push(b.n)});AW.forEach((a,i)=>{if(!G.aw.includes(i)&&a[1]()){G.aw.push(i);G.money+=a[2];say('Награда: '+a[0]+', +'+F(a[2]))}});save0();if(me&&G.owner===me.uid){clearTimeout(timer);timer=setTimeout(()=>{db.ref('saves/'+me.uid).set(JSON.stringify(G));db.ref('users/'+me.uid).update({money:G.money,rep:G.rep,seen:G.seen.length})},1500)}};
const dr=draw;draw=()=>{const k=['lg','pw','fn'].map(i=>[i,$(i)?.value]);dr();k.forEach(([i,v])=>{if($(i)&&v)$(i).value=v})};
fix();draw();if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');
