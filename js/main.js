/* Nodwise web sitesi — etkileşimler. Metinler TR/EN; ayarlar js/config.js içinde. */
const I18N = {
  tr: {
    'nav.features':'Özellikler','nav.new':'Yenilikler','nav.providers':'Sağlayıcılar','nav.download':'İndir','nav.faq':'SSS','nav.contact':'İletişim',
    'cta.download':'İndir','cta.try':'Arayüzü dene',
    'an.tag':'Yeni','an.txt':'Nodwise {v} yayında — yeni logo, yepyeni arayüz',
    'tg.1':'Düşün.','tg.2':'Planla.','tg.3':'Üret.',
    'hero.lead':'Kodunu okuyan, düzenleyen ve komut çalıştıran yapay zekâ kodlama asistanı — <b>her adımda senin onayınla.</b> Windows, macOS ve Linux için.',
    'hero.other':'Diğer platformlar:','hero.dlfor':'{os} için indir',
    'app.home':'Ana Sayfa','app.agents':'Ajanlar','app.tools':'Araçlar','app.projects':'Projeler','app.settings':'Ayarlar',
    'app.sessions':'Oturumlar','app.search':'Oturumlarda ara','app.noSess':'Henüz oturum yok','app.providers':'Sağlayıcılar','app.manage':'Yönet',
    'app.active':'ETKİN','app.you':'Sen','app.newChat':'Yeni sohbet','app.ph':'Nodwise\'a bir görev ver…','app.attach':'Dosya ekle','app.cmds':'Komutlar',
    'app.yourAgents':'Ajanların','app.on':'Etkin','app.ready':'Hazır','ag.an':'Analist','ag.test':'Test Ustası',
    'app.sys':'Sistem İzleme','app.cores':'16 çekirdek · 12,8 / 24 GB','app.proj':'Geçerli Proje','app.changes':'Değişiklikler','app.noChg':'Henüz değişiklik yok',
    'app.try':'Deneyin: bir görev yazın, onaylayın ya da reddedin','app.models':'Modeller',
    'app.writing':'Bunun için küçük bir dosya hazırladım.','app.perm':'İzin gerekli · Yazma','app.allow':'İzin ver','app.deny':'Reddet',
    'app.wait':'onay bekliyor','app.done':'İzin verildi — merhaba.txt oluşturuldu (+2)','app.denied':'Reddedildi — hiçbir dosyaya dokunulmadı',
    'app.after':'Dosya yazıldı. Başka bir şey ister misin?','app.afterNo':'Anlaşıldı, hiçbir işlem yapmadım. Planı değiştirelim mi?',
    'app.planReply':'Plan modundayım: yalnızca okur ve planlarım. Önerim: 1) yapıyı incele 2) değişiklikleri listele 3) Build moduna geçince uygula.',
    'app.switched':'Model değiştirildi: {m}','app.prov':'Sağlayıcı: {p}','app.mode':'Mod: {m}','app.tabSoon':'{t} bölümü uygulamanın içinde.',
    'id.1t':'Bu projeyi tanıt','id.1d':'Yapıyı ve amacı özetle','id.2t':'Testleri çalıştır','id.2d':'Başarısız olanları düzelt',
    'id.3t':'Yarım işleri listele','id.3d':'TODO/FIXME notlarını topla','id.4t':'AGENTS.md yaz','id.4d':'Proje kurallarını çıkar',
    'id.1p':'Bu projeyi incele ve kısaca özetle','id.2p':'Testleri çalıştır, başarısız olanı düzelt','id.3p':'TODO ve FIXME notlarını listele','id.4p':'/init',
    'st.os':'platform','st.prov':'hazır sağlayıcı','st.tools':'yerleşik araç','st.ok':'sizin onayınızla','mq.custom':'OpenAI uyumlu sunucular',
    'feat.eyebrow':'Özellikler','feat.title':'Aynı güç. <span class="hl">Kontrol sende.</span>',
    'f1.t':'Her zaman senin izninle','f1.d':'Yazma, düzenleme ve komutlar önce sana sorulur. Farkı görürsün, sen karar verirsin.',
    'f2.t':'Çoklu sağlayıcı','f2.d':'Anthropic, OpenAI, OpenRouter, Ollama ve OpenAI uyumlu her sunucu.',
    'f3.t':'Modern masaüstü uygulaması','f3.d':'Sol menü, ajanlar, canlı sistem panosu — terminal değil, gerçek bir arayüz.',
    'f4.t':'Gerçek işler için','f4.d':'Kod yaz, hata ayıkla, planla; dosyaları oku, düzenle, ara, komut çalıştır.',
    'pd.q':'Senin adına asla işlem yapmam — ne yapılacağına sen karar verirsin.','pd.s':'Hazır olduğunda başlayalım.','pd.t':'Onay gerekli','pd.lock':'Bu ayar kapatılamaz: karar her zaman sende.',
    'wn.eyebrow':'Yenilikler','wn.title':'Sürüm {v}: <span class="hl">yeni yüz, aynı güç.</span>',
    'wn.lead':'Yeni logo ve baştan tasarlanmış arayüz. Hiçbir özellik kaldırılmadı — hepsi daha düzenli, daha görünür bir yere taşındı.',
    'wn.c1t':'Yeni logo','wn.c1d':'Beyazdan griye geçen gümüş zikzak N: simetrisi düzeltilmiş, katlanma gölgeli yeni işaret. Uygulama ikonu, pencere ve kurulum sihirbazı da yenilendi.',
    'wn.c2t':'Sade, siyah–gri arayüz','wn.c2d':'Grafit zemin, gri tonlar ve beyaz vurgu. Sol menüde Ana Sayfa, Ajanlar, Araçlar, Projeler ve Ayarlar; üstte sohbet sekmesi, klasör ve git dalı.',
    'wn.c3t':'Ajanlar','wn.c3d':'Build, Plan, Proje Analisti ve Test Ustası tek tıkla. Hazır görev kartlarıyla hızlı başlangıç.',
    'wn.c4t':'Canlı sistem panosu','wn.c4d':'Sağ panelde CPU ve RAM kullanımı mini grafikle; yanında proje, değişiklikler ve oturum istatistikleri.',
    'wn.c5t':'Araçlar ve izinler','wn.c5d':'Sekiz aracın hangisinin izin istediği tek ekranda. Sağlayıcılar sol menüde: hangisi etkin, hangisi hazır bir bakışta.',
    'wn.c6t':'Klavyeyle her şey','wn.c6d':'Komut paleti, kısayollar ve önceki mesajı geri çağırma. Fareye uzanmadan çalışın.',
    'k.pal':'Komut paleti','k.new':'Yeni sohbet','k.exp':'Dışa aktar','k.stop':'Ajanı durdur','k.prev':'Önceki mesaj','k.mode':'Build / Plan',
    'cl.latest':'Güncel','cl.first':'İlk sürüm',
    'cl.a1':'Yeni logo; uygulama ikonu ve kurulum görselleri yenilendi',
    'cl.a2':'Baştan tasarlanmış arayüz: sol menü, sağlayıcı listesi, sohbet sekmesi, ajanlar',
    'cl.a3':'Sağ panelde canlı CPU / RAM izleme (Windows, macOS, Linux)',
    'cl.a4':'Ajanlar ile Araçlar ve izinler pencereleri; dar pencerelerde akıllı sıkışma',
    'cl.a5':'Düzeltme: onaylanan düzenlemede +/− satır sayısı artık görünüyor; değişmeyen yazma takılı kalmıyor',
    'cl.b1':'İzin tabanlı ajan, çoklu sağlayıcı desteği, masaüstü uygulaması',
    'how.eyebrow':'Nasıl Çalışır','how.title':'Üç adımda <span class="hl">hazırsın.</span>',
    'how.s1t':'İndir ve kur','how.s1d':'Windows, macOS ya da Linux — birkaç megabaytlık tek bir dosya.',
    'how.s2t':'Sağlayıcını bağla','how.s2d':'Ollama ile tamamen yerel çalış ya da API anahtarını gir.',
    'how.s3t':'İste, incele, onayla','how.s3d':'Nodwise planlar ve önerir; dosyaya dokunmadan önce farkı gösterip onayını bekler.',
    'prov.eyebrow':'Desteklenen Sağlayıcılar','prov.title':'Daha fazla sağlayıcı. <span class="hl">Daha fazla olasılık.</span>',
    'prov.sel':'seçildi','prov.pick':'seç','prov.custom':'Özel sunucu','prov.models':'Örnek modeller:','prov.any':'Sağlayıcını seç, modelini seç — gerisi sende.',
    'prov.customTxt':'LM Studio, vLLM, llama.cpp gibi OpenAI uyumlu her sunucu: adresini gir, kullan.',
    'dl.eyebrow':'İndir','dl.title':'Nodwise\'ı <span class="hl">bilgisayarına</span> indir.','dl.yours':'sizin',
    'dl.desc':'Temiz, sezgisel bir masaüstü uygulaması. Kur, sağlayıcını seç ve başla.',
    'dl.req':'Gereksinimler','dl.sha':'SHA-256','dl.shaCopied':'SHA-256 kopyalandı',
    'faq.eyebrow':'Sık Sorulan Sorular','faq.title':'Aklındaki <span class="hl">sorular.</span>',
    'faq.q1':'Nodwise benim adıma bir şey yapar mı?','faq.a1':'Hayır. Dosya yazma, düzenleme ya da komut çalıştırma gibi her işlem önce sana sorulur; farkı görür, onaylar ya da reddedersin.',
    'faq.q2':'İnternetsiz, yerel modelle kullanabilir miyim?','faq.a2':'Evet. Ollama ile modelleri kendi bilgisayarında çalıştırabilirsin; bu durumda isteklerin bilgisayarından çıkmaz.',
    'faq.q3':'Hangi sağlayıcılar destekleniyor?','faq.a3':'Anthropic, OpenAI, OpenRouter, Ollama ve OpenAI uyumlu her sunucu (örneğin kendi barındırdığın bir model).',
    'faq.q8':'{v} ile hangi özellikler değişti?','faq.a8':'Hiçbir özellik kaldırılmadı. Arayüz ve logo yenilendi; sistem izleme panosu, Ajanlar ve Araçlar pencereleri eklendi.',
    'faq.q4':'macOS dosyası neden bir .command dosyası?','faq.a4':'Paket, uygulamayı doğrudan Mac\'inde kaynak koddan derler; böylece hem Apple Silicon hem Intel\'de yerel olarak çalışır. İlk seferde Xcode Komut Satırı Araçları kurulumu istenebilir.',
    'faq.q5':'Linux\'ta AppImage nasıl çalıştırılır?','faq.a5':'Dosyaya çalıştırma izni ver (chmod +x Nodwise-{v}-x86_64.AppImage) ve çift tıkla. Kurulum gerekmez.',
    'faq.q6':'İndirdiğim dosyanın doğru olduğunu nasıl anlarım?','faq.a6':'İndirme kartındaki SHA-256 değerini kopyala ve kendi hesapladığın değerle karşılaştır. Windows: Get-FileHash dosya · macOS/Linux: shasum -a 256 dosya',
    'faq.q7':'Önceki sürümden güncellerken ayarlarım kaybolur mu?','faq.a7':'Hayır. {v}, önceki sürümlerin ayar ve oturum dosyalarıyla uyumludur; üzerine kurman yeterli.',
    'ct.eyebrow':'İletişim','ct.title':'Bizimle <span class="hl">iletişime geç.</span>','ct.sub':'Soruların ve geri bildirimlerin için e-posta gönderebilirsin.',
    'ct.copy':'Kopyala','ct.copied':'E-posta adresi kopyalandı','ct.copyFail':'Kopyalanamadı, adresi elle seçebilirsin',
    'm.t':'İndirme başladı','m.d':'Dosyan birazdan bilgisayarına inecek. Başlamazsa aşağıdaki butonu kullan.','m.retry':'Tekrar dene','m.close':'Kapat',
    'm.tSoon':'Çok yakında','m.dSoon':'Bu platformun indirme dosyası henüz eklenmedi. Kısa süre içinde burada olacak.',
    't.lang':'Dil: Türkçe','t.top':'Başa dön'
  },
  en: {
    'nav.features':'Features','nav.new':"What's new",'nav.providers':'Providers','nav.download':'Download','nav.faq':'FAQ','nav.contact':'Contact',
    'cta.download':'Download','cta.try':'Try the interface',
    'an.tag':'New','an.txt':'Nodwise {v} is out — new logo, brand-new interface',
    'tg.1':'Think.','tg.2':'Plan.','tg.3':'Build.',
    'hero.lead':'The AI coding assistant that reads your code, edits it and runs commands — <b>with your approval at every step.</b> For Windows, macOS and Linux.',
    'hero.other':'Other platforms:','hero.dlfor':'Download for {os}',
    'app.home':'Home','app.agents':'Agents','app.tools':'Tools','app.projects':'Projects','app.settings':'Settings',
    'app.sessions':'Sessions','app.search':'Search sessions','app.noSess':'No sessions yet','app.providers':'Providers','app.manage':'Manage',
    'app.active':'ACTIVE','app.you':'You','app.newChat':'New chat','app.ph':'Give Nodwise a task…','app.attach':'Attach file','app.cmds':'Commands',
    'app.yourAgents':'Your agents','app.on':'Active','app.ready':'Ready','ag.an':'Analyst','ag.test':'Test Master',
    'app.sys':'System Monitor','app.cores':'16 cores · 12.8 / 24 GB','app.proj':'Current Project','app.changes':'Changes','app.noChg':'No changes yet',
    'app.try':'Try it: type a task, then approve or decline','app.models':'Models',
    'app.writing':"I've prepared a small file for this.",'app.perm':'Permission required · Write','app.allow':'Allow','app.deny':'Decline',
    'app.wait':'awaiting approval','app.done':'Allowed — merhaba.txt created (+2)','app.denied':'Declined — no file was touched',
    'app.after':'File written. Anything else?','app.afterNo':'Understood, no action taken. Shall we change the plan?',
    'app.planReply':"I'm in Plan mode: read-only. My suggestion: 1) review the structure 2) list the changes 3) apply them once you switch to Build.",
    'app.switched':'Model switched: {m}','app.prov':'Provider: {p}','app.mode':'Mode: {m}','app.tabSoon':'{t} lives inside the app.',
    'id.1t':'Introduce this project','id.1d':'Summarize structure and purpose','id.2t':'Run the tests','id.2d':'Fix the failing ones',
    'id.3t':'List unfinished work','id.3d':'Collect TODO/FIXME notes','id.4t':'Write AGENTS.md','id.4d':'Extract project rules',
    'id.1p':'Review this project and summarize it','id.2p':'Run the tests and fix the failing one','id.3p':'List TODO and FIXME notes','id.4p':'/init',
    'st.os':'platforms','st.prov':'ready-made providers','st.tools':'built-in tools','st.ok':'with your approval','mq.custom':'OpenAI-compatible servers',
    'feat.eyebrow':'Features','feat.title':'Same power. <span class="hl">You stay in control.</span>',
    'f1.t':'Your permission, always','f1.d':'Writes, edits and commands are asked first. You see the diff, you decide.',
    'f2.t':'Multiple providers','f2.d':'Anthropic, OpenAI, OpenRouter, Ollama and any OpenAI-compatible server.',
    'f3.t':'Modern desktop app','f3.d':'Sidebar, agents, a live system panel — a real interface, not a terminal.',
    'f4.t':'Built for real work','f4.d':'Write code, debug, plan; read, edit and search files, run commands.',
    'pd.q':"I'll never take any action on your behalf — you decide what happens next.",'pd.s':'Ready when you are.','pd.t':'Permission required','pd.lock':"This can't be turned off: the decision is always yours.",
    'wn.eyebrow':"What's New",'wn.title':'Version {v}: <span class="hl">a new face, the same power.</span>',
    'wn.lead':'A new logo and a fully redesigned interface. No feature was removed — everything moved somewhere clearer and easier to find.',
    'wn.c1t':'New logo','wn.c1d':'A silver, white-to-gray zigzag N with corrected symmetry and a folded shadow. The app icon, window and installer art were refreshed too.',
    'wn.c2t':'A clean black & gray UI','wn.c2d':'Graphite background, gray tones and a white accent. Home, Agents, Tools, Projects and Settings in the sidebar; chat tab, folder and git branch on top.',
    'wn.c3t':'Agents','wn.c3d':'Build, Plan, Project Analyst and Test Master in one click. Ready-made task cards for a quick start.',
    'wn.c4t':'Live system panel','wn.c4d':'CPU and RAM usage with mini charts in the right panel, next to the project, changes and session stats.',
    'wn.c5t':'Tools & permissions','wn.c5d':'See which of the eight tools ask for permission on one screen. Providers live in the sidebar: active and ready at a glance.',
    'wn.c6t':'Keyboard-first','wn.c6d':'Command palette, shortcuts and message history. Work without reaching for the mouse.',
    'k.pal':'Command palette','k.new':'New chat','k.exp':'Export','k.stop':'Stop the agent','k.prev':'Previous message','k.mode':'Build / Plan',
    'cl.latest':'Latest','cl.first':'First release',
    'cl.a1':'New logo; refreshed app icon and installer art',
    'cl.a2':'Redesigned interface: sidebar, provider list, chat tab, agents',
    'cl.a3':'Live CPU / RAM monitor in the right panel (Windows, macOS, Linux)',
    'cl.a4':'Agents and Tools & permissions dialogs; smart compacting in narrow windows',
    'cl.a5':'Fix: +/− line counts now show on approved edits; unchanged writes no longer get stuck',
    'cl.b1':'Permission-based agent, multiple providers, desktop app',
    'how.eyebrow':'How It Works','how.title':'Ready in <span class="hl">three steps.</span>',
    'how.s1t':'Download & install','how.s1d':'Windows, macOS or Linux — a single file of a few megabytes.',
    'how.s2t':'Connect your provider','how.s2d':'Run fully local with Ollama, or enter your API key.',
    'how.s3t':'Ask, review, approve','how.s3d':'Nodwise plans and proposes; before touching a file it shows the diff and waits for you.',
    'prov.eyebrow':'Supported Providers','prov.title':'More providers. <span class="hl">More possibilities.</span>',
    'prov.sel':'selected','prov.pick':'select','prov.custom':'Custom server','prov.models':'Example models:','prov.any':'Pick your provider, pick your model — the rest is up to you.',
    'prov.customTxt':'Any OpenAI-compatible server such as LM Studio, vLLM or llama.cpp: enter its address and go.',
    'dl.eyebrow':'Download','dl.title':'Get Nodwise on <span class="hl">your computer.</span>','dl.yours':'yours',
    'dl.desc':'A clean, intuitive desktop app. Install, pick your provider, and get started.',
    'dl.req':'Requirements','dl.sha':'SHA-256','dl.shaCopied':'SHA-256 copied',
    'faq.eyebrow':'Frequently Asked Questions','faq.title':'Questions on <span class="hl">your mind.</span>',
    'faq.q1':'Will Nodwise do anything on my behalf?','faq.a1':'No. Every action — writing or editing a file, running a command — is asked first; you see the diff and approve or decline.',
    'faq.q2':'Can I use it offline with a local model?','faq.a2':'Yes. With Ollama, models run on your own computer, so your requests never leave it.',
    'faq.q3':'Which providers are supported?','faq.a3':'Anthropic, OpenAI, OpenRouter, Ollama and any OpenAI-compatible server (for example a model you host yourself).',
    'faq.q8':'What changed in {v}?','faq.a8':'No feature was removed. The interface and logo were redesigned; a system monitor panel and the Agents and Tools dialogs were added.',
    'faq.q4':'Why is the macOS file a .command file?','faq.a4':'The package builds the app from source right on your Mac, so it runs natively on both Apple Silicon and Intel. The first run may ask to install the Xcode Command Line Tools.',
    'faq.q5':'How do I run the AppImage on Linux?','faq.a5':'Make it executable (chmod +x Nodwise-{v}-x86_64.AppImage) and double-click it. No installation needed.',
    'faq.q6':'How can I verify my download?','faq.a6':'Copy the SHA-256 from the download card and compare it with the one you compute. Windows: Get-FileHash file · macOS/Linux: shasum -a 256 file',
    'faq.q7':'Will I lose my settings when updating?','faq.a7':"No. {v} is compatible with earlier versions' settings and session files; just install over it.",
    'ct.eyebrow':'Contact','ct.title':'Get in <span class="hl">touch.</span>','ct.sub':'Send an email with your questions and feedback.',
    'ct.copy':'Copy','ct.copied':'Email address copied','ct.copyFail':"Couldn't copy — you can select the address manually",
    'm.t':'Download started','m.d':"Your file will arrive shortly. If it doesn't start, use the button below.",'m.retry':'Try again','m.close':'Close',
    'm.tSoon':'Coming soon','m.dSoon':"The download for this platform hasn't been added yet. It will be here shortly.",
    't.lang':'Language: English','t.top':'Back to top'
  }
};
const VER = (typeof RELEASE !== 'undefined' && RELEASE.version) || '';
const OS_NAME = { windows:'Windows', macos:'macOS', linux:'Linux' };
let lang = 'tr', curOS = 'windows', detected = 'windows';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const t = (k, v = {}) => (I18N[lang][k] || I18N.tr[k] || k).replace(/\{(\w+)\}/g, (_, x) => x in v ? v[x] : (x === 'v' ? VER : ''));
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
try { const s = localStorage.getItem('nw-lang'); if (s && I18N[s]) lang = s; } catch (e) {}

