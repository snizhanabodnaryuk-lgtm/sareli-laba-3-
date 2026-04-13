// ТОВАРИ
let products = [
    {name:"Бенто торт", price:300, type:"cake", img:"img/bento.jpg"},
    {name: "Торт Наполеон", price: 350, type: "cake", img: "img/napoleon.jpg" },
    {name: "Торт дубайській шоколад", price: 400, type: "cake", img: "img/tart dubai.jpg" },
    {name: "Торт фісташка малина", price: 400, type: "cake", img: "img/maluna.jpg" },
    

    {name:"Чізкейк-барси снікерс", price:250, type:"cheesecake-bars", img:"img/snickers.jpg"},
    {name:"Чізкейк-барси полуниця-ваніль", price:260, type:"cheesecake-bars", img:"img/polunytsya.jpg"},
    {name:"Чізкейк-барси лотус", price:280, type:"cheesecake-bars", img:"img/lotus.jpg"},

    {name: "Чізкейк-дубйській щоколад", price: 250, type: "cheesecake", img: "img/dubai.jpg" },
    {name:"Чізкейк-снікерс", price:250, type:"cheesecake", img:"img/cheesecakess.jpg"},

    {name:"Мадлени", price:150, type:"other", img:"img/madleny.jpg"},
    {name:"Горішки", price:120, type:"other", img:"img/gorishky.jpg"},
    {name: "Тістечко картопля кантрі", price: 140, type: "other", img: "img/potato.jpg" }
];
let cart = [];

// ВИВІД ТОВАРІВ
function renderProducts(list){
    let container = document.getElementById("products");
    container.innerHTML = "";

    list.forEach(p=>{
        container.innerHTML += `
        <div class="card">
            <img src="${p.img}" width="100%">
            <h4>${p.name}</h4>
            <p>${p.price} грн</p>
            <button onclick="addToCart('${p.name}')">Купити</button>
        </div>`;
    });
}

renderProducts(products);

// ФІЛЬТР
function filterProducts(type){
    if(type==="all") renderProducts(products);
    else renderProducts(products.filter(p=>p.type===type));
}

// СОРТУВАННЯ
function sortProducts(type){
    let sorted = [...products];

    if(type==="name"){
        sorted.sort((a,b)=>a.name.localeCompare(b.name));
    }
    if(type==="price"){
        sorted.sort((a,b)=>a.price-b.price);
    }

    renderProducts(sorted);
}

// ================== НОВИЙ КОШИК ==================
let cartItems = {}; // {name: {price, qty}}

function addToCart(name){
    let product = products.find(p=>p.name===name);

    if(cartItems[name]){
        cartItems[name].qty++;
    } else {
        cartItems[name] = {price: product.price, qty: 1};
    }

    renderCart();
}

function renderCart(){
    let cartDiv = document.getElementById("cart");
    cartDiv.innerHTML = "<h3>Кошик</h3>";

    let total = 0;

    for(let name in cartItems){
        let item = cartItems[name];
        let sum = item.price * item.qty;
        total += sum;

        cartDiv.innerHTML += `
        <div class="cart-item">
            <b>${name}</b><br>
            ${item.price} грн × 
            <button onclick="changeQty('${name}', -1)">-</button>
            ${item.qty}
            <button onclick="changeQty('${name}', 1)">+</button>
            = ${sum} грн
            <button onclick="removeItem('${name}')">❌</button>
        </div>
        `;
    }

    cartDiv.innerHTML += `<hr><b>Разом: ${total} грн</b><br>
    <button onclick="sendOrder()">Відправити замовлення</button>`;
}

function changeQty(name, delta){
    cartItems[name].qty += delta;
    if(cartItems[name].qty <= 0) delete cartItems[name];
    renderCart();
}

function removeItem(name){
    delete cartItems[name];
    renderCart();
}

function sendOrder(){
    alert("Замовлення відправлено!");
}

function toggleCart(){
    let c = document.getElementById("cart");
    c.style.display = c.style.display==="block"?"none":"block";
}

// МОДАЛКА
function openAuth(){
    document.getElementById("authModal").style.display="block";
}
function closeAuth(){
    document.getElementById("authModal").style.display="none";
}

// ================== НОВИНИ PRO ==================
let allNews = [
    {title:"Знижки!", text:"-20% на торти", important:true, date:new Date()},
    {title:"Новий торт", text:"Торт дубайський шоколад", important:false, date:new Date()},
    {title:"Мадлени в наявності", text:"Свіжа партія!", important:false, date:new Date()},
    {title:"Акція на чізкейки", text:"При купівлі 2 — третій у подарунок", important:true, date:new Date()}
];

let newsIndex = 0;

