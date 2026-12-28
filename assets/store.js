/* ---------- STORE SETTINGS (used by index.html and checkout.html) ----------
   price: in US dollars; must match the price set at Payhip.
   code:  Payhip product code (the part after payhip.com/b/). */
const STORE={
  ebook: {name:'Ebook',            price: 9.99,img:'kindle',files:'EPUB and PDF',code:'Wl3pY'},
  bundle:{name:'Ebook + audiobook',price:19.99,img:'bundle',files:'EPUB, PDF and MP3',code:'pTtrH'},
  audio: {name:'Audiobook',        price:13.99,img:'audio',files:'MP3, 4 hours 45 minutes',code:'69JwD'}
};