/* işletim sistemi algılama */
(function () {
  const ua = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || '';
  const u = (ua + ' ' + navigator.userAgent).toLowerCase();
  if (u.includes('mac')) detected = 'macos';
  else if (u.includes('linux') || u.includes('x11')) detected = u.includes('android') ? 'windows' : 'linux';
  curOS = detected;
})();

function applyLang() {
  document.documentElement.lang = lang;
  $$('[data-i18n]').forEach(el => el.textContent = t(el.dataset.i18n));
  $$('[data-i18n-html]').forEach(el => el.innerHTML = t(el.dataset.i18nHtml));
  $$('[data-i18n-ph]').forEach(el => el.placeholder = t(el.dataset.i18nPh));
  $$('.lang button').forEach(b => b.classList.toggle('on', b.dataset.lang === lang));
  $$('[data-ver]').forEach(el => el.textContent = 'v' + VER);
  $$('[data-ver-plain]').forEach(el => el.textContent = VER);
  updateHeroBtn(); renderDl(); renderProvModels(); renderKeys(); renderRelDate(); renderMenu();
  $$('.prov').forEach(x => $('.st', x).textContent = x.classList.contains('on') ? t('prov.sel') : t('prov.pick'));
  $('#toTop').setAttribute('aria-label', t('t.top'));
}
$$('.lang button').forEach(b => b.onclick = () => { lang = b.dataset.lang; try { localStorage.setItem('nw-lang', lang); } catch (e) {} applyLang(); toast(t('t.lang')); });

