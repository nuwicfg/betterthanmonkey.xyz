const questions = [
    { q: "Dört köşeli bir odada, her köşede bir kedi var. Her kedinin karşısında 3 kedi var ve her kedinin kuyruğunda bir kedi oturuyor. Odada toplam kaç kedi vardır?", a: "Sadece 4 kedi vardır.", cat: "Mantık" },
    { q: "Neyi ne kadar çok alırsan, arkanda o kadar çok bırakırsın?", a: "Ayak izi.", cat: "Mantık" },
    { q: "Bazı aylar 30, bazıları 31 çeker; kaç ayda 28 gün vardır?", a: "12 ayın hepsinde 28 gün bulunur.", cat: "Mantık" },
    { q: "Doktorunuz size 3 hap verir ve bunları yarımşar saat arayla almanızı tavsiye ederse, ilaçların tamamını bitirmeniz ne kadar sürer?", a: "1 saat sürer. (İlkini hemen alırsın, diğerlerini 30. ve 60. dakikalarda).", cat: "Mantık" },
    { q: "Gece saat 8'de yatıyorum ve yatarken kurmalı saatimi sabah 9'a kuruyorum. Kaç saat uyurum?", a: "1 saat. Kurmalı mekanik saatler gece/gündüz ayrımı yapmaz.", cat: "Şaşırtmaca" },
    { q: "Sadece bir tek kibritiniz var, içinde bir gaz lambası, bir gaz ısıtıcısı ve bir de odun sobası bulunan karanlık ve soğuk bir odaya girdiniz. Önce hangisini yakarsınız?", a: "Kibriti.", cat: "Şaşırtmaca" },
    { q: "Adamın biri her cephesi güneye bakan bir ev inşa ediyor. Evi kocaman bir ayı ziyaret ederse bu ayı ne renk olur?", a: "Beyaz. Evi Kuzey Kutbunda olduğu için bu bir kutup ayısıdır.", cat: "Şaşırtmaca" },
    { q: "3 elma vardı ikisini aldım, kaç elmam var?", a: "2 elman var. (Çünkü iki tanesini aldın).", cat: "Mantık" },
    { q: "Musa gemisine her hayvandan kaçar adet aldı?", a: "Sıfır. Gemiyi yapan Musa değil Nuh'tu.", cat: "Kelime Oyunu" },
    { q: "Otobüs şoförüsün. İlk durakta 7 yolcu bindi, 5'i indi. İkinci durakta 8 indi, 4 bindi. Şoförün adı ne?", a: "Senin adın. (Otobüsü sen kullanıyorsun).", cat: "Şaşırtmaca" },
    { q: "Bir yarıştasın ve ikinciyi geçersen kaçıncı olursun?", a: "İkinci olursun.", cat: "Mantık" },
    { q: "Bir çiftçinin 17 koyunu vardı. Sürüde hastalık oldu, 9'u ağır hastalandı, diğerleri öldü. Kaç koyunu kaldı?", a: "9 koyunu kaldı. (Ölenler hariç 9'u hayatta).", cat: "Mantık" },
    { q: "10 metrelik bir merdivenden düştüm ama yaralanmadım. Neden?", a: "En alt basamaktan düştüğün için.", cat: "Şaşırtmaca" },
    { q: "İki madeni paranın toplamı 15 kuruştur ve biri 5 kuruş değildir. Bu paralar nedir?", a: "10 kuruş ve 5 kuruş. (Biri 10 kuruştur, 'biri 5 kuruş değildir' ifadesi diğerinin 5 kuruş olmasını engellemez).", cat: "Kelime Oyunu" },
    { q: "Kırmızı bir taşı mavi bir denize atarsan ne olur?", a: "Taş ıslanır ve batar.", cat: "Şaşırtmaca" },
    { q: "Elektrikli bir tren kuzeye gidiyor, rüzgar batıya esiyor. Duman hangi yöne gider?", a: "Elektrikli trenin dumanı olmaz.", cat: "Mantık" },
    { q: "Babamın bir oğlu var, ama benim kardeşim değil. O kim?", a: "Sensin.", cat: "Mantık" },
    { q: "Hangi soruya asla dürüstçe 'Evet' diyemezsin?", a: "'Uyuyor musun?' veya 'Ölü müsün?'", cat: "Kelime Oyunu" },
    { q: "İçinde delikler olmasına rağmen suyu içinde tutabilen şey nedir?", a: "Sünger.", cat: "Şaşırtmaca" },
    { q: "Aylin'in babasının 5 kızı var: Çaça, Çeçe, Çiçi, Çoço. Beşinci kızın adı nedir?", a: "Aylin.", cat: "Şaşırtmaca" },
    { q: "Uçak Türkiye ile Yunanistan sınırına tam ortaya düştü. Hayatta kalanlar nereye gömülür?", a: "Hayatta kalanlar gömülmez.", cat: "Mantık" },
    { q: "Bir koşu yarışındasın ve sonuncuyu geçtin. Kaçıncı oldun?", a: "Sonuncuyu geçemezsin. Eğer birini geçiyorsan o sonuncu değildir.", cat: "Mantık" },
    { q: "Sözlükte her zaman yanlış yazılan kelime hangisidir?", a: "'Yanlış' kelimesi.", cat: "Kelime Oyunu" },
    { q: "Bir ton demir mi daha ağırdır, bir ton pamuk mu?", a: "İkisi de aynı ağırlıktadır (Bir ton).", cat: "Mantık" },
    { q: "Beni yana çevirirsen her şeyim, ikiye bölersen hiçbir şeyim. Ben neyim?", a: "8 rakamı. (Yana çevirince sonsuzluk işareti, ikiye bölünce sıfır).", cat: "Şaşırtmaca" },
    { q: "Arabada bir baba ve oğul kaza yapıyor. Baba ölüyor. Çocuğu acile kaldırıyorlar. Cerrah 'Bu benim oğlum, onu ameliyat edemem' diyor. Cerrah kim?", a: "Çocuğun annesi.", cat: "Şaşırtmaca" },
    { q: "İstanbul'da yaşayan bir adamı neden Ankara'ya gömemezler?", a: "Çünkü adam hala yaşıyor.", cat: "Kelime Oyunu" },
    { q: "Bir adam karanlık bir odada, televizyon ve lamba olmadan saatlerce kitap okuyor. Nasıl?", a: "Adam görme engelli ve Braille alfabesiyle okuyor.", cat: "Şaşırtmaca" },
    { q: "Boş bir sepete kaç tane elma koyabilirsin?", a: "Sadece 1 tane. Çünkü ilkini koyduktan sonra sepet artık boş olmaz.", cat: "Mantık" },
    { q: "Hiç yalan söylemeyen bir insan ne zaman yalan söyler?", a: "'Şu an yalan söylüyorum' dediğinde. (Giritli Paradoksu).", cat: "Mantık" },
    { q: "Adam her gün işe giderken asansörle zemin kattan 10. kata çıkıyor. Ama sadece yanında biri varken veya yağmur yağdığında 10'a basabiliyor. Diğer günler 7. katta inip 3 kat yürüyor. Neden?", a: "Adam cüce olduğu için 10. katın düğmesine boyu yetmiyor. Yağmur yağdığında şemsiyesiyle basabiliyor.", cat: "Şaşırtmaca" },
    { q: "Önünde 3 kapı var. Birincisinde dev bir aslan, ikincisinde dev bir ateş, üçüncüsünde 3 yıldır hiçbir şey yememiş aslanlar var. Hangisinden geçmek en güvenlidir?", a: "Üçüncü kapıdan. Çünkü 3 yıldır hiçbir şey yemeyen aslanlar çoktan ölmüştür.", cat: "Mantık" },
    { q: "Bir elinde 3 elma ve 2 portakal, diğer elinde 4 elma ve 3 portakal varsa neye sahip olursun?", a: "Çok büyük ellere.", cat: "Kelime Oyunu" },
    { q: "İki kişi satranç oynuyordu. 5 el oynadılar ama ikisi de 3'er el kazandı. Beraberlik olmadı. Nasıl oldu?", a: "Farklı kişilerle oynuyorlardı.", cat: "Mantık" },
    { q: "İngiliz alfabesinde kaç harf vardır?", a: "15 harf. (İ-n-g-i-l-i-z a-l-f-a-b-e-s-i)", cat: "Kelime Oyunu" },
    { q: "Adam gece yatarken yatağının yanına bir bardak dolu, bir bardak da boş su koyuyor. Neden?", a: "Gece susarsa içmek için, susamazsa içmemek için.", cat: "Şaşırtmaca" },
    { q: "Dün yarın olsaydı, bugün perşembe olurdu. Bugün günlerden nedir?", a: "Cumartesi.", cat: "Mantık" },
    { q: "7. ayın 7'si 1977 yılında saat 7:77'de doğduğunu söyleyen birine ne dersin?", a: "Yalancı. 77 geçe diye bir saat yoktur.", cat: "Mantık" },
    { q: "Hangi sorunun cevabı her zaman değişir?", a: "'Saat kaç?'", cat: "Kelime Oyunu" },
    { q: "Kırmızı araba kırmızı evde, mavi araba mavi evde, beyaz araba beyaz evdeyse, sera (greenhouse) ne renktir?", a: "Şeffaftır. (Sera camdan yapılır).", cat: "Mantık" },
    { q: "Adam gece yarısı siyah arabasıyla, farları kapalı, sokak lambaları sönük bir şekilde yolda ilerliyor. Yola aniden siyah bir köpek atlıyor ve adam frene basıp duruyor. Köpeği nasıl gördü?", a: "Gece yarısı değildi, gündüzdü.", cat: "Şaşırtmaca" },
    { q: "Su dolu bir kovayı nasıl daha hafif hale getirirsin?", a: "Altına bir delik açarak.", cat: "Mantık" },
    { q: "Babanın 4 çocuğu var: Ali, Veli, Selami... Dördüncü çocuğun adı nedir?", a: "Senin adın. (Çünkü babanın çocukları).", cat: "Şaşırtmaca" },
    { q: "10 balığın var. 2'si boğuldu, 3'ü yüzerek kaçtı. Kaç balığın kaldı?", a: "10 balık kaldı. Balıklar suda boğulmaz ve akvaryumdan yüzerek kaçamazlar.", cat: "Şaşırtmaca" },
    { q: "Yarım elma neye benzer?", a: "Diğer yarısına.", cat: "Mantık" },
    { q: "Elmayı ısırdın ve içinde 1 kurt buldun. Bundan daha kötü ne olabilir?", a: "Yarım kurt bulmak. (Bu, diğer yarısını yediğin anlamına gelir).", cat: "Kelime Oyunu" },
    { q: "Sana ait olup başkalarının senden daha fazla kullandığı şey nedir?", a: "İsmin.", cat: "Kelime Oyunu" },
    { q: "Bir tepsi baklava 10 kişiye 10 eşit parçada dağıtıldı. Ama tepside hala 1 dilim var. Nasıl?", a: "Sonuncu kişi dilimini tepsiyle birlikte almıştır.", cat: "Mantık" },
    { q: "İki baba ve iki oğul balık tutmaya gider. Her biri 1 balık tutar. Toplamda sadece 3 balık tutmuşlardır. Nasıl?", a: "Çünkü balığa dede, baba ve torun gitmiştir.", cat: "Mantık" },
    { q: "Ali'nin annesinin 4 çocuğu var. Kuzey, Güney, Doğu ve...?", a: "Ali.", cat: "Şaşırtmaca" },
    { q: "Dışarısı yağmurluyken hiçbir koruması ve şemsiyesi olmayan bir adamın saçı hiç ıslanmadı. Neden?", a: "Adam keldi.", cat: "Şaşırtmaca" },
    { q: "Hangi ay 28 gün çeker?", a: "Bütün aylar 28 gün çeker.", cat: "Kelime Oyunu" },
    { q: "Bir sepette 5 elma var. 5 çocuğa birer tane elma veriyorsun, ama sepette hala 1 elma var. Nasıl oldu?", a: "Beşinci çocuğa elmayı sepetin içinde verdin.", cat: "Mantık" },
    { q: "Ne kadar çok varsa o kadar az görürsün. Nedir bu?", a: "Karanlık.", cat: "Kelime Oyunu" },
    { q: "Bir doktor, bir otobüs şoförü ve bir polis memuru sana aşık oldu. Kiminle evlenirsin?", a: "Kararı sen verirsin, ama doktorla evlenmek en mantıklısı olabilir (Şaşırtmaca, mantık yok).", cat: "Kelime Oyunu" },
    { q: "Hangi harf en çok su taşır?", a: "C (Sea - İngilizce deniz).", cat: "Kelime Oyunu" },
    { q: "Bir atı suya götürebilirsin ama ona ne yaptıramazsın?", a: "Zorla su içiremezsin.", cat: "Mantık" },
    { q: "Gökyüzünden düşen ama asla kırılmayan şey nedir?", a: "Yağmur.", cat: "Kelime Oyunu" },
    { q: "Hangi bankada para bulunmaz?", a: "Kan bankasında.", cat: "Kelime Oyunu" },
    { q: "Bir kedi 3 fareyi 3 dakikada yakalıyorsa, 100 kedi 100 fareyi kaç dakikada yakalar?", a: "Yine 3 dakikada.", cat: "Mantık" },
    { q: "Ne kanı vardır ne de canı, ama beş parmağı vardır?", a: "Eldiven.", cat: "Şaşırtmaca" },
    { q: "Beni çiğneyebilirsin ama yutamazsın. Ben neyim?", a: "Sakız.", cat: "Kelime Oyunu" },
    { q: "Benim 4 bacağım var ama yürüyemem. Neyim ben?", a: "Masa veya sandalye.", cat: "Kelime Oyunu" },
    { q: "Kolu var, bacağı yok. Boynu var, başı yok. Nedir bu?", a: "Gömlek.", cat: "Kelime Oyunu" },
    { q: "Hangi ayakkabı ile koşulmaz?", a: "At nalıyla veya fren pabucuyla.", cat: "Kelime Oyunu" },
    { q: "Suyun altında nefes alabilen ama balık olmayan şey nedir?", a: "Dalgıç.", cat: "Mantık" },
    { q: "Her zaman yükselen ama asla inmeyen şey nedir?", a: "Yaşın.", cat: "Kelime Oyunu" },
    { q: "Hangi kapıdan girilmez?", a: "Çıkar kapısından.", cat: "Kelime Oyunu" },
    { q: "Ağzı var, dili yok. Nefesi var, canı yok. Nedir bu?", a: "Flüt / Kaval.", cat: "Kelime Oyunu" },
    { q: "Düşünce kanamayan tek yer neresidir?", a: "Akla gelenler.", cat: "Kelime Oyunu" },
    { q: "Gözü var ama göremez. Nedir bu?", a: "İğne.", cat: "Kelime Oyunu" },
    { q: "Hem sıcak, hem soğuk olabilen, ama tutamadığın şey nedir?", a: "Haber.", cat: "Kelime Oyunu" },
    { q: "Ayağı olmadan yürüyen, kanadı olmadan uçan şey nedir?", a: "Zaman.", cat: "Kelime Oyunu" },
    { q: "Güneşe çıktığında yok olan, gölgede büyüyen şey nedir?", a: "Buz.", cat: "Mantık" },
    { q: "Kendini asla ısıramayan şey nedir?", a: "Dişlerin.", cat: "Mantık" },
    { q: "Sen beni ne kadar çok kullanırsan, ben o kadar küçülürüm. Neyim ben?", a: "Sabun.", cat: "Kelime Oyunu" },
    { q: "Başı olan ama beyni olmayan şey nedir?", a: "Çivi.", cat: "Kelime Oyunu" },
    { q: "Kırıldığında daha çok işe yarayan şey nedir?", a: "Yumurta.", cat: "Kelime Oyunu" },
    { q: "Ateşböceği ne zaman ışık saçmaz?", a: "Gündüz.", cat: "Mantık" },
    { q: "Sadece tek bir gözü var ama göremiyor. Neyim ben?", a: "Fırtına.", cat: "Kelime Oyunu" },
    { q: "Hangi şehirde hiç insan yaşamaz?", a: "Nevşehir (Şaşırtmaca).", cat: "Kelime Oyunu" },
    { q: "Bağırsan susar, sussan bağırır. Nedir bu?", a: "Yankı.", cat: "Kelime Oyunu" },
    { q: "Yazın giyinir, kışın soyunur. Nedir bu?", a: "Ağaç.", cat: "Kelime Oyunu" },
    { q: "Geceleri çıkar, gündüzleri kaybolur. Nedir bu?", a: "Yıldız.", cat: "Kelime Oyunu" },
    { q: "Termometre yere düşerse ne olur?", a: "Kırılır.", cat: "Mantık" },
    { q: "Dışı var, içi yok. Tekmeyi yer, suçu yok.", a: "Futbol topu.", cat: "Kelime Oyunu" },
    { q: "Suyun üstünde yürüyebilen ama ıslanmayan şey nedir?", a: "Köprü.", cat: "Mantık" },
    { q: "Zebra neden çizgilidir?", a: "Pijamalarıyla doğduğu için.", cat: "Kelime Oyunu" },
    { q: "En çok kardeşi olan meyve nedir?", a: "Üzüm.", cat: "Kelime Oyunu" },
    { q: "Hangi bağda üzüm yetişmez?", a: "Ayakkabı bağında.", cat: "Kelime Oyunu" },
    { q: "Adam her gün duş alıyor ama hiç ıslanmıyor. Neden?", a: "Çünkü suyu açmıyor.", cat: "Şaşırtmaca" },
    { q: "Hangi kuş uçmaz?", a: "Devekuşu veya kivi kuşu.", cat: "Mantık" },
    { q: "Dünyanın en derin denizinde en ağır taş nasıl olur?", a: "Islak olur.", cat: "Mantık" },
    { q: "Görmeden inanılan, tutmadan bilinen şey nedir?", a: "Rüya.", cat: "Kelime Oyunu" },
    { q: "Açıldığında dünyayı gösteren ama aslında kör olan şey nedir?", a: "Televizyon / Monitör.", cat: "Kelime Oyunu" },
    { q: "İçi beyaz, dışı yeşil olan, ama meyve olmayan şey nedir?", a: "Karpuz.", cat: "Kelime Oyunu" },
    { q: "Yüzü var ama gözü yok. Kolları var ama elleri yok. Nedir bu?", a: "Saat.", cat: "Kelime Oyunu" },
    { q: "Konuşurken beni kırarsın. Ben neyim?", a: "Sessizlik.", cat: "Kelime Oyunu" },
    { q: "Benim adım iki hece, çalışırım gündüz gece.", a: "Saat.", cat: "Kelime Oyunu" },
    { q: "İçi ateş, dışı taş. Yarısı gece, yarısı gündüz. Nedir bu?", a: "Dünya.", cat: "Kelime Oyunu" },
    { q: "Hangi hastalıkta reçete yazılmaz?", a: "Aşk hastalığında.", cat: "Kelime Oyunu" },
    { q: "Hem yediğin hem içtiğin ama doymadığın şey nedir?", a: "Küfür veya laf.", cat: "Kelime Oyunu" },
    { q: "Hem açar hem kapatır. Nedir bu?", a: "Anahtar.", cat: "Kelime Oyunu" }
];

