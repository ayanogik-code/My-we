
const anime=[
{title:'Shadow Hero',genre:'Action',img:'https://picsum.photos/400/600?21'},
{title:'Fantasy World',genre:'Fantasy',img:'https://picsum.photos/400/600?22'},
{title:'Ocean Quest',genre:'Adventure',img:'https://picsum.photos/400/600?23'},
{title:'Dark Legend',genre:'Drama',img:'https://picsum.photos/400/600?24'},
{title:'Sky Warriors',genre:'Action',img:'https://picsum.photos/400/600?25'},
{title:'Magic Kingdom',genre:'Fantasy',img:'https://picsum.photos/400/600?26'},
{title:'Fire Blade',genre:'Action',img:'https://picsum.photos/400/600?27'},
{title:'Moon Story',genre:'Drama',img:'https://picsum.photos/400/600?28'}
];
function render(list){
const box=document.getElementById('cards'); if(!box) return;
box.innerHTML='';
list.forEach(a=>box.innerHTML+=`<div class="card"><img src="${a.img}"><h3>${a.title}</h3><p>${a.genre}</p><button onclick="fav('${a.title}')">مفضلة</button></div>`);
}
function fav(n){let f=JSON.parse(localStorage.getItem('fav')||'[]'); if(!f.includes(n))f.push(n); localStorage.setItem('fav',JSON.stringify(f));}
render(anime);
const s=document.getElementById('search');
if(s)s.oninput=e=>render(anime.filter(x=>x.title.toLowerCase().includes(e.target.value.toLowerCase())));
const fb=document.getElementById('favorites');
if(fb){JSON.parse(localStorage.getItem('fav')||'[]').forEach(x=>fb.innerHTML+=`<div class='card'><h3>${x}</h3></div>`);}