/* gezinme */
const nav = $('#nav');
function onScroll() {
  nav.classList.toggle('scrolled', scrollY > 10);
  let cur = ''; $$('section').forEach(s => { if (scrollY >= s.offsetTop - 200) cur = s.id; });
  $$('.nav-links a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + cur));
  const h = document.documentElement.scrollHeight - innerHeight;
  $('#prog').style.transform = `scaleX(${h > 0 ? Math.min(1, scrollY / h) : 0})`;
  $('#toTop').classList.toggle('show', scrollY > innerHeight * .9);
}
addEventListener('scroll', onScroll, { passive: true });
$('#burger').onclick = () => $('#navLinks').classList.toggle('open');
$$('.nav-links a').forEach(a => a.addEventListener('click', () => $('#navLinks').classList.remove('open')));
$('#toTop').onclick = () => scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });

/* imleç ışığı, kart parıltısı, görünme */
const cg = $('#cglow');
addEventListener('pointermove', e => { cg.style.left = e.clientX + 'px'; cg.style.top = e.clientY + 'px'; }, { passive: true });
$$('.feat,.bn,.step,.ct-card').forEach(f => f.addEventListener('pointermove', e => { const r = f.getBoundingClientRect(); f.style.setProperty('--mx', (e.clientX - r.left) + 'px'); f.style.setProperty('--my', (e.clientY - r.top) + 'px'); }));
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
$$('.rv').forEach(el => io.observe(el));