// DOM Elementleri
const questionsListContainer = document.getElementById('questions-list');
const themeToggleBtn = document.getElementById('theme-toggle');
const searchInput = document.getElementById('search-input');
const randomBtn = document.getElementById('random-btn');
const scrollTopBtn = document.getElementById('scrollTopBtn');
const emptyState = document.getElementById('empty-state');
const toast = document.getElementById('toast');
const scrollProgress = document.getElementById('scroll-progress');
const tabBtns = document.querySelectorAll('.tab-btn');
const favFilterBtn = document.getElementById('fav-filter-btn');
const resetBtn = document.getElementById('reset-btn');

// Evrim DOM
const currentRankEl = document.getElementById('current-rank');
const evoProgressBar = document.getElementById('evo-progress-bar');
const correctCountEl = document.getElementById('correct-count');

// Uygulama Değişkenleri
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
let correctAnswers = JSON.parse(localStorage.getItem('correctAnswers')) || [];
let currentCategory = 'all';
let showOnlyFavorites = false;
let voices = [];

// Zeka Seviyeleri (Evolution Ranks)
const ranks = [
    { threshold: 0, name: "Amip 🦠" },
    { threshold: 5, name: "Tek Hücreli 🧫" },
    { threshold: 15, name: "Beyinsiz 🧠🚫" },
    { threshold: 30, name: "Maymun Altı 🙊" },
    { threshold: 50, name: "Maymun Seviyesi 🐵" },
    { threshold: 75, name: "İnsan Başlangıcı 🚶" },
    { threshold: 90, name: "Maymundan Akıllı! 🧠👑" },
    { threshold: 100, name: "Dahi (Final Boss) 🧙‍♂️" }
];

