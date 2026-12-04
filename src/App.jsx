import React, { useMemo, useState } from 'react';
import { Search, ShoppingBag, UserRound, Menu, MapPin, Mail, Phone, Truck, ShieldCheck, RotateCcw, Headphones, Star, ArrowRight, Heart, ChevronDown } from 'lucide-react';

const fruitProducts = [
  {name:'Grapes', type:'Fruits', price:4.99, image:'photo-1537640538966-79f369143f8f'},
  {name:'Raspberries', type:'Fruits', price:4.99, image:'photo- berry'},
  {name:'Apricots', type:'Fruits', price:4.99, image:'photo-1629828874514-c1e5103e6b3b'},
  {name:'Banana', type:'Fruits', price:4.99, image:'photo-1571771894821-ce9b6c11b08e'},
  {name:'Oranges', type:'Fruits', price:4.99, image:'photo-1547514701-42782101795e'},
  {name:'Apple', type:'Fruits', price:4.99, image:'photo-1560806887-1e4cd0b6cbd6'},
  {name:'Strawberry', type:'Fruits', price:5.49, image:'photo- strawberries'},
  {name:'Fresh Lemon', type:'Fruits', price:3.99, image:'photo-1590502593747-42a996133562'}
];
const vegProducts = [
  {name:'Parsley', type:'Vegetables', price:4.99, image:'photo-1580327344181-c1163234e5a0'},
  {name:'Fresh Broccoli', type:'Vegetables', price:5.99, image:'photo-1459411621453-7b03977f4bfc'},
  {name:'Bell Pepper', type:'Vegetables', price:7.99, image:'photo-1563565375-f3fdfdbefa83'},
  {name:'Potatoes', type:'Vegetables', price:3.99, image:'photo-1518977676601-b53f82ber2'},
  {name:'Tomatoes', type:'Vegetables', price:4.49, image:'photo-1546094096-0df4bcaaa337'},
  {name:'Carrots', type:'Vegetables', price:3.49, image:'photo-1445282768818-728615cc910a'},
  {name:'Fresh Spinach', type:'Vegetables', price:4.99, image:'photo-1576045057995-568f588f82fb'},
  {name:'Cauliflower', type:'Vegetables', price:5.49, image:'photo-1568584711075-3d021a7c3ca3'}
];
const photo = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=700&q=85`;

function ProductCard({item, add}) {
  return <article className="product-card">
    <div className="product-image"><span className="tag">{item.type}</span><img src={photo(item.image)} alt={item.name} onError={e=>{e.currentTarget.src='https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=700&q=80'}} /></div>
    <div className="product-info"><h3>{item.name}</h3><p>Fresh, healthy and carefully selected produce for your everyday meals.</p><div className="product-bottom"><strong>${item.price.toFixed(2)} <small>/ kg</small></strong><button className="cart-btn" onClick={()=>add(item)}><ShoppingBag size={16}/> Add to cart</button></div></div>
  </article>;
}
function App() {
  const [cart,setCart] = useState([]);
  const [query,setQuery] = useState('');
  const [active,setActive] = useState('All');
  const [mobileOpen,setMobileOpen] = useState(false);
  const [email,setEmail] = useState('');
  const [subscribed,setSubscribed] = useState(false);
  const count = cart.reduce((n,x)=>n+x.qty,0);
  const products = useMemo(()=>[...fruitProducts,...vegProducts].filter(p=>(active==='All'||p.type===active)&&p.name.toLowerCase().includes(query.toLowerCase())),[active,query]);
  const add = (item)=>setCart(old=>{const found=old.find(x=>x.name===item.name);return found?old.map(x=>x.name===item.name?{...x,qty:x.qty+1}:x):[...old,{...item,qty:1}]});
  return <div>
    <div className="topbar"><div className="container top-inner"><div><span><MapPin size={15}/> 123 Street, New York</span><span><Mail size={15}/> Email@Example.com</span></div><div className="top-links"><a href="#privacy">Privacy Policy</a><a href="#terms">Terms of Use</a><a href="#sales">Sales and Refunds</a></div></div></div>
    <header className="header"><div className="container nav-wrap">
      <a className="logo" href="#"><span>Fruitables</span><small>Fresh & Organic</small></a>
      <button className="mobile-menu" onClick={()=>setMobileOpen(!mobileOpen)}><Menu/></button>
      <nav className={mobileOpen?'nav open':'nav'}><a className="selected" href="#">Home</a><a href="#shop">Shop</a><a href="#products">Products</a><a href="#testimonial">Testimonials</a><a href="#contact">Contact</a></nav>
      <div className="nav-actions"><button className="icon-btn" aria-label="Search" onClick={()=>document.getElementById('product-search')?.focus()}><Search/></button><button className="icon-btn user"><UserRound/></button><button className="icon-btn cart-icon" onClick={()=>alert(cart.length?cart.map(x=>`${x.name} × ${x.qty}`).join('\\n'):'Your cart is empty')}><ShoppingBag/><b>{count}</b></button></div>
    </div></header>
    <main>
      <section className="hero"><div className="container hero-grid"><div className="hero-copy"><p className="eyebrow">100% Organic Foods</p><h1>Organic Veggies &<br/><em>Fruits Foods</em></h1><div className="search-box"><input id="product-search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search fresh products..."/><button onClick={()=>document.getElementById('products')?.scrollIntoView({behavior:'smooth'})}>Submit Now</button></div></div><div className="hero-visual"><div className="hero-photo"><img src={photo('photo-1542838132-92c53300491e')} alt="Fresh fruits and vegetables"/></div><div className="round-label">FRESH<br/>ORGANIC</div></div></div></section>
      <section className="features container">{[[Truck,'Free Shipping','Free on orders over $300'],[ShieldCheck,'Security Payment','100% secure payment'],[RotateCcw,'30 Day Return','30 day money guarantee'],[Headphones,'24/7 Support','Support every time fast']].map(([Icon,title,desc])=><div className="feature" key={title}><div className="feature-icon"><Icon/></div><h3>{title}</h3><p>{desc}</p></div>)}</section>
      <section className="section container" id="products"><div className="section-heading"><div><p className="eyebrow">Fresh from our farm</p><h2>Our Organic Products</h2></div><div className="filters">{['All','Fruits','Vegetables'].map(x=><button key={x} className={active===x?'active':''} onClick={()=>setActive(x)}>{x}</button>)}</div></div><div className="product-grid">{products.map((p,i)=><ProductCard item={p} add={add} key={p.name}/>)}</div>{products.length===0&&<p className="empty">No products found. Try another search.</p>}</section>
      <section className="promo-strip container"><div className="promo promo-one"><div><span>Fresh & juicy</span><h2>Fresh Apples</h2><strong>20% OFF</strong></div><img src={photo('photo-1560806887-1e4cd0b6cbd6')} alt="Apples"/></div><div className="promo promo-two"><div><span>Nature's goodness</span><h2>Tasty Fruits</h2><strong>Free delivery</strong></div><img src={photo('photo-1490474418585-ba9bad8fd0ea')} alt="Fruit bowl"/></div><div className="promo promo-three"><div><span>Healthy choices</span><h2>Exotic Veggies</h2><strong>Discount 30%</strong></div><img src={photo('photo-1540420773420-3366772f4999')} alt="Vegetables"/></div></section>
      <section className="section container" id="shop"><div className="section-heading"><div><p className="eyebrow">Picked for you</p><h2>Fresh Organic Vegetables</h2></div><a className="text-link" href="#products">View all products <ArrowRight size={17}/></a></div><div className="product-grid">{vegProducts.slice(0,4).map(p=><ProductCard item={p} add={add} key={p.name}/>)}</div></section>
      <section className="bestseller"><div className="container"><div className="section-heading"><div><p className="eyebrow">Customer favourites</p><h2>Bestseller Products</h2><p className="muted">Handpicked fresh produce, loved by our customers.</p></div></div><div className="best-grid">{[...vegProducts.slice(4),...fruitProducts.slice(0,2)].map(p=><div className="best-card" key={p.name}><img src={photo(p.image)} alt={p.name}/><div><h3>{p.name}</h3><div className="stars">★★★★★</div><strong>${p.price.toFixed(2)}</strong><button onClick={()=>add(p)}> <ShoppingBag size={15}/> Add to cart</button></div></div>)}</div></div></section>
      <section className="stats"><div className="container stats-grid">{[['♙','Satisfied customers','1963'],['♡','Quality of service','99%'],['✧','Quality certificates','33'],['▣','Available Products','789']].map(([ico,label,num])=><div className="stat" key={label}><span>{ico}</span><p>{label}</p><strong>{num}</strong></div>)}</div></section>
      <section className="section container testimonial" id="testimonial"><div className="center-heading"><p className="eyebrow">Testimonials</p><h2>Our Client Saying!</h2><p className="muted">Real stories from people who love fresh food.</p></div><div className="quote-grid">{['Fresh produce and amazing quality. My family loves every order!','The vegetables arrive crisp and fresh. Great service every time.','A lovely range of organic fruits at a great price. Highly recommended!'].map((q,i)=><div className="quote" key={i}><div className="stars">★★★★★</div><p>“{q}”</p><div className="customer"><img src={photo(['photo-1534528741775-53994a69daeb','photo-1500648767791-00dcc994a43e','photo-1531123897727-8f129e1688ce'][i])} alt="Customer"/><div><b>{['Sarah M.','David R.','Emily K.'][i]}</b><small>Happy customer</small></div></div></div>)}</div></section>
      <section className="newsletter"><div className="container newsletter-inner"><div><h2>Fresh products, straight to your inbox</h2><p>Subscribe for updates, offers and seasonal favourites.</p></div><form onSubmit={e=>{e.preventDefault();if(email.includes('@'))setSubscribed(true)}}><input type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="Your email address"/><button>{subscribed?'Subscribed!':'Subscribe Now'}</button></form></div></section>
    </main>
    <footer id="contact"><div className="container footer-grid"><div className="footer-brand"><a className="logo" href="#"><span>Fruitables</span><small>Fresh & Organic</small></a><p>Bringing fresh, healthy and organic goodness to your table every day.</p></div><div><h3>Shop Info</h3><a href="#about">About Us</a><a href="#contact">Contact Us</a><a href="#privacy">Privacy Policy</a><a href="#terms">Terms & Conditions</a><a href="#returns">Return Policy</a></div><div><h3>Account</h3><a href="#account">My Account</a><a href="#shop">Shop details</a><a href="#cart">Shopping Cart ({count})</a><a href="#wishlist">Wishlist</a><a href="#orders">Order History</a></div><div><h3>Contact</h3><p><MapPin size={15}/> 1429 Netus Rd, New York</p><p><Mail size={15}/> hello@fruitables.com</p><p><Phone size={15}/> +0123 4567 8910</p></div></div><div className="copyright"><div className="container">© 2026 <b>Fruitables</b>. All rights reserved. <span>Fresh food. Happy life.</span></div></div></footer>
  </div>;
}
export default App;