/* ================= uygulama önizlemesi ================= */
const app = $('#app'), thread = $('#aThread'), input = $('#aInput');
const MODELS = {
  ollama: ['qwen3.5:9b', 'llama3.2:3b', 'mistral:7b', 'deepseek-r1:8b'],
  anthropic: ['claude-sonnet', 'claude-haiku'],
  openai: ['gpt-mini', 'gpt-large'],
  openrouter: ['qwen/qwen3-coder', 'meta-llama/llama-4'],
  custom: ['default']
};
const PNAME = { ollama:'Ollama', anthropic:'Anthropic', openai:'OpenAI', openrouter:'OpenRouter', custom:'Özel' };
let curProv = 'ollama', curModel = 'qwen3.5:9b', mode = 'build', busy = false, chg = 0;

function renderMenu() {
  const m = $('#aMenu');
  m.innerHTML = `<h6>${esc(t('app.models'))} · ${esc(PNAME[curProv])}</h6>` + MODELS[curProv].map(x => `<button type="button" data-m="${esc(x)}" class="${x === curModel ? 'on' : ''}">${esc(x)}<svg><use href="#i-check"/></svg></button>`).join('');
  $$('button', m).forEach(b => b.onclick = e => { e.stopPropagation(); setModel(b.dataset.m, true); $('#aModel').classList.remove('open'); });
}
function setModel(m, say) {
  curModel = m; $('#aModelName').textContent = m; $('#aUserModel').textContent = m; renderMenu();
  $$('.mtag').forEach(x => x.classList.toggle('on', x.textContent === m));
  if (say) toast(t('app.switched', { m }));
}
$('#aModelBtn').onclick = e => { e.stopPropagation(); $('#aModel').classList.toggle('open'); };
document.addEventListener('click', () => $('#aModel').classList.remove('open'));