// Evrim Durumunu Güncelle
function updateEvolution() {
    const score = correctAnswers.length;
    let currentRank = ranks[0].name;

    for (let i = ranks.length - 1; i >= 0; i--) {
        if (score >= ranks[i].threshold) {
            currentRank = ranks[i].name;
            break;
        }
    }

    if (currentRankEl) currentRankEl.textContent = currentRank;
    if (correctCountEl) correctCountEl.textContent = score;
    
    const progressPercent = Math.min((score / 100) * 100, 100);
    if (evoProgressBar) evoProgressBar.style.width = progressPercent + "%";
}

// Sesleri Yükle
function loadVoices() {
    voices = window.speechSynthesis.getVoices();
}
if (window.speechSynthesis.onvoiceschanged !== undefined) {
    window.speechSynthesis.onvoiceschanged = loadVoices;
}
loadVoices();

// Toast Bildirimi
function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
}

// Tema Kontrolü
if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-mode');
    if (themeToggleBtn) themeToggleBtn.textContent = '☀️';
}

if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        themeToggleBtn.textContent = isDark ? '☀️' : '🌙';
    });
}

// Kaydırma İlerleme Çubuğu
window.addEventListener('scroll', () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    if (scrollProgress) scrollProgress.style.width = scrolled + "%";

    if (scrollTopBtn) {
        if (winScroll > 300) {
            scrollTopBtn.style.display = 'flex';
        } else {
            scrollTopBtn.style.display = 'none';
        }
    }
});

