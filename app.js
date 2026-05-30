const anime=[
{name:'أنمي 1',desc:'وصف تجريبي'},
{name:'أنمي 2',desc:'وصف تجريبي'},
{name:'أنمي 3',desc:'وصف تجريبي'}
];
const c=document.getElementById('anime-list');
if(c){anime.forEach(a=>{
const d=document.createElement('div');
d.className='card';
d.innerHTML=`<h3>${a.name}</h3><p>${a.desc}</p>`;
c.appendChild(d);
});}