function selectProvider(p, say) {
  curProv = p;
  $$('.a-prov').forEach(x => {
    const on = x.dataset.p === p; x.classList.toggle('on', on);
    $('.dot', x).classList.toggle('ok', on);
    const u = $('.use', x); if (on && !u) $('.nm', x).insertAdjacentHTML('afterend', `<span class="use" data-i18n="app.active">${esc(t('app.active'))}</span>`); else if (!on && u) u.remove();
  });
  $$('.prov').forEach(x => { const on = x.dataset.p === p; x.classList.toggle('on', on); $('.st', x).textContent = on ? t('prov.sel') : t('prov.pick'); });
  setModel(MODELS[p][0], false);
  renderProvModels();
  if (say) toast(t('app.prov', { p: PNAME[p] }));
}
$$('.a-prov').forEach(b => b.onclick = () => selectProvider(b.dataset.p, true));
$$('.prov').forEach(b => b.onclick = () => selectProvider(b.dataset.p, true));

function setMode(m, say) {
  mode = m;
  $$('#aSeg button').forEach(b => b.classList.toggle('on', b.dataset.m === m));
  $('#aModeTxt').textContent = m === 'plan' ? 'Plan' : 'Build';
  $('#aModeChip').classList.toggle('plan', m === 'plan');
  $$('.ag').forEach((a, i) => a.classList.toggle('on', (i === 0 && m === 'build') || (i === 1 && m === 'plan')));
  if (say) toast(t('app.mode', { m: m === 'plan' ? 'Plan' : 'Build' }));
}
$$('#aSeg button').forEach(b => b.onclick = () => setMode(b.dataset.m, true));
$('#aModeChip').onclick = () => setMode(mode === 'build' ? 'plan' : 'build', true);
$$('.ag').forEach((a, i) => a.onclick = () => { if (i < 2) setMode(i ? 'plan' : 'build', true); else { input.value = t(i === 2 ? 'id.4p' : 'id.2p'); input.focus(); } });
$$('.a-nav').forEach(b => b.onclick = () => {
  if (b.dataset.nav === 'home') { resetDemo(); return; }
  toast(t('app.tabSoon', { t: b.textContent.trim() }));
});
$$('.a-idea').forEach(b => b.onclick = () => { input.value = t({ intro:'id.1p', tests:'id.2p', todo:'id.3p', init:'id.4p' }[b.dataset.idea]); input.focus(); });