function loadNews(count=2){
    let newsDiv = document.getElementById("newsList");

    for(let i=0;i<count && newsIndex<allNews.length;i++,newsIndex++){
        let n = allNews[newsIndex];

        newsDiv.innerHTML += `
        <div class="news-item">
            <h4 style="font-weight:${n.important?'bold':'normal'}"
                onclick="toggleNews(this)">
                ${n.title} (${n.date.getHours()}:${n.date.getMinutes()})
            </h4>
            <p class="hidden">${n.text}</p>
        </div>`;
    }

    if(newsIndex < allNews.length){
        newsDiv.innerHTML += `<button onclick="loadNews(2)">Більше</button>`;
    }
}

function toggleNews(el){
    el.nextElementSibling.classList.toggle("hidden");
}

loadNews();
// ПІДПИСКА
setTimeout(()=>{
    if(!localStorage.getItem("sub")){
        document.getElementById("subscribe").classList.remove("hidden");
    }
},3000);

function acceptSub(){
    localStorage.setItem("sub", true);
    document.getElementById("subscribe").style.display="none";
}
function declineSub(){
    document.getElementById("subscribe").style.display="none";
}

// РЕКЛАМА
setTimeout(()=>{
    document.getElementById("adModal").style.display="block";

    let time=5;
    let btn = document.getElementById("closeAd");

    let interval = setInterval(()=>{
        time--;
        btn.textContent = "Закрити ("+time+")";

        if(time===0){
            btn.disabled=false;
            clearInterval(interval);
        }
    },1000);

    btn.onclick=()=>{
        document.getElementById("adModal").style.display="none";
    }

},5000);

// КНОПКА ВГОРУ
function scrollToTop(){
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

window.onscroll = function(){
    let btn = document.getElementById("topBtn");

    if(document.documentElement.scrollTop > window.innerHeight * 0.66){
        btn.style.display = "block";
    } else {
        btn.style.display = "none";
    }
};
// ПОШУК
document.getElementById("search").addEventListener("input", function() {
    const query = this.value.toLowerCase();

    // Фільтруємо товари по назві
    const filtered = products.filter(p => p.name.toLowerCase().includes(query));

    renderProducts(filtered);
});
// =================  ГРАФІКИ =================
const canvas = document.getElementById("chartCanvas");
const ctx = canvas.getContext("2d");

function resizeCanvas(){
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function getStats(){
    let stats = {};
    for(let name in cartItems){
        stats[name] = cartItems[name].qty;
    }
    return stats;
}

function showChart(type){
    resizeCanvas();
    ctx.clearRect(0,0,canvas.width,canvas.height);

    let stats = getStats();
    let labels = Object.keys(stats);
    let data = Object.values(stats);

    if(labels.length === 0){
        ctx.font = "18px Poppins";
        ctx.fillText("Додайте товари у кошик для відображення статистики", 30, 50);
        return;
    }

    if(type==="pie") drawPie(labels,data);
    if(type==="bar") drawBar(labels,data);
    if(type==="line") drawLine(labels,data);
}

// ----- PIE -----
function drawPie(labels,data){
    let total = data.reduce((a,b)=>a+b,0);
    let start = 0;
    let cx = canvas.width/2;
    let cy = canvas.height/2;
    let radius = Math.min(cx,cy)-40;

    data.forEach((val,i)=>{
        let slice = (val/total)*2*Math.PI;
        ctx.beginPath();
        ctx.moveTo(cx,cy);
        ctx.arc(cx,cy,radius,start,start+slice);
        ctx.closePath();
        ctx.fillStyle = randomColor(i);
        ctx.fill();
        start+=slice;
    });

    drawLegend(labels);
}

// ----- BAR -----
function drawBar(labels,data){
    let max = Math.max(...data);
    let w = canvas.width/(data.length+1);

    data.forEach((val,i)=>{
        let h = (val/max)*(canvas.height-100);
        ctx.fillStyle = randomColor(i);
        ctx.fillRect(w*(i+1), canvas.height-h-40, 50, h);
        ctx.fillText(val, w*(i+1)+15, canvas.height-h-45);
    });

    drawLegend(labels);
}

// ----- LINE -----
function drawLine(labels,data){
    let max = Math.max(...data);
    let step = canvas.width/(data.length+1);

    ctx.beginPath();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#14448E";

    data.forEach((val,i)=>{
        let x = step*(i+1);
        let y = canvas.height - (val/max)*(canvas.height-100) - 40;
        if(i===0) ctx.moveTo(x,y);
        else ctx.lineTo(x,y);

        ctx.fillText(val, x-5, y-10);
    });

    ctx.stroke();
    drawLegend(labels);
}

// ----- ЛЕГЕНДА -----
function drawLegend(labels){
    ctx.font = "14px Poppins";
    labels.forEach((l,i)=>{
        ctx.fillStyle = randomColor(i);
        ctx.fillRect(20, 20+i*22, 15, 15);
        ctx.fillStyle = "#000";
        ctx.fillText(l, 45, 32+i*22);
    });
}

function randomColor(i){
    const colors = ["#FF6384","#36A2EB","#FFCE56","#4BC0C0","#9966FF","#FF9F40"];
    return colors[i % colors.length];
}
renderCart(showChart(document.getElementById("chartType").value));