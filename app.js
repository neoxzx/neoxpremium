const waAdmin = text => 'https://wa.me/6285111324056?text=' + encodeURIComponent(text)
const $=id=>document.getElementById(id)
if($('rings'))$('rings').innerHTML=Array.from({length:32},(_,i)=>'<ellipse cx="845" cy="204" rx="420" ry="134" transform="rotate('+(-47+i*1.7)+' 845 204)" stroke="#ffffff" stroke-opacity=".12" fill="none"/>').join('')
const products=[
 [
  "Adobe Express",
  "Desain",
  "Ex",
  "#d63d3d",
  "#fff",
  "adobe sxpres",
  "logos/adobe-express.svg",
  "adobe.com",
  "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/fc/60/04/fc6004de-2ed5-9f0a-3f0e-2bf09bbcf883/AppIconSpark-0-1x_U007emarketing-0-8-0-0-85-220-0.png/180x180bb.png"
 ],
 [
  "Alight Motion",
  "Editing",
  "AM",
  "#007977",
  "#fff",
  "",
  "logos/alight-motion.svg",
  "alightmotion.com",
  "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/16/cf/f1/16cff12f-081a-f4e7-6521-f66e684827f4/Placeholder.mill/180x180bb.png"
 ],
 [
  "Apple Music",
  "Musik",
  "♫",
  "#db2556",
  "#fff",
  "",
  "logos/apple-music.svg",
  "music.apple.com",
  ""
 ],
 [
  "BeautyPlus",
  "Editing",
  "B+",
  "#c33279",
  "#fff",
  "",
  "logos/beautyplus.svg",
  "beautyplus.com",
  "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/c5/cf/28/c5cf289a-7b8f-679e-0615-6521fc20f596/AppIcon-0-0-1x_U007emarketing-0-6-0-0-85-220.png/180x180bb.png"
 ],
 [
  "Blackbox AI",
  "AI",
  "Bx",
  "#121212",
  "#fff",
  "",
  "logos/blackbox-ai.svg",
  "blackbox.ai",
  "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/d3/29/0c/d3290c48-3527-748f-8594-7be385b11dba/AppIcon-0-0-1x_U007epad-0-1-85-220.png/180x180bb.png"
 ],
 [
  "Brainly",
  "Belajar",
  "Br",
  "#067889",
  "#fff",
  "",
  "logos/brainly.svg",
  "brainly.com",
  "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/9c/df/25/9cdf2569-b6e1-0b39-a221-82b5acb229b6/BrainlyAppIcon-0-0-1x_U007epad-0-11-0-85-220.png/180x180bb.png"
 ],
 [
  "Bstation",
  "Streaming",
  "B",
  "#0780b6",
  "#fff",
  "",
  "logos/bstation.svg",
  "bilibili.tv",
  "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/e6/06/1d/e6061de0-5181-38bf-d35c-a37de641b65f/AppIcon-inter-0-0-1x_U007epad-0-1-0-85-220.png/180x180bb.png"
 ],
 [
  "CamScanner",
  "Utilitas",
  "CS",
  "#235868",
  "#fff",
  "",
  "logos/camscanner.svg",
  "camscanner.com",
  "https://is1-ssl.mzstatic.com/image/thumb/Purple112/v4/b8/87/7d/b8877d92-a960-35a5-ad33-2d4bc3ee6231/icon.png/180x180bb.png"
 ],
 [
  "Canva Pro",
  "Desain",
  "C",
  "#0378b4",
  "#fff",
  "",
  "logos/canva-pro.svg",
  "canva.com",
  "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/be/22/4d/be224d15-418e-48b9-3d53-e8a17be7417d/Placeholder.mill/180x180bb.png"
 ],
 [
  "Canva Free",
  "Desain",
  "C",
  "#00847e",
  "#fff",
  "",
  "logos/canva-free.svg",
  "canva.com",
  "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/be/22/4d/be224d15-418e-48b9-3d53-e8a17be7417d/Placeholder.mill/180x180bb.png"
 ],
 [
  "CapCut Pro",
  "Editing",
  "CC",
  "#242424",
  "#fff",
  "",
  "logos/capcut-pro.svg",
  "capcut.com",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1c/Capcut-icon.svg/1280px-Capcut-icon.svg.png"
 ],
 [
  "ChatGPT",
  "AI",
  "G",
  "#31343b",
  "#fff",
  "",
  "logos/chatgpt.svg",
  "chatgpt.com",
  ""
 ],
 [
  "ChatGPT Go",
  "AI",
  "Go",
  "#285bc9",
  "#fff",
  "",
  "logos/chatgpt-go.svg",
  "chatgpt.com",
  ""
 ],
 [
  "ChatGPT Plus",
  "AI",
  "G+",
  "#087d65",
  "#fff",
  "",
  "logos/chatgpt-plus.svg",
  "chatgpt.com",
  ""
 ],
 [
  "Claude AI",
  "AI",
  "Cl",
  "#ba5431",
  "#fff",
  "",
  "logos/claude-ai.svg",
  "claude.ai",
  ""
 ],
 [
  "Dazz Cam",
  "Editing",
  "Dz",
  "#884127",
  "#fff",
  "",
  "logos/dazz-cam.svg",
  "dazz.camera",
  ""
 ],
 [
  "Disney+",
  "Streaming",
  "D+",
  "#00566e",
  "#fff",
  "",
  "logos/disneyplus.svg",
  "disneyplus.com",
  "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/34/b9/62/34b9621d-a377-b2ed-ffce-835f0a29f637/App_Icon-marketing.lsr/180x180bb.png"
 ],
 [
  "DramaBox",
  "Streaming",
  "DB",
  "#cc2843",
  "#fff",
  "",
  "logos/dramabox.svg",
  "dramabox.com",
  "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/b2/e8/34/b2e834d3-e5e5-8047-f8f2-6754dda02579/Placeholder.mill/180x180bb.png"
 ],
 [
  "Duolingo",
  "Belajar",
  "Du",
  "#318000",
  "#fff",
  "",
  "logos/duolingo.svg",
  "duolingo.com",
  ""
 ],
 [
  "Fizzo",
  "Bacaan",
  "Fi",
  "#ba5210",
  "#fff",
  "",
  "logos/fizzo.svg",
  "fizzo.org",
  "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/12/9a/8f/129a8fd1-f50a-c12c-46fc-e1a79ba5d29d/AppIcon-0-0-1x_U007emarketing-0-3-0-0-85-220.png/180x180bb.png"
 ],
 [
  "Gamma AI",
  "AI",
  "Ga",
  "#384eb1",
  "#fff",
  "",
  "logos/gamma-ai.svg",
  "gamma.app",
  ""
 ],
 [
  "Gemini",
  "AI",
  "✦",
  "#3763bc",
  "#fff",
  "",
  "logos/gemini.svg",
  "gemini.google.com",
  "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/04/eb/fb/04ebfb38-5dcb-babe-a092-0268a25ff40a/AppIcon-0-0-1x_U007epad-0-0-0-1-0-0-sRGB-0-0-85-220.png/180x180bb.png"
 ],
 [
  "Getcontact",
  "Utilitas",
  "Gc",
  "#0764c2",
  "#fff",
  "",
  "logos/getcontact.svg",
  "getcontact.com",
  "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/26/7f/78/267f78d6-d88f-1500-f35a-ccb17a37c7f8/AppIcon-0-0-1x_U007emarketing-0-10-0-85-220.png/180x180bb.png"
 ],
 [
  "Grok AI",
  "AI",
  "Gr",
  "#060608",
  "#fff",
  "",
  "logos/grok-ai.svg",
  "grok.com",
  "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/51/bc/60/51bc6050-50c1-47ec-94df-9162c1c0c295/AppIcon-0-1x_U007epad-0-0-0-1-0-0-85-220-0.png/180x180bb.png"
 ],
 [
  "HBO Max",
  "Streaming",
  "H",
  "#1c309c",
  "#fff",
  "",
  "logos/hbo-max.svg",
  "hbomax.com",
  ""
 ],
 [
  "ibis Paint",
  "Desain",
  "iP",
  "#064a93",
  "#fff",
  "",
  "logos/ibis-paint.svg",
  "ibispaint.com",
  "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/4d/02/e8/4d02e87e-ca32-bfec-3451-773eb64bfe80/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/180x180bb.png"
 ],
 [
  "iQIYI",
  "Streaming",
  "iQ",
  "#008444",
  "#fff",
  "",
  "logos/iqiyi.svg",
  "iq.com",
  "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/9f/d0/6c/9fd06ccd-1f5c-0390-8099-d3bcfe0a8deb/Placeholder.mill/180x180bb.png"
 ],
 [
  "Kling AI",
  "AI",
  "Kl",
  "#13615c",
  "#fff",
  "",
  "logos/kling-ai.svg",
  "klingai.com",
  "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/44/6c/ce/446ccef2-75b8-43e2-f9de-1d2ce9383a01/AppIconKlingabroad-0-0-1x_U007epad-0-1-0-85-220.png/180x180bb.png"
 ],
 [
  "Lightroom",
  "Editing",
  "Lr",
  "#003855",
  "#fff",
  "",
  "logos/lightroom.svg",
  "lightroom.adobe.com",
  "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/1e/ec/26/1eec26b7-147a-c922-d147-abbdc2973b7c/lr_appicon.png/180x180bb.png"
 ],
 [
  "Loklok",
  "Streaming",
  "Lo",
  "#016980",
  "#fff",
  "",
  "logos/loklok.svg",
  "loklok.com",
  "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/52/23/03/5223030d-ce54-97a5-6e08-3c7ec7983726/AppIcon-0-0-1x_U007epad-0-1-0-85-220.png/180x180bb.png"
 ],
 [
  "Mathway",
  "Belajar",
  "M",
  "#1859b9",
  "#fff",
  "",
  "logos/mathway.svg",
  "mathway.com",
  "https://www.mathway.com/presskit/mathway_icon_rounded.png"
 ],
 [
  "Meitu",
  "Editing",
  "Mt",
  "#cc206e",
  "#fff",
  "",
  "logos/meitu.svg",
  "meitu.com",
  "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/2b/d8/69/2bd86970-c448-3115-de0d-af8d4d134c80/MTXXPro.png/180x180bb.png"
 ],
 [
  "Melolo",
  "Streaming",
  "Me",
  "#ab264d",
  "#fff",
  "",
  "logos/melolo.svg",
  "melolo.com",
  "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/f6/2f/99/f62f993a-1b24-fc8c-9f5a-7f25c71087ab/AppIcon-0-0-1x_U007emarketing-0-11-0-0-85-220.png/180x180bb.png"
 ],
 [
  "Netflix",
  "Streaming",
  "N",
  "#111111",
  "#ff2034",
  "",
  "logos/netflix.svg",
  "netflix.com",
  ""
 ],
 [
  "Perplexity",
  "AI",
  "Pe",
  "#146165",
  "#fff",
  "",
  "logos/perplexity.svg",
  "perplexity.ai",
  "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/ea/63/0f/ea630f5f-6c18-c93e-b132-723069477de8/Placeholder.mill/180x180bb.png"
 ],
 [
  "Picsart",
  "Editing",
  "Pi",
  "#9325ac",
  "#fff",
  "",
  "logos/picsart.svg",
  "picsart.com",
  "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/e7/47/c0/e747c014-4e96-1c68-7ab2-26c9f068fbd2/AppIcon-0-1x_U007emarketing-0-7-0-sRGB-85-220.png/180x180bb.png"
 ],
 [
  "Prime Video",
  "Streaming",
  "PV",
  "#07528f",
  "#fff",
  "prime vidio",
  "logos/prime-video.svg",
  "primevideo.com",
  "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/cd/5e/df/cd5edf4d-3fc5-a41b-3f09-2843378cee54/Placeholder.mill/180x180bb.png"
 ],
 [
  "RCTI+",
  "Streaming",
  "R+",
  "#113fa9",
  "#fff",
  "",
  "logos/rctiplus.svg",
  "rctiplus.com",
  "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/82/1e/31/821e31b8-3910-b0a9-9a2a-a5cc6de5dde2/AppIcon-0-0-1x_U007emarketing-0-11-0-sRGB-85-220.png/180x180bb.png"
 ],
 [
  "Remini",
  "Editing",
  "Re",
  "#d31c39",
  "#fff",
  "",
  "logos/remini.svg",
  "remini.ai",
  ""
 ],
 [
  "Scribd",
  "Bacaan",
  "Sc",
  "#155858",
  "#fff",
  "",
  "logos/scribd.svg",
  "scribd.com",
  "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/56/5e/d2/565ed26c-da92-cd35-ad0e-66904bc2858c/Placeholder.mill/180x180bb.png"
 ],
 [
  "ShortMax",
  "Streaming",
  "SM",
  "#bf2837",
  "#fff",
  "",
  "logos/shortmax.svg",
  "shortmax.com",
  "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/6b/0e/ca/6b0eca6a-22da-92d3-729a-6bbe0bd0ca4d/AppIcon-0-0-1x_U007ephone-0-1-0-85-220.png/180x180bb.png"
 ],
 [
  "Spotify Premium",
  "Musik",
  "Sp",
  "#007d41",
  "#fff",
  "",
  "logos/spotify-premium.svg",
  "spotify.com",
  "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/a7/6f/ff/a76fff08-4ee7-a85e-fa75-160149936ff8/AppIcon-0-0-1x_U007epad-0-1-0-0-sRGB-85-220.png/180x180bb.png"
 ],
 [
  "Telegram",
  "Komunikasi",
  "T",
  "#077bb2",
  "#fff",
  "",
  "logos/telegram.svg",
  "telegram.org",
  "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/9f/7b/e2/9f7be203-d819-9ca9-b0ca-28591f0741c3/AppIcon-0-0-85-220-0-0-4-0-2x-sRGB.png/180x180bb.png"
 ],
 [
  "Turnitin",
  "Belajar",
  "Ti",
  "#245ea4",
  "#fff",
  "",
  "logos/turnitin.svg",
  "turnitin.com",
  ""
 ],
 [
  "Vidio",
  "Streaming",
  "V",
  "#d90d40",
  "#fff",
  "",
  "logos/vidio.svg",
  "vidio.com",
  "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/ef/b4/96/efb496bc-3c4d-1372-01e9-b1ddca5db6b3/AppIcon-0-0-1x_U007epad-0-1-0-85-220.png/180x180bb.png"
 ],
 [
  "Vision+",
  "Streaming",
  "V+",
  "#004585",
  "#fff",
  "",
  "logos/visionplus.svg",
  "visionplus.id",
  "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/b9/e8/ab/b9e8ab9a-9f0f-8c2f-7db3-599c0c8424c9/AppIcon-0-0-1x_U007emarketing-0-0-0-10-0-0-sRGB-0-0-0-GLES2_U002c0-512MB-85-220-0-0.png/180x180bb.png"
 ],
 [
  "Viu",
  "Streaming",
  "Vi",
  "#926100",
  "#fff",
  "",
  "logos/viu.svg",
  "viu.com",
  "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/7c/89/55/7c8955cb-74d8-6465-dc54-9882b614d940/Placeholder.mill/180x180bb.png"
 ],
 [
  "VSCO",
  "Editing",
  "Vs",
  "#101214",
  "#fff",
  "",
  "logos/vsco.svg",
  "vsco.co",
  ""
 ],
 [
  "Wattpad",
  "Bacaan",
  "W",
  "#c54c00",
  "#fff",
  "",
  "logos/wattpad.svg",
  "wattpad.com",
  "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/8f/97/ef/8f97ef91-512f-a2af-5684-972d11aa1283/WattpadAppIcon-0-0-1x_U007epad-0-1-0-sRGB-85-220.png/180x180bb.png"
 ],
 [
  "WeTV",
  "Streaming",
  "We",
  "#0478ac",
  "#fff",
  "",
  "logos/wetv.svg",
  "wetv.vip",
  "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/26/2f/ac/262faccb-5ef7-3024-01f2-ca84baf8fdb6/App_Icon-marketing.lsr/180x180bb.png"
 ],
 [
  "Wink",
  "Editing",
  "Wi",
  "#8f298c",
  "#fff",
  "",
  "logos/wink.svg",
  "wink.meitu.com",
  "https://corp-static.meitu.com/corp-new/1615039228.68.png?x-image-process=image%2Fformat%2Cjpg%2Fquality%2Cq_80"
 ],
 [
  "Youku",
  "Streaming",
  "Y",
  "#1571ba",
  "#fff",
  "",
  "logos/youku.svg",
  "youku.com",
  "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/9d/f2/14/9df2145b-4636-9481-d640-998b31697ebe/icon.png/180x180bb.png"
 ],
 [
  "YouTube Premium",
  "Streaming",
  "▶",
  "#e00000",
  "#fff",
  "",
  "logos/youtube-premium.svg",
  "youtube.com",
  ""
 ],
 [
  "Zoom",
  "Komunikasi",
  "Z",
  "#175eed",
  "#fff",
  "",
  "logos/zoom.svg",
  "zoom.us",
  "https://is4-ssl.mzstatic.com/image/thumb/Purple122/v4/c4/0f/8a/c40f8a9d-b1d1-dacb-5a90-836ff1aae3dc/AppIcon-0-1x_U007emarketing-0-7-0-85-220.png/180x180bb.png"
 ]
]
const norm=v=>v.toLowerCase().replace(/[^a-z0-9+]/g,"");
let category='Semua',selected=''
if($("filters")||$("featured")){
if($("filters")) for(const item of ['Semua',...new Set(products.map(p=>p[1]))]){
let b=document.createElement('button');b.textContent=item;b.onclick=()=>{category=item;render()};$('filters').append(b)}
function render(){
if($('filters'))for(let b of $('filters').children){let yes=b.textContent===category;b.classList.toggle('active',yes);b.setAttribute('aria-pressed',yes)}
let grid=$('cards')||$('featured');grid.replaceChildren()
for(const [name,type,mark,bg,color,alias,file,domain,src] of products){if($("featured")&&!["Netflix","Canva Pro","CapCut Pro","ChatGPT Plus","Spotify Premium","YouTube Premium"].includes(name))continue;
if((category!=='Semua'&&category!==type)||![name,alias].some(v=>norm(v).includes(norm($('search')?.value||''))))continue
let card=document.createElement('article');card.className='product';card.innerHTML='<div class="row"><div aria-hidden="true" class="icon" style="background:'+bg+';color:'+color+'">'+mark+'</div><div><h3>'+name+'</h3><small>'+type+'</small></div></div><button aria-label="Cek harga '+name+'">Cek harga & pesan <span>↗</span></button>';if(name==='Canva Free'){let btn=card.querySelector('button');btn.textContent='Tanya akses gratis ↗';btn.setAttribute('aria-label','Tanya akses gratis Canva Free')}card.querySelector('button').onclick=()=>openOrder(name);let icon=card.querySelector('.icon')
let fallback=new Image();fallback.src=file;fallback.alt='';icon.replaceChildren(fallback)
let logo=new Image();logo.alt='';logo.referrerPolicy='no-referrer';logo.loading='lazy'
let opts=[src,'https://www.google.com/s2/favicons?sz=128&domain='+domain].filter(Boolean)
function next(){if(opts.length)logo.src=opts.shift();else logo.remove()}
logo.onerror=next;logo.onload=()=>{if(logo.naturalWidth<24)next();else logo.style.opacity='1'}
logo.style.opacity='0';icon.append(logo);next();grid.append(card)}
if(! $('cards'))return; $('count').textContent=$('cards').childElementCount+' dari '+products.length+' pilihan';$('empty').hidden=!!$('cards').childElementCount}
if($('search')){ $('search').oninput=render;$('reset').onclick=()=>{$('search').value='';category='Semua';render()}}render()}
function update(){let text=selected==='Canva Free'?'Halo Kak, saya tertarik dengan Canva Free. Boleh jelaskan cara mengaksesnya secara gratis dan perbedaannya dengan Canva Pro? Terima kasih!':selected?'Halo Kak, saya tertarik langganan '+selected+'. Pilihan durasinya apa aja ya, Kak? Boleh sekalian info harga tiap paket dan cara aktivasinya? Terima kasih!':'Halo Kak, boleh minta daftar aplikasi yang tersedia di NEOX Premium beserta pilihan durasi langganan dan harga tiap paketnya? Terima kasih!'
$('message').textContent=text;$('send').href=waAdmin(text)}
function openOrder(name){selected=name;$('title').textContent=name||'Tanya admin';update();$('order').showModal()}
$('ask').onclick=()=>openOrder('');if($('price'))$('price').onclick=$('ask').onclick;$('close').onclick=()=>$('order').close()