function scrollThread() { thread.scrollTop = thread.scrollHeight; }
function add(html, cls) { const d = document.createElement('div'); d.className = cls; d.innerHTML = html; thread.appendChild(d); scrollThread(); return d; }
function typeInto(el, text, done) {
  if (reduceMotion) { el.textContent = text; done && done(); return; }
  let i = 0; el.innerHTML = '<span class="caret"></span>';
  const tm = setInterval(() => { i += 2; el.innerHTML = esc(text.slice(0, i)) + '<span class="caret"></span>'; scrollThread(); if (i >= text.length) { clearInterval(tm); el.textContent = text; done && done(); } }, 16);
}
function resetDemo() {
  app.classList.remove('chatting'); thread.innerHTML = ''; busy = false;
  $('#aTitle').textContent = t('app.newChat');
  $$('.a-nav').forEach(x => x.classList.toggle('on', x.dataset.nav === 'home'));
}
function meta() { return `<span class="md">${mode === 'plan' ? 'Plan' : 'Build'}</span>${esc(curModel)}`; }
$('#aComp').addEventListener('submit', e => {
  e.preventDefault();
  const v = input.value.trim(); if (!v || busy) return;
  busy = true; input.value = '';
  app.classList.add('chatting');
  $('#aTitle').textContent = v.slice(0, 40);
  const sess = $('#aSess'); sess.innerHTML = `<div class="s-i">${esc(v.slice(0, 32))}<small>proje · ${new Date().toTimeString().slice(0, 5)}</small></div>`;
  add(esc(v), 'm-user');
  const b = add('<span class="caret"></span>', 'm-bot');
  setTimeout(() => {
    if (mode === 'plan') { typeInto(b, t('app.planReply'), () => { add(meta(), 'm-meta'); busy = false; }); return; }
    typeInto(b, t('app.writing'), () => {
      const tool = add(`<div class="tool-h"><svg><use href="#i-pencil"/></svg><b>${lang === 'tr' ? 'Yazma' : 'Write'}</b><code>merhaba.txt</code><span class="st">${esc(t('app.wait'))}</span></div>
        <div class="tool-b"><div class="perm-q"><svg><use href="#i-shield"/></svg>${esc(t('app.perm'))}</div>
        <div class="pv"><div class="hd">@@ -0,0 +1,2 @@</div><div class="add">+selam</div><div class="add">+dünya</div></div>
        <div class="acts"><button class="no" type="button"><svg><use href="#i-x"/></svg>${esc(t('app.deny'))}</button><button class="ok" type="button"><svg><use href="#i-check"/></svg>${esc(t('app.allow'))}</button></div></div>`, 'tool');
      const st = $('.st', tool), body = $('.tool-b', tool);
      $('.ok', tool).onclick = () => {
        st.textContent = '+2'; st.className = 'st ok';
        body.innerHTML = `<div class="note"><svg><use href="#i-check"/></svg>${esc(t('app.done'))}</div><div class="pv"><div class="add">+selam</div><div class="add">+dünya</div></div>`;
        chg++; $('#aChgCnt').textContent = '+' + (chg * 2) + ' −0';
        $('#aChg').innerHTML = `<div class="ci">merhaba.txt<b>+${chg * 2}</b></div>`;
        const r = add('<span class="caret"></span>', 'm-bot');
        setTimeout(() => typeInto(r, t('app.after'), () => { add(meta(), 'm-meta'); busy = false; }), 300);
      };
      $('.no', tool).onclick = () => {
        st.textContent = lang === 'tr' ? 'reddedildi' : 'declined'; st.className = 'st bad';
        body.innerHTML = `<div class="note bad"><svg><use href="#i-x"/></svg>${esc(t('app.denied'))}</div>`;
        const r = add('<span class="caret"></span>', 'm-bot');
        setTimeout(() => typeInto(r, t('app.afterNo'), () => { add(meta(), 'm-meta'); busy = false; }), 300);
      };
    });
  }, 600);
});
app.addEventListener('pointermove', e => { if (innerWidth < 1000 || reduceMotion) return; const r = app.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; app.style.transform = `perspective(1800px) rotateY(${x * 2.4}deg) rotateX(${-y * 2.4}deg)`; });
app.addEventListener('pointerleave', () => app.style.transform = '');