// Favori Ekleme/Çıkarma
function toggleFavorite(index) {
    const favIdx = favorites.indexOf(index);
    if (favIdx > -1) {
        favorites.splice(favIdx, 1);
    } else {
        favorites.push(index);
        showToast('Favorilere eklendi! ❤️');
    }
    localStorage.setItem('favorites', JSON.stringify(favorites));
    renderQuestions();
}

// Doğru/Yanlış İşaretleme
function markCorrect(index, isCorrect) {
    const currentIdx = correctAnswers.indexOf(index);
    if (isCorrect) {
        if (currentIdx === -1) {
            correctAnswers.push(index);
            showToast('Tebrikler, bir adım daha zekileştin! 🧠');
        }
    } else {
        if (currentIdx > -1) {
            correctAnswers.splice(currentIdx, 1);
        }
    }
    localStorage.setItem('correctAnswers', JSON.stringify(correctAnswers));
    updateEvolution();
    renderQuestions();
}

let currentVoiceIndex = 0;
function speakQuestion(text) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const msg = new SpeechSynthesisUtterance(text);
        const trVoices = voices.filter(v => v.lang.includes('tr'));
        if (trVoices.length > 0) {
            const selectedVoice = trVoices[currentVoiceIndex % trVoices.length];
            msg.voice = selectedVoice;
            currentVoiceIndex++;
        }
        msg.lang = 'tr-TR';
        msg.rate = 0.9;
        msg.pitch = 1.0;
        window.speechSynthesis.speak(msg);
    } else {
        showToast('Tarayıcınız sesli okumayı desteklemiyor.');
    }
}