if($('feedback')){
  $('total').textContent=products.length
  $('groups').textContent=new Set(products.map(item=>item[1])).size
  for(const [name] of products){
    const link=document.createElement('a')
    link.textContent=name
    link.href='katalog.html?q='+encodeURIComponent(name)
    $('list').append(link)
  }
  const reviews=[] // Hanya ulasan berizin dengan kolom nama, aplikasi, ulasan.
  $('blank').hidden=reviews.length>0
  for(const r of reviews){
    const card=document.createElement('article'),title=document.createElement('b'),p=document.createElement('p')
    title.textContent=r.nama+' · '+r.aplikasi
    p.textContent=r.ulasan
    card.append(title,p)
    $('reviews').append(card)
  }
  $('help').onclick=$('ask').onclick
  $('feedback').onclick=()=>{
    const text='Halo NEOX Premium! Saya ingin menyampaikan ulasan tentang pesanan saya. Bagaimana caranya?'
    $('title').textContent='Kirim ulasan'
    $('message').textContent=text
    $('send').href=waAdmin(text)
    $('order').showModal()
  }
}
if($('search')){
  $('search').value=new URLSearchParams(location.search).get('q')||''
  $('search').oninput()
}

// Galeri membaca folder testimoni/ yang dikhususkan untuk gambar publik.
if ($('reviews')) {
  const gallery = document.createElement('div')
  gallery.id = 'foto-testimoni'
  $('reviews').after(gallery)
  const paths = []
  const modal = document.createElement('dialog')
  modal.id = 'lihat-foto'
  modal.setAttribute('aria-label','Foto ulasan pelanggan')
  modal.innerHTML = '<div class="row"><span></span><button type="button" aria-label="Tutup foto">×</button></div><img alt=""><div class="row"><button type="button">← Sebelumnya</button><button type="button">Berikutnya →</button></div>'
  document.body.append(modal)
  const [closePhoto,prevPhoto,nextPhoto] = modal.querySelectorAll('button')
  let current = 0
  function viewPhoto(n) {
    current = (n + paths.length) % paths.length
    const big = modal.querySelector('img')
    big.src = paths[current]
    big.alt = 'Foto ulasan pelanggan ' + (current + 1)
    modal.querySelector('span').textContent = 'Ulasan ' + (current + 1) + ' / ' + paths.length
    prevPhoto.disabled = nextPhoto.disabled = paths.length === 1
    if (!modal.open) modal.showModal()
  }
  closePhoto.onclick = () => modal.close()
  prevPhoto.onclick = () => viewPhoto(current-1)
  nextPhoto.onclick = () => viewPhoto(current+1)
  modal.onkeydown = e => {
    if (e.key === 'ArrowRight') viewPhoto(current+1)
    if (e.key === 'ArrowLeft') viewPhoto(current-1)
  }
  modal.onclick = e => {
    if (e.target !== modal) return
    const r = modal.getBoundingClientRect()
    if(e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) modal.close()
  }
  function addPhoto(src) {
    return new Promise(resolve => {
      const img = new Image()
      img.onload = () => {
        const index = paths.push(src)-1
        const button = document.createElement('button')
        button.type = 'button'
        button.setAttribute('aria-label','Perbesar foto ulasan ' + (index+1))
        img.alt = 'Ulasan pelanggan ' + (index+1)
        button.append(img)
        button.onclick = () => viewPhoto(index)
        gallery.append(button)
        $('blank').hidden = true
        resolve(true)
      }
      img.onerror = () => resolve(false)
      img.src = src
    })
  }
  async function showPhotos() {
    const dir = new URL('testimoni/',document.querySelector('script[src$="app.js"]')?.src || location.href)
    if (location.protocol.startsWith('http')) {
      try {
        const response = await fetch(dir,{cache:'no-store',signal:AbortSignal.timeout(4000)})
        if(response.ok && response.headers.get('content-type')?.includes('text/html')) {
          const listing = new DOMParser().parseFromString(await response.text(),'text/html')
          const files = new Set()
          for(const a of listing.querySelectorAll('a[href]')) {
            const url = new URL(a.getAttribute('href'),dir)
            if(url.origin === dir.origin && url.pathname.startsWith(dir.pathname) &&
              /^[^/]+[.](jpe?g|png|webp)$/i.test(url.pathname.slice(dir.pathname.length))) files.add(url.href)
          }
          for(const file of [...files].sort((a,b)=>a.localeCompare(b,'id',{numeric:true}))) await addPhoto(file)
          if(paths.length) return
        }
      } catch {}
    }
    // Untuk file lokal atau hosting tanpa daftar folder, gunakan nama berurutan.
    let misses = 0
    for(let n=1; misses<3 && n<=300; n++){
      let found = false
      // Tujuh unggahan pertama memakai ekstensi ganda dari Windows.
      const extensions = n <= 7 ? ['jpg.jpg','jpg','png','jpeg','webp'] : ['jpg','png','jpeg','webp','jpg.jpg']
      for(const ext of extensions){
        if(await addPhoto(new URL('ulasan'+n+'.'+ext,dir).href)){found=true;break}
      }
      misses = found ? 0 : misses+1
    }
  }
  showPhotos().finally(()=>{
    if (!paths.length && ['localhost','127.0.0.1','[::1]',''].includes(location.hostname)) {
      for(let i=1;i<=3;i++){
        const tile=document.createElement('div')
        tile.className='foto-kosong'
        tile.innerHTML='<span aria-hidden="true">＋</span>ulasan'+i+'.jpg'
        gallery.append(tile)
      }
      $('blank').querySelector('p').textContent='Simpan foto yang sudah mendapat izin di folder testimoni, lalu muat ulang halaman. Contoh nama file ditampilkan di atas.'
    }
  })
}
// NEOX — tema dan asisten katalog lokal
;(() => {
  const root = document.documentElement
  const tools = document.createElement('div')
  tools.className = 'nx-tools'
  $('ask').before(tools)
  tools.innerHTML = '<button type="button" id="nx-theme"></button>'
  tools.append($('ask'))
  function theme(light) {
    root.dataset.theme = light ? 'light' : 'dark'
    const btn = $('nx-theme')
    btn.title = light ? 'Pakai tema gelap' : 'Pakai tema terang'
    btn.setAttribute('aria-label',btn.title)
    btn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">'+
      (light ? '<path d="M21 14A9.2 9.2 0 0 1 10 3a9.2 9.2 0 1 0 11 11Z"/>' : '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>')+'</svg>'
  }
  let saved
  try {saved=localStorage.getItem('neox-theme')} catch {}
  theme(saved==='light')
  $('nx-theme').onclick=()=>{
    theme(root.dataset.theme!=='light')
    try {localStorage.setItem('neox-theme',root.dataset.theme)} catch {}
  }

  const widget=document.createElement('div')
  widget.id='nx-widget'
  widget.innerHTML=`
  <button id="nx-launch" aria-expanded="false" aria-controls="nx-panel">
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M6 3h12a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3h-7l-5 3v-3a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3Z"/><path d="M7 9h10M7 13h6"/></svg>Tanya AI
  </button>
  <aside hidden id="nx-panel" aria-label="Asisten NEOX">
    <div class="nx-head"><img src="nx.png" alt=""><div><b>NEOX AI</b><small>Asisten katalog lokal</small></div>
      <button id="nx-clear" title="Mulai ulang chat" aria-label="Mulai ulang chat">↻</button>
      <button id="nx-hide" aria-label="Tutup chat">×</button></div>
    <div id="nx-log" role="log" aria-live="polite" aria-label="Percakapan"></div>
    <div id="nx-quick"><button>Cara order</button><button>Cari aplikasi editing</button><button>Garansi</button></div>
    <form id="nx-form"><input id="nx-input" placeholder="Tanya soal aplikasi…" aria-label="Pertanyaan" autocomplete="off" required maxlength="400"><button aria-label="Kirim pertanyaan">↑</button></form>
    <small class="nx-note">Jangan kirim kata sandi, PIN, atau OTP.</small>
  </aside>`
  document.body.append(widget)
  const log=$('nx-log'), panel=$('nx-panel'), input=$('nx-input'), launch=$('nx-launch')
  let context=''
  function toggle(open){
    panel.hidden=!open
    launch.hidden=open
    launch.setAttribute('aria-expanded',String(open))
    ;(open?input:launch).focus({preventScroll:true})
  }
  launch.onclick=()=>toggle(true)
  $('nx-hide').onclick=()=>toggle(false)
  widget.onkeydown=e=>{if(e.key==='Escape'&&!panel.hidden)toggle(false)}
  function bubble(text,user=false,links=[],admin=null){
    const el=document.createElement('div')
    el.className=user?'nx-bubble nx-user':'nx-bubble'
    el.textContent=text
    for(const [label,href] of links){
      const a=document.createElement('a')
      a.href=href;a.textContent=label+' ↗';el.append(a)
    }
    if(admin!==null){
      const b=document.createElement('button')
      b.textContent=admin?'Tanya admin soal '+admin:'Hubungi admin'
      b.onclick=()=>{toggle(false);openOrder(admin)}
      el.append(b)
    }
    log.append(el)
    log.scrollTop=log.scrollHeight
  }
  function reset(){
    context='';log.replaceChildren();input.value=''
    bubble('Halo! Aku bisa bantu cari aplikasi dan jelasin cara pesan di NEOX. Mau tanya apa?')
  }
  reset()
  $('nx-clear').onclick=()=>{reset();input.focus()}

  // Model klasifikasi intent k-NN dengan fitur kata dan trigram berbobot TF-IDF.
  const examples={
    hello:'halo hai|hi kak|pagi min|permisi|selamat malam|hello|tes|apa kabar',
    thanks:'terima kasih|makasih ya|thanks|sudah cukup|oke sip',
    price:'harga|berapa harganya|berapaan|brp|berapa biaya langganan|harga per bulan|pricelist|tarif berapa|berapa rupiah|berapa kak|murah|daftar harga',
    duration:'durasi|berapa lama langganannya|berapa bulan|paket tahunan|sebulan|perpanjang masa aktif|berapa hari|ada paket apa saja',
    stock:'stok|tersedia|masih ada gak|ready gak|bisa beli sekarang|ketersediaan',
    order:'cara order|gimana pesannya|mau beli|cara beli|bagaimana memesan|mau langganan|langkah pembelian|cara berlangganan|pesan lewat mana',
    pay:'bayar|pembayaran|bisa qris|transfer|gopay|dana|ovo|metode pembayaran|e wallet|cara bayar|rekening',
    warranty:'garansi|klaim garansi|akun bermasalah|error|gagal login|tidak bisa masuk|refund|premium hilang|fitur tidak aktif|komplain|akun rusak',
    activation:'aktivasi|kapan aktif|berapa lama proses|berapa menit|berapa lama menunggu|sudah bayar belum aktif|cara mengaktifkan',
    contact:'hubungi admin|admin|jam buka|kontak|tanya admin|jam operasional|whatsapp|nomor wa|cs|bantuan manusia',
    review:'testimoni|testi|ulasan|review pelanggan|lihat bukti ulasan|kirim ulasan',
    privacy:'password|aman|kata sandi|kode otp|pin|privasi data',
    about:'tentang neox|neox itu apa|siapa kamu|apa itu neox premium',
    catalog:'katalog|aplikasi apa saja|produk apa aja|layanan apa saja|apa yang dijual|rekomendasi aplikasi|kategori produk',
    Streaming:'streaming|nonton film|drama korea|nonton anime|serial tv|drakor|nonton video|film',
    Editing:'editing|edit video|edit foto|memperjelas foto|aplikasi editing|edit gambar|editor video',
    Desain:'desain|bikin poster|desain grafis|buat logo|design|poster sekolah',
    Musik:'musik|dengerin lagu|music|lagu|putar lagu',
    Belajar:'belajar|tugas sekolah|soal matematika|belajar bahasa|cek plagiarisme',
    AI:'ai|kecerdasan buatan|chatbot|asisten ai|aplikasi ai|bikin presentasi',
    Bacaan:'bacaan|novel|baca buku|baca cerita',
    Komunikasi:'komunikasi|meeting|rapat online|video call',
    Utilitas:'utilitas|scan dokumen|pemindai|identifikasi nomor'
  }
  const clean=s=>s.toLowerCase().replace(/[^a-z0-9+]+/g,' ').trim()
  function features(s){
    const f=new Map()
    for(const word of clean(s).split(' ').filter(Boolean)){
      f.set(word,2)
      const t='^'+word+'$'
      for(let i=0;i<t.length-2;i++) f.set('#'+t.slice(i,i+3),1)
    }
    return f
  }
  const train=[],freq=new Map()
  for(const [label,lines] of Object.entries(examples)){
    for(const phrase of lines.split('|')){
      const f=features(phrase)
      for(const k of f.keys())freq.set(k,(freq.get(k)||0)+1)
      train.push({label,f})
    }
  }
  function vector(v){
    let length=0
    for(const [k,x] of v){
      const w=x*Math.log(1+train.length/(freq.get(k)||1))
      v.set(k,w);length+=w*w
    }
    for(const [k,w] of v)v.set(k,w/(Math.sqrt(length)||1))
    return v
  }
  train.forEach(row=>vector(row.f))
  function classify(s){
    const q=vector(features(s)),scores={}
    const top=train.map(({label,f})=>{
      let sim=0
      for(const [k,w] of f)sim+=w*(q.get(k)||0)
      return {label,sim}
    }).sort((a,b)=>b.sim-a.sim).slice(0,3)
    if(top[0].sim<.27)return ''
    for(const {label,sim} of top)scores[label]=(scores[label]||0)+sim**3
    return Object.keys(scores).sort((a,b)=>scores[b]-scores[a])[0]
  }
  const aliases=[]
  for(const [name,type,,, ,alias] of products){
    for(const key of [name,alias,name.replace(/ (Premium|Pro|AI)$/,'')].filter(Boolean))aliases.push([clean(key),name,type])
  }
  aliases.push(['chat gpt','ChatGPT','AI'],['yt','YouTube Premium','Streaming'],['netflik','Netflix','Streaming'])
  aliases.sort((a,b)=>b[0].length-a[0].length)
  function answer(question){
    let q=clean(question).replace(/chat gpt/g,'chatgpt').replace(/you tube/g,'youtube').replace(/cap cut/g,'capcut')
    const match=aliases.find(([key])=>(' '+q+' ').includes(' '+key+' '))
    if(match)context=match[1]
    else if(/\b(semua|aplikasi lain|daftar harga|pricelist|katalog)\b/.test(q))context=''
    const rest=match?(' '+q+' ').replace(' '+match[0]+' ',' ').trim():q
    let intent=classify(rest.replace(/\b(rekomendasi|rekomendasikan|tolong|untuk|buat|dong|kak|min|saya|mau|bisa|gak|apa|yang|ada)\b/g,' ').trim()||rest)
    if(!match && /\b(edit|editing|editor)\b/.test(q))intent='Editing'
    if(!match && /\b(film|drakor|nonton|anime)\b/.test(q))intent='Streaming'
    if(!match && /\b(musik|lagu)\b/.test(q))intent='Musik'
    if(!match && /\b(poster|desain|logo)\b/.test(q))intent='Desain'
    if(!match && /\b(belajar|matematika)\b/.test(q))intent='Belajar'
    if(!match && /\b(halo|hai|hi)\b/.test(q)&&q.length<15)intent='hello'
    if(!match && /\b(testimoni|ulasan|testi)\b/.test(q))intent='review'
    if(/\b(otp|pin|password|sandi)\b/.test(q))intent='privacy'
    else if(/garansi|klaim|gagal login|tidak bisa login/.test(q))intent='warranty'
    else if(/aktivasi|kapan aktif|berapa menit|belum aktif/.test(q))intent='activation'
    else if(/qris|gopay|ovo|dana|bayar|transfer/.test(q))intent='pay'
    else if(/harga|brp|berapaan|biaya|tarif/.test(q))intent='price'
    else if(/durasi|bulan|tahunan/.test(q))intent='duration'
    const name=context||'aplikasi pilihanmu'
    const item=n=>[n,'katalog.html?q='+encodeURIComponent(n)]
    const all=['Buka katalog','katalog.html']
    const responses={
      hello:'Halo! Sebutkan aplikasi yang kamu cari atau tanya cara order.',
      thanks:'Sama-sama! Kalau ada pertanyaan lain, langsung tulis di sini.',
      price:'Harga '+name+' belum tercantum di katalog. Tanyakan harga akhir dan durasi paket ke admin sebelum membayar.',
      duration:'Pilihan durasi '+name+' perlu dikonfirmasi ke admin. Tanyakan juga kapan masa aktif dimulai.',
      stock:'Stok '+name+' belum terhubung ke chat ini. Admin bisa mengecek ketersediaan paketnya.',
      order:'Pilih aplikasi di katalog, tekan “Cek harga & pesan”, lalu buka WhatsApp. Periksa pesan untuk admin NEOX dan tekan Kirim. Konfirmasi harga dan cara aktivasi sebelum bayar.',
      pay:'Tanyakan metode pembayaran yang tersedia ke admin. Pastikan nama penerima dan nominal sudah benar. Simpan bukti pembayaran.',
      warranty:'Garansi mengikuti kesepakatan paket. Untuk klaim, hubungi admin di chat pesanan dengan nama aplikasi, tanggal pembelian, dan foto kendala yang sudah disensor.',
      activation:'Waktu aktivasi bergantung pada paket. Minta estimasi ke admin. Jika sudah membayar, lanjutkan lewat chat pesanan yang sama.',
      contact:'Gunakan tombol di bawah untuk membuka chat WhatsApp admin NEOX. Admin membalas saat tersedia.',
      review:'Ulasan pelanggan ada di bagian Testimoni pada halaman Tentang Kami.',
      privacy:'Jangan bagikan kata sandi, PIN, atau OTP. Samarkan informasi pribadi sebelum mengirim tangkapan layar.',
      about:'Aku asisten lokal NEOX Premium. Aku membantu mencari produk dan menjelaskan alur pesanan. Aku tidak bisa mengecek transaksi.',
      catalog:'Katalog NEOX punya '+products.length+' pilihan. Coba tanya “Aplikasi untuk edit video?” atau sebutkan nama aplikasi.'
    }
    if(match&&context==='Canva Free'&&['price','duration','stock','order'].includes(intent))return bubble('Canva Free adalah pilihan gratis. Tanyakan cara mengaksesnya atau perbedaannya dengan Canva Pro.',false,[item(context)],context)
    const group=products.filter(p=>p[1]===intent)
    if(group.length){
      context=''
      const suggested=group.filter(([n])=>!q.includes('edit video')||['CapCut Pro','Alight Motion','Wink'].includes(n))
      return bubble('Beberapa pilihan di kategori '+intent+'. Pilih nama aplikasi untuk melihatnya.',false,suggested.slice(0,4).map(p=>item(p[0])).concat([all]))
    }
    if(match&&(!intent||/^(ada|ada gak|ada ga|ada kah|apa|dong|kak|ada kak)$/.test(rest)))return bubble(match[1]+' terdaftar di kategori '+match[2]+'. Mau tanya harga, durasi, atau cara pesan?',false,[item(name)],name)
    if(intent==='review')return bubble(responses.review,false,[['Lihat testimoni','tentang-kami.html#testimoni']])
    if(['price','duration','stock','order','pay','warranty','activation','contact'].includes(intent))
      return bubble(responses[intent],false,context?[item(context)]:[all],context)
    if(responses[intent])return bubble(responses[intent],false,intent==='catalog'?[all]:[])
    bubble('Aku belum menemukan jawaban untuk itu. Coba sebut nama aplikasi atau tanyakan langsung ke admin.',false,[all],'')
  }
  function submitChat(s){
    const q=s.trim()
    if(!q)return
    input.value=''
    if(/\d{6,}|@/.test(q))return bubble('Demi privasi, tulis pertanyaan tanpa nomor pribadi, kode verifikasi, atau email.')
    bubble(q,true);answer(q);input.focus({preventScroll:true})
  }
  $('nx-form').onsubmit=e=>{e.preventDefault();submitChat(input.value)}
  for(const b of $('nx-quick').children)b.onclick=()=>submitChat(b.textContent)
})()