/* canlı sistem grafiği (önizleme) */
const N = 40, cpuH = [], ramH = [];
let cpu = 18, ram = 54;
for (let i = 0; i < N; i++) { cpu = walk(cpu, 6, 30); ram = walk(ram, 52, 60); cpuH.push(cpu); ramH.push(ram); }
function walk(v, lo, hi) { v += (Math.random() - .5) * (hi - lo) * .5; return Math.max(lo, Math.min(hi, v)); }
function spark(h) {
  const pts = h.map((v, i) => [i * (100 / (N - 1)), 30 - v / 100 * 30 * 1.6 + 4]).map(([x, y]) => [x, Math.max(1, Math.min(29, y))]);
  const l = 'M' + pts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L');
  return { l, f: l + ' L100 30 L0 30 Z' };
}
function drawSys() {
  const c = spark(cpuH), r = spark(ramH);
  $('#sCpuL').setAttribute('d', c.l); $('#sCpuF').setAttribute('d', c.f);
  $('#sRamL').setAttribute('d', r.l); $('#sRamF').setAttribute('d', r.f);
  $('#bCpuL').setAttribute('d', c.l); $('#bCpuF').setAttribute('d', c.f);
  $('#mCpu').textContent = Math.round(cpuH[N - 1]) + '%'; $('#bCpu').textContent = Math.round(cpuH[N - 1]) + '%';
  $('#mRam').textContent = Math.round(ramH[N - 1]) + '%';
}
drawSys();
if (!reduceMotion) setInterval(() => { if (document.hidden) return; cpuH.shift(); cpuH.push(walk(cpuH[N - 2], busy ? 30 : 6, busy ? 62 : 30)); ramH.shift(); ramH.push(walk(ramH[N - 2], 52, 60)); drawSys(); }, 1500);

/* özellikler: izin anahtarı kilitli */
$('#permSw').onclick = () => { const s = $('#permSw'); s.classList.remove('shake'); void s.offsetWidth; s.classList.add('shake'); toast(t('pd.lock')); };

/* sağlayıcı modelleri */
function renderProvModels() {
  const box = $('#provModels'); if (!box) return;
  if (curProv === 'custom') { box.innerHTML = `<span class="lbl">${esc(t('prov.custom'))}</span><span>${esc(t('prov.customTxt'))}</span>`; return; }
  box.innerHTML = `<span class="lbl">${esc(t('prov.models'))}</span>` + MODELS[curProv].map((m, i) => `<button class="mtag${m === curModel ? ' on' : ''}" style="animation-delay:${i * .05}s">${esc(m)}</button>`).join('') + `<span style="margin-left:6px;color:var(--muted)">${esc(t('prov.any'))}</span>`;
  $$('.mtag', box).forEach(b => b.onclick = () => setModel(b.textContent, true));
}

/* kısayollar */
function renderKeys() {
  const box = $('#keys'); if (!box) return;
  const mod = detected === 'macos' ? '⌘' : 'Ctrl';
  const rows = [['k.pal', [mod, 'K']], ['k.new', [mod, 'N']], ['k.exp', [mod, '⇧', 'E']], ['k.stop', ['Esc']], ['k.prev', ['↑']], ['k.mode', ['Tab']]];
  box.innerHTML = rows.map(([k, ks]) => `<div class="key-row"><span>${esc(t(k))}</span><span class="kk">${ks.map(x => `<kbd>${x}</kbd>`).join('')}</span></div>`).join('');
}
function renderRelDate() {
  const el = $('[data-reldate]'); if (!el || typeof RELEASE === 'undefined' || !RELEASE.date) return;
  const d = new Date(RELEASE.date + 'T12:00:00');
  el.dateTime = RELEASE.date;
  el.textContent = d.toLocaleDateString(lang === 'tr' ? 'tr-TR' : 'en-US', { day:'numeric', month:'long', year:'numeric' });
}