// Scroll Reveal Observer
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

// Soruları Listeleme
function renderQuestions() {
    if (!questionsListContainer) return;
    questionsListContainer.innerHTML = '';
    const term = searchInput ? searchInput.value.toLowerCase() : '';
    let visibleCount = 0;

    questions.forEach((q, index) => {
        const isFav = favorites.includes(index);
        const isCorrect = correctAnswers.includes(index);
        const matchesSearch = q.q.toLowerCase().includes(term);
        const matchesCategory = currentCategory === 'all' || q.cat === currentCategory;
        const matchesFavFilter = !showOnlyFavorites || isFav;

        if (matchesSearch && matchesCategory && matchesFavFilter) {
            visibleCount++;
            const itemDiv = document.createElement('div');
            itemDiv.className = 'question-item';
            
            const headerFlex = document.createElement('div');
            headerFlex.className = 'question-header-flex';

            const qText = document.createElement('div');
            qText.className = 'question-text';
            qText.textContent = `${index + 1}. ${q.q}`;

            const actionBtns = document.createElement('div');
            actionBtns.className = 'action-btns';

            const favBtn = document.createElement('button');
            favBtn.className = `fav-btn ${isFav ? 'active' : ''}`;
            favBtn.innerHTML = isFav ? '❤️' : '🤍';
            favBtn.onclick = () => toggleFavorite(index);

            const ttsBtn = document.createElement('button');
            ttsBtn.className = 'tts-btn';
            ttsBtn.innerHTML = '🔊';
            ttsBtn.onclick = () => speakQuestion(q.q);

            const copyBtn = document.createElement('button');
            copyBtn.className = 'copy-btn';
            copyBtn.innerHTML = '📋';
            copyBtn.onclick = () => {
                navigator.clipboard.writeText(q.q).then(() => {
                    showToast('Soru kopyalandı! 📋');
                });
            };

            actionBtns.append(ttsBtn, copyBtn, favBtn);
            headerFlex.append(qText, actionBtns);

            const answerBtn = document.createElement('button');
            answerBtn.className = 'minimal-btn';
            answerBtn.textContent = 'Cevabı Gör';

            const aBox = document.createElement('div');
            aBox.className = 'answer-box';
            aBox.textContent = q.a;

            answerBtn.onclick = () => {
                const isOpen = aBox.style.display === 'block';
                aBox.style.display = isOpen ? 'none' : 'block';
                answerBtn.textContent = isOpen ? 'Cevabı Gör' : 'Gizle';
            };

            // Zeka Durumu Butonları
            const quizContainer = document.createElement('div');
            quizContainer.style.marginTop = '15px';
            quizContainer.style.display = 'flex';
            quizContainer.style.alignItems = 'center';
            quizContainer.style.gap = '10px';

            const checkBtn = document.createElement('button');
            checkBtn.className = `check-btn ${isCorrect ? 'active' : ''}`;
            checkBtn.innerHTML = '✅';
            checkBtn.onclick = () => markCorrect(index, true);

            const crossBtn = document.createElement('button');
            crossBtn.className = 'cross-btn';
            crossBtn.innerHTML = '❌';
            crossBtn.onclick = () => markCorrect(index, false);

            quizContainer.append(checkBtn, crossBtn);
            
            if (isCorrect) {
                const badge = document.createElement('span');
                badge.className = 'intelligence-status smarter';
                badge.textContent = '🧠 Bildin!';
                badge.style.display = 'block';
                quizContainer.append(badge);
            }

            itemDiv.append(headerFlex, answerBtn, aBox, quizContainer);
            questionsListContainer.append(itemDiv);
            observer.observe(itemDiv);
        }
    });

    if (emptyState) emptyState.classList.toggle('hidden', visibleCount > 0);
}