/* ================= indirme ================= */
for (const os in DOWNLOADS) DOWNLOADS[os].forEach(d => { if (!d.url) d.url = `downloads/${os}/${d.file}`; });
function fmtSize(n) { const mb = n / 1048576; return (lang === 'tr' ? mb.toFixed(1).replace('.', ',') : mb.toFixed(1)) + ' MB'; }
function placeInd() { const tab = $('.os-tab.on'), ind = $('#osInd'); if (tab) { ind.style.width = tab.offsetWidth + 'px'; ind.style.transform = `translateX(${tab.offsetLeft - 4}px)`; } }
function setOS(os, scroll) {
  curOS = os;
  $$('.os-tab').forEach(x => x.classList.toggle('on', x.dataset.os === os));
  placeInd();
  $('#dlTitle').innerHTML = `<svg><use href="#os-${os}"/></svg><span>${OS_NAME[os]}</span><span class="dl-ver">v${esc(VER)}</span>`;
  const big = $('#dlBig'); big.style.transform = 'scale(.7) rotate(-12deg)';
  setTimeout(() => { big.innerHTML = `<svg><use href="#os-${os}"/></svg>`; big.style.transform = ''; }, 160);
  renderDl();
  if (scroll) $('#download').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
}
function renderDl() {
  const box = $('#dlOptions'); if (!box) return;
  box.innerHTML = DOWNLOADS[curOS].map(d => `
    <button class="dl-opt" data-id="${esc(d.id)}">
      <span class="fi">${esc(d.type)}</span>
      <span class="tx"><b>${esc(d.label[lang])}</b><span>${esc(d.file)}${d.size ? ` · ${fmtSize(d.size)}` : ''}</span></span>
      <span class="ar"><svg><use href="#i-down"/></svg></span><i class="bar"></i>
    </button>`).join('');
  $$('.dl-opt', box).forEach(b => b.onclick = () => startDownload(b));
  renderDlMeta();
}
function renderDlMeta() {
  const box = $('#dlMeta'); if (!box) return;
  const info = typeof PLATFORM_INFO !== 'undefined' && PLATFORM_INFO[curOS];
  let html = '';
  if (info) {
    html += `<div class="meta-row"><span class="meta-k"><svg><use href="#i-cpu"/></svg>${esc(t('dl.req'))}</span><span class="meta-v">${esc(info.req[lang])}</span></div>`;
    html += `<ol class="meta-steps">${info.steps[lang].map(s => `<li>${esc(s).replace(/(chmod \+x \S+)/, '<code>$1</code>')}</li>`).join('')}</ol>`;
  }
  html += DOWNLOADS[curOS].filter(d => d.sha256).map(d => `<button class="sha" data-sha="${esc(d.sha256)}" title="${esc(d.sha256)}"><svg><use href="#i-hash"/></svg><span class="sha-k">${esc(t('dl.sha'))}</span><code>${d.sha256.slice(0, 16)}…${d.sha256.slice(-8)}</code><svg class="cp"><use href="#i-copy"/></svg></button>`).join('');
  box.innerHTML = html;
  $$('.sha', box).forEach(b => b.onclick = () => copyText(b.dataset.sha).then(ok => { if (ok) { b.classList.add('ok'); toast(t('dl.shaCopied')); setTimeout(() => b.classList.remove('ok'), 1600); } }));
}
async function copyText(s) {
  try { await navigator.clipboard.writeText(s); return true; }
  catch (e) { try { const ta = document.createElement('textarea'); ta.value = s; ta.style.cssText = 'position:fixed;top:-1000px;opacity:0'; document.body.appendChild(ta); ta.select(); const ok = document.execCommand('copy'); ta.remove(); return ok; } catch (_) { return false; } }
}
/* Dosya sunucuda var mı? (http/https'te denetlenir; yerelde açıldığında doğrudan indirilir) */
async function fileExists(url) {
  if (location.protocol === 'file:') return true;
  try { const r = await fetch(url, { method:'HEAD', cache:'no-store' }); return r.status !== 404; } catch (e) { return true; }
}
function findDl(id) { for (const k in DOWNLOADS) { const f = DOWNLOADS[k].find(d => d.id === id); if (f) return f; } }
function triggerFile(d) { if (!d.url) return false; const a = document.createElement('a'); a.href = d.url; a.download = d.file; document.body.appendChild(a); a.click(); a.remove(); return true; }
function startDownload(btn) {
  const d = findDl(btn.dataset.id);
  btn.classList.remove('loading'); void btn.offsetWidth; btn.classList.add('loading');
  Promise.all([fileExists(d.url), new Promise(r => setTimeout(r, 600))]).then(([exists]) => {
    const ok = exists && triggerFile(d);
    $('#modal .modal-card h3').textContent = ok ? t('m.t') : t('m.tSoon');
    $('#modal .modal-card p').textContent = ok ? t('m.d') : t('m.dSoon');
    $('#mFile').textContent = d.file;
    $('#modal .check').innerHTML = ok ? '<svg><use href="#i-check"/></svg>' : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>';
    const r = $('#mRetry'); r.style.display = ok ? '' : 'none'; r.href = d.url || '#'; r.setAttribute('download', d.file);
    $('#modal').classList.add('open');
  });
}
function closeModal() { $('#modal').classList.remove('open'); }
$('#modalX').onclick = closeModal; $('#mClose').onclick = closeModal;
$('#modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal(); });
addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
$$('.os-tab').forEach(b => b.onclick = () => setOS(b.dataset.os));
$$('[data-os-link]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); setOS(a.dataset.osLink, true); }));
$$('.os-tab').forEach(b => { if (b.dataset.os === detected) $('.badge', b).classList.add('show'); });
function updateHeroBtn() { $('#heroDlTxt').textContent = t('hero.dlfor', { os: OS_NAME[detected] }); $('#heroOsIc').innerHTML = `<use href="#os-${detected}"/>`; }
$('#heroDl').addEventListener('click', e => { e.preventDefault(); setOS(detected, true); });

/* bildirim */
let tt; function toast(msg) { $('#toastTxt').textContent = msg; const el = $('#toast'); el.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => el.classList.remove('show'), 2200); }

/* iletişim */
(function () {
  $('#ctName').textContent = CONTACT.name;
  $('#ctAvatar').textContent = CONTACT.name.split(/\s+/).map(w => w[0]).join('').slice(0, 2).toLocaleUpperCase('tr');
  $('#ctMail').textContent = CONTACT.email;
  $('#ctCopy').onclick = async () => {
    const b = $('#ctCopy');
    if (await copyText(CONTACT.email)) { b.classList.add('copied'); toast(t('ct.copied')); setTimeout(() => b.classList.remove('copied'), 1800); }
    else { const r = document.createRange(); r.selectNodeContents($('#ctMail')); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); toast(t('ct.copyFail')); }
  };
})();

/* sayaçlar */
const cio = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; cio.unobserve(e.target);
  const el = e.target, end = +el.dataset.count, pre = el.dataset.pre || '';
  if (reduceMotion) { el.textContent = pre + end; return; }
  const t0 = performance.now(), dur = 1100;
  (function step(now) { const p = Math.min(1, (now - t0) / dur), v = Math.round(end * (1 - Math.pow(1 - p, 3))); el.textContent = pre + v; if (p < 1) requestAnimationFrame(step); })(t0);
}), { threshold: .6 });
$$('[data-count]').forEach(el => cio.observe(el));

/* SSS: aynı anda tek soru açık */
$$('.faq details').forEach(d => d.addEventListener('toggle', () => { if (d.open) $$('.faq details').forEach(o => { if (o !== d) o.open = false; }); }));

/* başlat */
$('#yr').textContent = new Date().getFullYear();
applyLang();
onScroll();
requestAnimationFrame(() => setOS(curOS));
addEventListener('resize', placeInd);