// Event Listeners
if (searchInput) searchInput.addEventListener('input', renderQuestions);

if (randomBtn) {
    randomBtn.addEventListener('click', () => {
        const items = document.querySelectorAll('.question-item');
        if (items.length === 0) return;
        const randomIdx = Math.floor(Math.random() * items.length);
        const selected = items[randomIdx];
        selected.scrollIntoView({ behavior: 'smooth', block: 'center' });
        selected.style.boxShadow = '0 0 20px var(--primary-color)';
        setTimeout(() => selected.style.boxShadow = '', 2000);
    });
}

if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

if (resetBtn) {
    resetBtn.addEventListener('click', () => {
        if (confirm('Tüm zeka ilerlemeni sıfırlamak istediğine emin misin? Tekrar amip olacaksın! 🦠')) {
            correctAnswers = [];
            localStorage.setItem('correctAnswers', JSON.stringify(correctAnswers));
            updateEvolution();
            renderQuestions();
            showToast('Zeka seviyen sıfırlandı. Yolculuk baştan başlıyor! 🔄');
        }
    });
}

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        if (btn.id === 'fav-filter-btn') {
            showOnlyFavorites = !showOnlyFavorites;
            btn.classList.toggle('active-filter', showOnlyFavorites);
        } else {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = btn.dataset.category;
            showOnlyFavorites = false;
            if (favFilterBtn) favFilterBtn.classList.remove('active-filter');
        }
        renderQuestions();
    });
});

// İlk Yükleme
updateEvolution();
renderQuestions();
