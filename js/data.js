/* Site content. Add a work here and it appears in the grid; add it to HERO to feature it. */

// kind: 'video' | 'image'. shape: 'tall' (9:16), 'wide' (16:9), 'post' (4:5).
// type: key in the i18n table (t_*). ai: true marks work made with AI.
window.WORKS = [
  { id: 'sumer-film', client: 'Sumer Space', kind: 'video', shape: 'wide', type: 't_brandfilm', src: 'assets/v/sumer-film.mp4', poster: 'assets/v/sumer-film.jpg', ai: true },
  { id: 'sumer-making', client: 'Sumer Space', kind: 'video', shape: 'tall', type: 't_making', src: 'assets/v/sumer-making.mp4', poster: 'assets/v/sumer-making.jpg', ai: true },
  { id: 'sumer-vfx', client: 'Sumer Space', kind: 'video', shape: 'wide', type: 't_vfx', src: 'assets/v/sumer-vfx.mp4', poster: 'assets/v/sumer-vfx.jpg' },
  { id: 'sumer-slide1', client: 'Sumer Space', kind: 'video', shape: 'wide', type: 't_slide', src: 'assets/v/sumer-slide1.mp4', poster: 'assets/v/sumer-slide1.jpg', ai: true },
  { id: 'sumer-slide2', client: 'Sumer Space', kind: 'video', shape: 'wide', type: 't_slide', src: 'assets/v/sumer-slide2.mp4', poster: 'assets/v/sumer-slide2.jpg', ai: true },
  { id: 'sumer-slide3', client: 'Sumer Space', kind: 'video', shape: 'wide', type: 't_slide', src: 'assets/v/sumer-slide3.mp4', poster: 'assets/v/sumer-slide3.jpg', ai: true },
  { id: 'sumer-slide4', client: 'Sumer Space', kind: 'video', shape: 'wide', type: 't_slide', src: 'assets/v/sumer-slide4.mp4', poster: 'assets/v/sumer-slide4.jpg', ai: true },
  { id: 'sumer-slide5', client: 'Sumer Space', kind: 'video', shape: 'wide', type: 't_slide', src: 'assets/v/sumer-slide5.mp4', poster: 'assets/v/sumer-slide5.jpg', ai: true },
  { id: 'sumer-slide6', client: 'Sumer Space', kind: 'video', shape: 'wide', type: 't_slide', src: 'assets/v/sumer-slide6.mp4', poster: 'assets/v/sumer-slide6.jpg', ai: true },
  { id: 'sumer-slide7', client: 'Sumer Space', kind: 'video', shape: 'wide', type: 't_slide', src: 'assets/v/sumer-slide7.mp4', poster: 'assets/v/sumer-slide7.jpg', ai: true },
  { id: 'sumer-slide8', client: 'Sumer Space', kind: 'video', shape: 'wide', type: 't_slide', src: 'assets/v/sumer-slide8.mp4', poster: 'assets/v/sumer-slide8.jpg', ai: true },
  { id: 'sumer-slide9', client: 'Sumer Space', kind: 'video', shape: 'wide', type: 't_slide', src: 'assets/v/sumer-slide9.mp4', poster: 'assets/v/sumer-slide9.jpg', ai: true },
  { id: 'sumer-slide10', client: 'Sumer Space', kind: 'video', shape: 'wide', type: 't_slide', src: 'assets/v/sumer-slide10.mp4', poster: 'assets/v/sumer-slide10.jpg', ai: true },
  { id: 'sumer-slide11', client: 'Sumer Space', kind: 'video', shape: 'wide', type: 't_slide', src: 'assets/v/sumer-slide11.mp4', poster: 'assets/v/sumer-slide11.jpg', ai: true },
  { id: 'sumer-slide12', client: 'Sumer Space', kind: 'video', shape: 'wide', type: 't_slide', src: 'assets/v/sumer-slide12.mp4', poster: 'assets/v/sumer-slide12.jpg', ai: true },
  { id: 'sumer-slide13', client: 'Sumer Space', kind: 'video', shape: 'wide', type: 't_slide', src: 'assets/v/sumer-slide13.mp4', poster: 'assets/v/sumer-slide13.jpg', ai: true },
  { id: 'sumer-rooted', client: 'Sumer Space', kind: 'image', shape: 'post', type: 't_post', src: 'assets/i/post-rooted.jpg', poster: 'assets/i/post-rooted.jpg' },
  { id: 'sumer-leap', client: 'Sumer Space', kind: 'image', shape: 'post', type: 't_post', src: 'assets/i/post-leap.jpg', poster: 'assets/i/post-leap.jpg' },
  { id: 'sumer-story', client: 'Sumer Space', kind: 'image', shape: 'post', type: 't_post', src: 'assets/i/post-story.jpg', poster: 'assets/i/post-story.jpg' },
  { id: 'sumer-wedo', client: 'Sumer Space', kind: 'image', shape: 'post', type: 't_post', src: 'assets/i/post-wedo.jpg', poster: 'assets/i/post-wedo.jpg' },
  { id: 'kalekim-factory', client: 'Kalekim Iraq', kind: 'video', shape: 'wide', type: 't_factory', src: 'assets/v/kalekim-factory.mp4', poster: 'assets/v/kalekim-factory.jpg' },
  { id: 'kalekim-usta-duhok', client: 'Kalekim Iraq', kind: 'video', shape: 'wide', type: 't_event', src: 'assets/v/kalekim-usta-duhok.mp4', poster: 'assets/v/kalekim-usta-duhok.jpg' },
  { id: 'kalekim-slide', client: 'Kalekim Iraq', kind: 'video', shape: 'wide', type: 't_factory', src: 'assets/v/kalekim-slide.mp4', poster: 'assets/v/kalekim-slide.jpg' },
  { id: 'kalekim-1069', client: 'Kalekim Iraq', kind: 'video', shape: 'tall', type: 't_film', src: 'assets/v/kalekim-1069.mp4', poster: 'assets/v/kalekim-1069.jpg', ai: true },
  { id: 'kalekim-3120', client: 'Kalekim Iraq', kind: 'video', shape: 'tall', type: 't_film', src: 'assets/v/kalekim-3120.mp4', poster: 'assets/v/kalekim-3120.jpg', ai: true },
  { id: 'kalekim-3151', client: 'Kalekim Iraq', kind: 'video', shape: 'tall', type: 't_film', src: 'assets/v/kalekim-3151.mp4', poster: 'assets/v/kalekim-3151.jpg', ai: true },
  { id: 'kalekim-4121', client: 'Kalekim Iraq', kind: 'video', shape: 'tall', type: 't_film', src: 'assets/v/kalekim-4121.mp4', poster: 'assets/v/kalekim-4121.jpg', ai: true },
  { id: 'kalekim-performa', client: 'Kalekim Iraq', kind: 'video', shape: 'tall', type: 't_film', src: 'assets/v/kalekim-performa.mp4', poster: 'assets/v/kalekim-performa.jpg', ai: true },
  { id: 'kalekim-ultrafugaflex', client: 'Kalekim Iraq', kind: 'video', shape: 'tall', type: 't_film', src: 'assets/v/kalekim-ultrafugaflex.mp4', poster: 'assets/v/kalekim-ultrafugaflex.jpg', ai: true },
  { id: 'kalekim-usta-mosul', client: 'Kalekim Iraq', kind: 'video', shape: 'tall', type: 't_event', src: 'assets/v/kalekim-usta-mosul.mp4', poster: 'assets/v/kalekim-usta-mosul.jpg' },
  { id: 'kalekim-usta-sulemani', client: 'Kalekim Iraq', kind: 'video', shape: 'tall', type: 't_event', src: 'assets/v/kalekim-usta-sulemani.mp4', poster: 'assets/v/kalekim-usta-sulemani.jpg' },
  { id: 'duhok-final3', client: 'Duhok Store', kind: 'video', shape: 'wide', type: 't_ad', src: 'assets/v/duhok-final3.mp4', poster: 'assets/v/duhok-final3.jpg' },
  { id: 'duhok-reel', client: 'Duhok Store', kind: 'video', shape: 'tall', type: 't_reel', src: 'assets/v/duhok-reel.mp4', poster: 'assets/v/duhok-reel.jpg' },
  { id: 'duhok-post1', client: 'Duhok Store', kind: 'video', shape: 'tall', type: 't_reel', src: 'assets/v/duhok-post1.mp4', poster: 'assets/v/duhok-post1.jpg' },
  { id: 'duhok-jersey', client: 'Duhok Store', kind: 'video', shape: 'wide', type: 't_ad', src: 'assets/v/duhok-jersey.mp4', poster: 'assets/v/duhok-jersey.jpg' },
  { id: 'duhok-v222', client: 'Duhok Store', kind: 'video', shape: 'wide', type: 't_ad', src: 'assets/v/duhok-v222.mp4', poster: 'assets/v/duhok-v222.jpg' },
  { id: 'duhok-kids', client: 'Duhok Store', kind: 'video', shape: 'tall', type: 't_reel', src: 'assets/v/duhok-kids.mp4', poster: 'assets/v/duhok-kids.jpg' },
  { id: 'bayer-ai', client: 'Bayer Shoes', kind: 'video', shape: 'tall', type: 't_film', src: 'assets/v/bayer-ai.mp4', poster: 'assets/v/bayer-ai.jpg', ai: true },
  { id: 'bayer-black', client: 'Bayer Shoes', kind: 'video', shape: 'tall', type: 't_film', src: 'assets/v/bayer-black.mp4', poster: 'assets/v/bayer-black.jpg', ai: true },
  { id: 'bayer-twocolor', client: 'Bayer Shoes', kind: 'video', shape: 'tall', type: 't_film', src: 'assets/v/bayer-twocolor.mp4', poster: 'assets/v/bayer-twocolor.jpg', ai: true },
  { id: 'bayer-women1', client: 'Bayer Shoes', kind: 'video', shape: 'tall', type: 't_film', src: 'assets/v/bayer-women1.mp4', poster: 'assets/v/bayer-women1.jpg', ai: true },
  { id: 'bayer-winter', client: 'Bayer Shoes', kind: 'video', shape: 'tall', type: 't_reel', src: 'assets/v/bayer-winter.mp4', poster: 'assets/v/bayer-winter.jpg' },
  { id: 'bayer-jacket', client: 'Bayer Shoes', kind: 'video', shape: 'tall', type: 't_reel', src: 'assets/v/bayer-jacket.mp4', poster: 'assets/v/bayer-jacket.jpg' },
  { id: 'bayer-snow', client: 'Bayer Shoes', kind: 'video', shape: 'tall', type: 't_reel', src: 'assets/v/bayer-snow.mp4', poster: 'assets/v/bayer-snow.jpg' },
  { id: 'bayer-women', client: 'Bayer Shoes', kind: 'video', shape: 'tall', type: 't_reel', src: 'assets/v/bayer-women.mp4', poster: 'assets/v/bayer-women.jpg' },
  { id: 'bayer-reel2', client: 'Bayer Shoes', kind: 'video', shape: 'tall', type: 't_reel', src: 'assets/v/bayer-reel2.mp4', poster: 'assets/v/bayer-reel2.jpg' },
  { id: 'bayer-slide1', client: 'Bayer Shoes', kind: 'video', shape: 'tall', type: 't_slide', src: 'assets/v/bayer-slide1.mp4', poster: 'assets/v/bayer-slide1.jpg' },
  { id: 'bayer-slide2', client: 'Bayer Shoes', kind: 'video', shape: 'tall', type: 't_slide', src: 'assets/v/bayer-slide2.mp4', poster: 'assets/v/bayer-slide2.jpg' },
  { id: 'bayer-slide3', client: 'Bayer Shoes', kind: 'video', shape: 'tall', type: 't_slide', src: 'assets/v/bayer-slide3.mp4', poster: 'assets/v/bayer-slide3.jpg' },
  { id: 'bayer-slide4', client: 'Bayer Shoes', kind: 'video', shape: 'tall', type: 't_slide', src: 'assets/v/bayer-slide4.mp4', poster: 'assets/v/bayer-slide4.jpg' },
  { id: 'bayer-slide5', client: 'Bayer Shoes', kind: 'video', shape: 'tall', type: 't_slide', src: 'assets/v/bayer-slide5.mp4', poster: 'assets/v/bayer-slide5.jpg' },
  { id: 'pref-reel', client: 'Pref Coffee', kind: 'video', shape: 'tall', type: 't_reel', src: 'assets/v/pref-reel.mp4', poster: 'assets/v/pref-reel.jpg' },
  { id: 'pref-new', client: 'Pref Coffee', kind: 'video', shape: 'tall', type: 't_reel', src: 'assets/v/pref-new.mp4', poster: 'assets/v/pref-new.jpg' },
  { id: 'pref-mix', client: 'Pref Coffee', kind: 'video', shape: 'tall', type: 't_reel', src: 'assets/v/pref-mix.mp4', poster: 'assets/v/pref-mix.jpg' },
  { id: 'pref-v4', client: 'Pref Coffee', kind: 'video', shape: 'tall', type: 't_reel', src: 'assets/v/pref-v4.mp4', poster: 'assets/v/pref-v4.jpg' },
  { id: 'pref-tropical', client: 'Pref Coffee', kind: 'video', shape: 'tall', type: 't_reel', src: 'assets/v/pref-tropical.mp4', poster: 'assets/v/pref-tropical.jpg' },
  { id: 'pref-auk', client: 'Pref Coffee', kind: 'video', shape: 'tall', type: 't_reel', src: 'assets/v/pref-auk.mp4', poster: 'assets/v/pref-auk.jpg' },
  { id: 'pref-auk1', client: 'Pref Coffee', kind: 'video', shape: 'tall', type: 't_reel', src: 'assets/v/pref-auk1.mp4', poster: 'assets/v/pref-auk1.jpg' },
  { id: 'pref-auk2', client: 'Pref Coffee', kind: 'video', shape: 'tall', type: 't_reel', src: 'assets/v/pref-auk2.mp4', poster: 'assets/v/pref-auk2.jpg' },
  { id: 'pref-video2', client: 'Pref Coffee', kind: 'video', shape: 'tall', type: 't_reel', src: 'assets/v/pref-video2.mp4', poster: 'assets/v/pref-video2.jpg' },
  { id: 'pref-cake1', client: 'Pref Coffee', kind: 'video', shape: 'tall', type: 't_reel', src: 'assets/v/pref-cake1.mp4', poster: 'assets/v/pref-cake1.jpg' },
  { id: 'pref-morning', client: 'Pref Coffee', kind: 'video', shape: 'tall', type: 't_reel', src: 'assets/v/pref-morning.mp4', poster: 'assets/v/pref-morning.jpg' },
  { id: 'rs-slide1', client: 'RS Store', kind: 'video', shape: 'tall', type: 't_slide', src: 'assets/v/rs-slide1.mp4', poster: 'assets/v/rs-slide1.jpg' },
  { id: 'rs-slide2', client: 'RS Store', kind: 'video', shape: 'tall', type: 't_slide', src: 'assets/v/rs-slide2.mp4', poster: 'assets/v/rs-slide2.jpg' },
  { id: 'rs-slide3', client: 'RS Store', kind: 'video', shape: 'tall', type: 't_slide', src: 'assets/v/rs-slide3.mp4', poster: 'assets/v/rs-slide3.jpg' },
  { id: 'rs-slide4', client: 'RS Store', kind: 'video', shape: 'tall', type: 't_slide', src: 'assets/v/rs-slide4.mp4', poster: 'assets/v/rs-slide4.jpg' },
  { id: 'rs-video2', client: 'RS Store', kind: 'video', shape: 'tall', type: 't_reel', src: 'assets/v/rs-video2.mp4', poster: 'assets/v/rs-video2.jpg' },
  { id: 'hasniani-sausage', client: 'Hesniany', kind: 'video', shape: 'tall', type: 't_reel', src: 'assets/v/hasniani-sausage.mp4', poster: 'assets/v/hasniani-sausage.jpg' },
  { id: 'hesniany-burger', client: 'Hesniany', kind: 'video', shape: 'tall', type: 't_reel', src: 'assets/v/hesniany-burger.mp4', poster: 'assets/v/hesniany-burger.jpg' },
  { id: 'gozde-chicken', client: 'Hesniany', kind: 'video', shape: 'wide', type: 't_ad', src: 'assets/v/gozde-chicken.mp4', poster: 'assets/v/gozde-chicken.jpg' },
  { id: 'kavin-factory', client: 'Kavin Farm', kind: 'video', shape: 'wide', type: 't_factory', src: 'assets/v/kavin-factory.mp4', poster: 'assets/v/kavin-factory.jpg' },
  { id: 'kavin-school1', client: 'Kavin Farm', kind: 'video', shape: 'tall', type: 't_reel', src: 'assets/v/kavin-school1.mp4', poster: 'assets/v/kavin-school1.jpg' },
  { id: 'kavin-school2', client: 'Kavin Farm', kind: 'video', shape: 'tall', type: 't_reel', src: 'assets/v/kavin-school2.mp4', poster: 'assets/v/kavin-school2.jpg' },
  { id: 'duhok-academy', client: 'Duhok Academy', kind: 'video', shape: 'tall', type: 't_reel', src: 'assets/v/duhok-academy.mp4', poster: 'assets/v/duhok-academy.jpg' },
  { id: 'ilo-prospect', client: 'ILO', kind: 'video', shape: 'wide', type: 't_project', src: 'assets/v/ilo-prospect.mp4', poster: 'assets/v/ilo-prospect.jpg' }
];

// Opening slides. Horizontal media only: no vertical clips on the opening screen.
// start: second the clip begins from. bare: true hides the big title when the clip carries its own.
window.HERO = [
  { title: 'Sumer Space',   type: 't_brandfilm', kind: 'video', src: 'assets/v/sumer-film.mp4',         poster: 'assets/v/sumer-film.jpg', start: 0, ai: true, bare: true },
  { title: 'Kalekim',       type: 't_factory', kind: 'video', src: 'assets/v/kalekim-factory.mp4',    poster: 'assets/v/kalekim-factory.jpg', start: 1 },
  { title: 'VFX Breakdown', type: 't_vfx',       kind: 'video', src: 'assets/v/sumer-vfx.mp4',          poster: 'assets/v/sumer-vfx.jpg', start: 27 },
  { title: 'Hesniany',      type: 't_ad',        kind: 'video', src: 'assets/v/gozde-chicken.mp4',      poster: 'assets/v/gozde-chicken.jpg', start: 0 },
  { title: 'ILO',           type: 't_project',   kind: 'video', src: 'assets/v/ilo-prospect.mp4', poster: 'assets/v/ilo-prospect.jpg', start: 36, pos: 'left top' },
  { title: 'Kalekim',       type: 't_event',     kind: 'video', src: 'assets/v/sumer-slide1.mp4',       poster: 'assets/v/sumer-slide1.jpg', start: 0, ai: true, bare: true }
];

// WhatsApp number for the project form. index.html carries the same number in its links.
window.WHATSAPP = '9647508770038';

window.BRANDS = ['First Iraqi Bank', 'Toyota', 'Kalekim Iraq', 'Duhok Store', 'Bayer Shoes', 'Pref Coffee', 'Gloria Parfum', 'RS Store',
  'Hesniany', 'Parwar Hotel', 'Kavin Farm', 'Alho Energy', 'Duhok Sports Club', 'Aysa’s Patisserie'];

window.LOGOS = {  // file in assets/l and its height in the strip, in em, then its width divided by its height
  'Toyota': ['toyota.svg', .5, 6.049], 'Kalekim Iraq': ['kalekim', .42, 5.6], 'Duhok Store': ['duhokstore', .5, 4.315], 'Bayer Shoes': ['bayer', .7, 2.685], 'Pref Coffee': ['pref', .95, 1.515],
  'Gloria Parfum': ['gloria', .42, 6.31], 'RS Store': ['rs', 1, 0.66], 'Kavin Farm': ['kavin', 1.05, 0.785], 'Duhok Sports Club': ['duhoksc', 1.05, 0.75], 'Aysa’s Patisserie': ['aysas', 1.0, 2.615]
};

// Agency totals shown beside "Who we are". Given by Sumer Space; they cover all work, not only what this page shows.
window.STATS = { years: 9, brands: 57, films: 323, designs: 1300 };

window.SERVICES = ['film', 'ads', 'brand', 'social', 'photo', 'post', 'ai', 'events', 'digital'];

window.I18N = {
  en: {
    title: 'SUMER SPACE | Creative agency, Duhok',
    menu: 'Menu', close: 'Close', skip: 'Skip to content',
    n_work: 'Work', n_services: 'Services', n_brands: 'Brands', n_about: 'About', n_contact: 'Contact',
    slogan: ['Origins', 'Vision', 'Impact'], heroSub: 'Creative agency · Duhok, Iraq', scroll: 'Scroll',
    workLead: 'Films, reels, launches and events for brands across Kurdistan and Iraq.',
    f_wide: 'Horizontal', f_tall: 'Vertical', f_post: 'Design', aiTag: 'AI', play: 'Play', open: 'Open',
    t_reel: 'Reel', t_film: 'Product film', t_project: 'Project film', t_event: 'Event management', t_post: 'Post design', t_brandfilm: 'Brand film', t_ad: 'Commercial', t_vfx: 'VFX', t_slide: 'Slide', watch: 'Watch with sound',
    brandsLead: 'Brands we work with',
    servicesLead: 'One team from the first idea to the final frame.',
    s_brand: 'Brand identity', s_social: 'Social media management', s_video: 'Video production', s_photo: 'Photography',
    s_motion: 'Motion graphics', s_ai: 'AI production', s_ads: 'Advertising', s_event: 'Event management',
    s_web: 'Websites', s_podcast: 'YouTube and podcast',
    filmKicker: 'From our brand film', filmQuote: ['AI doesn’t think.', 'You give it the idea.'],
    filmCredit: 'Images generated with AI. Edit, voice-over and sound design by Sumer Space.',
    eventsT: 'Events', eventsLead: 'Stage, screens, light and the run of show.',
    ev1: 'Kalekim Usta Kulübü', ev2: 'Alho Energy launch',
    originsT: 'Origins', originsP: 'Rooted in the land that built the first cities. We carry forward what Mesopotamia began: the gathering place, the shared table, the traded idea.',
    visionT: 'Vision', visionP: 'A space in Duhok made for making. Craft, culture and community under one roof, shaped around the people who will fill it.',
    impactT: 'Impact', impactP: 'Built to outlast us. Every workshop, project and conversation here is meant to leave the city better than we found it.',
    contactT: ['Your next idea', 'starts here.'], contactLead: 'From the first civilization to your next idea.',
    place: 'Duhok, Iraq', map: 'Find us on the map', rights: 'All rights reserved.', certK: 'Certified', certName: 'AI Creation: First Steps certificate', certView: 'View certificate', certVideo: 'Watch creator card', certCard: 'Creator card'
  },
  tr: {
    title: 'SUMER SPACE | Kreatif ajans, Duhok',
    menu: 'Menü', close: 'Kapat', skip: 'İçeriğe geç',
    n_work: 'İşler', n_services: 'Hizmetler', n_brands: 'Markalar', n_about: 'Hakkında', n_contact: 'İletişim',
    slogan: ['Kökler', 'Vizyon', 'Etki'], heroSub: 'Kreatif ajans · Duhok, Irak', scroll: 'Kaydır',
    workLead: 'Kürdistan ve Irak’taki markalar için filmler, reels’ler, lansmanlar ve etkinlikler.',
    f_wide: 'Yatay', f_tall: 'Dikey', f_post: 'Tasarım', aiTag: 'Yapay zekâ', play: 'Oynat', open: 'Aç',
    t_reel: 'Reels', t_film: 'Ürün filmi', t_project: 'Proje filmi', t_event: 'Etkinlik yönetimi', t_post: 'Post tasarımı', t_brandfilm: 'Tanıtım filmi', t_ad: 'Reklam filmi', t_vfx: 'VFX', t_slide: 'Slayt', watch: 'Sesli izle',
    brandsLead: 'Çalıştığımız markalar',
    servicesLead: 'İlk fikirden son kareye kadar tek ekip.',
    s_brand: 'Marka kimliği', s_social: 'Sosyal medya yönetimi', s_video: 'Video prodüksiyon', s_photo: 'Fotoğraf',
    s_motion: 'Motion graphics', s_ai: 'Yapay zekâ prodüksiyonu', s_ads: 'Reklam', s_event: 'Etkinlik yönetimi',
    s_web: 'Web sitesi', s_podcast: 'YouTube ve podcast',
    filmKicker: 'Tanıtım filmimizden', filmQuote: ['Yapay zekâ düşünmez.', 'Fikri sen verirsin.'],
    filmCredit: 'Görüntüler yapay zekâ ile üretildi. Kurgu, seslendirme ve ses tasarımı Sumer Space’e ait.',
    eventsT: 'Etkinlikler', eventsLead: 'Sahne, ekranlar, ışık ve akış.',
    ev1: 'Kalekim Usta Kulübü', ev2: 'Alho Energy lansmanı',
    originsT: 'Kökler', originsP: 'İlk şehirleri kuran topraklarda kök salıyoruz. Mezopotamya’nın başlattığını sürdürüyoruz: buluşma yeri, paylaşılan sofra, alınıp verilen fikir.',
    visionT: 'Vizyon', visionP: 'Duhok’ta üretmek için kurulmuş bir mekân. Zanaat, kültür ve topluluk tek çatı altında; onu dolduracak insanlara göre biçimlendi.',
    impactT: 'Etki', impactP: 'Bizden sonra da kalsın diye kuruldu. Buradaki her atölye, proje ve sohbet, şehri bulduğumuzdan daha iyi bırakmak için.',
    contactT: ['Bir sonraki fikrin', 'burada başlıyor.'], contactLead: 'İlk medeniyetten senin bir sonraki fikrine.',
    place: 'Duhok, Irak', map: 'Haritada bul', rights: 'Tüm hakları saklıdır.', certK: 'Sertifikalı', certName: 'AI Creation: First Steps sertifikası', certView: 'Sertifikayı gör', certVideo: 'Creator kartını izle', certCard: 'Creator kartı'
  },
  ar: {
    title: 'SUMER SPACE | وكالة إبداعية، دهوك',
    menu: 'القائمة', close: 'إغلاق', skip: 'انتقل إلى المحتوى',
    n_work: 'الأعمال', n_services: 'الخدمات', n_brands: 'العلامات', n_about: 'من نحن', n_contact: 'تواصل',
    slogan: ['الجذور', 'الرؤية', 'الأثر'], heroSub: 'وكالة إبداعية · دهوك، العراق', scroll: 'مرّر',
    workLead: 'أفلام ومقاطع ريلز وحملات إطلاق وفعاليات لعلامات في كوردستان والعراق.',
    f_wide: 'أفقي', f_tall: 'عمودي', f_post: 'تصميم', aiTag: 'ذكاء اصطناعي', play: 'تشغيل', open: 'فتح',
    t_reel: 'ريلز', t_film: 'فيلم منتج', t_project: 'فيلم مشروع', t_event: 'إدارة الفعاليات', t_post: 'تصميم منشور', t_brandfilm: 'فيلم تعريفي', t_ad: 'فيلم إعلاني', t_vfx: 'VFX', t_slide: 'سلايد', watch: 'شاهد مع الصوت',
    brandsLead: 'علامات نعمل معها',
    servicesLead: 'فريق واحد من الفكرة الأولى إلى اللقطة الأخيرة.',
    s_brand: 'الهوية البصرية', s_social: 'إدارة وسائل التواصل', s_video: 'إنتاج الفيديو', s_photo: 'التصوير الفوتوغرافي',
    s_motion: 'موشن غرافيك', s_ai: 'الإنتاج بالذكاء الاصطناعي', s_ads: 'الإعلان', s_event: 'إدارة الفعاليات',
    s_web: 'المواقع الإلكترونية', s_podcast: 'يوتيوب وبودكاست',
    filmKicker: 'من فيلمنا التعريفي', filmQuote: ['الذكاء الاصطناعي لا يفكّر.', 'أنت من يعطيه الفكرة.'],
    filmCredit: 'الصور مولّدة بالذكاء الاصطناعي. المونتاج والتعليق الصوتي وتصميم الصوت من Sumer Space.',
    eventsT: 'الفعاليات', eventsLead: 'المسرح والشاشات والإضاءة وسير البرنامج.',
    ev1: 'Kalekim Usta Kulübü', ev2: 'إطلاق Alho Energy',
    originsT: 'الجذور', originsP: 'متجذّرون في الأرض التي شيّدت أولى المدن. نواصل ما بدأته بلاد الرافدين: مكان اللقاء، والمائدة المشتركة، والفكرة المتبادلة.',
    visionT: 'الرؤية', visionP: 'مساحة في دهوك وُجدت للصناعة والإبداع. الحِرفة والثقافة والمجتمع تحت سقف واحد، صُمّمت حول الناس الذين سيملؤونها.',
    impactT: 'الأثر', impactP: 'بُنيت لتبقى بعدنا. كل ورشة ومشروع وحوار هنا غايته أن نترك المدينة أفضل مما وجدناها.',
    contactT: ['فكرتك القادمة', 'تبدأ من هنا.'], contactLead: 'من أول حضارة إلى فكرتك القادمة.',
    place: 'دهوك، العراق', map: 'موقعنا على الخريطة', rights: 'جميع الحقوق محفوظة.', certK: 'شهادة معتمدة', certName: 'شهادة AI Creation: First Steps', certView: 'عرض الشهادة', certVideo: 'شاهد بطاقة المبدع', certCard: 'بطاقة المبدع'
  },
  ku: {
    title: 'SUMER SPACE | ئاژانسا داهێنانێ، دهۆک',
    menu: 'لیست', close: 'گرتن', skip: 'هەڕە بۆ ناڤەڕۆکێ',
    n_work: 'کار', n_services: 'خزمەت', n_brands: 'براند', n_about: 'دەربارەی مە', n_contact: 'پەیوەندی',
    slogan: ['بنیات', 'دیتن', 'کارتێکرن'], heroSub: 'ئاژانسا داهێنانێ · دهۆک، عێراق', scroll: 'بۆ خوارێ',
    workLead: 'فیلم، ڕیلز، دەستپێکرن و چالاکی بۆ براندێن کوردستان و عێراقێ.',
    f_wide: 'ئاسۆیی', f_tall: 'ستوونی', f_post: 'دیزاین', aiTag: 'ژیریا دەستکرد', play: 'لێدان', open: 'ڤەکرن',
    t_reel: 'ڕیلز', t_film: 'فیلمێ بەرهەمی', t_project: 'فیلمێ پرۆژەی', t_event: 'ڕێڤەبرنا چالاکیان', t_post: 'دیزاینا پۆستی', t_brandfilm: 'فیلمێ ناساندنێ', t_ad: 'فیلمێ ڕیکلامێ', t_vfx: 'VFX', t_slide: 'سلاید', watch: 'ب دەنگ ببینە',
    brandsLead: 'ئەو براندێن ئەم دگەل کار دکەین',
    servicesLead: 'ئێک تیم ژ هزرا ئێکێ هەتا دیمەنێ دوماهیێ.',
    s_brand: 'ناسنامەیا براندی', s_social: 'ڕێڤەبرنا سۆشیال میدیایێ', s_video: 'بەرهەمئینانا ڤیدیۆیێ', s_photo: 'وێنەگرتن',
    s_motion: 'مۆشن گرافیک', s_ai: 'بەرهەمئینان ب ژیریا دەستکرد', s_ads: 'ڕیکلام', s_event: 'ڕێڤەبرنا چالاکیان',
    s_web: 'مالپەڕ', s_podcast: 'یوتیوب و پۆدکاست',
    filmKicker: 'ژ فیلمێ مە یێ ناساندنێ', filmQuote: ['ژیریا دەستکرد هزر ناکەت.', 'تو هزرێ ددەیێ.'],
    filmCredit: 'وێنە ب ژیریا دەستکرد هاتینە چێکرن. مۆنتاژ، دەنگ و دیزاینا دەنگی یا Sumer Space ە.',
    eventsT: 'چالاکی', eventsLead: 'ستەیج، شاشە، ڕۆناهی و ڕێڤەچوونا بەرنامەی.',
    ev1: 'Kalekim Usta Kulübü', ev2: 'دەستپێکرنا Alho Energy',
    originsT: 'بنیات', originsP: 'ئەم ژ وێ ئاخێ نە یا ئێکەمین باژێر لێ هاتینە ئاڤاکرن. ئەم وێ چەندێ بەردەوام دکەین یا مێزۆپۆتامیایێ دەستپێکری: جهێ کۆمبوونێ، سفرەیا هەڤپشک، و هزرا دهێتە ئالوگۆڕکرن.',
    visionT: 'دیتن', visionP: 'جهەک ل دهۆکێ بۆ چێکرن و داهێنانێ. پیشە، کەلتوور و جڤاک ل بن ئێک بانی، ل دۆر وان کەسان هاتیە دروستکرن یێن دێ وی تژی کەن.',
    impactT: 'کارتێکرن', impactP: 'هاتیە ئاڤاکرن دا پشتی مە ژی بمینیت. هەر وۆرکشۆپەک، پرۆژەیەک و دانوستاندنەک ل ڤێرێ بۆ هندێ یە کو باژێری باشتر بهێلین ژ وێ چەندا مە دیتی.',
    contactT: ['هزرا تە یا داهاتی', 'ل ڤێرێ دەست پێ دکەت.'], contactLead: 'ژ ئێکەمین شارستانیێ هەتا هزرا تە یا داهاتی.',
    place: 'دهۆک، عێراق', map: 'مە ل سەر نەخشەی ببینە', rights: 'هەمی ماف دپاراستینە.', certK: 'بڕوانامە', certName: 'بڕوانامەیا AI Creation: First Steps', certView: 'بڕوانامێ ببینە', certVideo: 'کارتا داهێنەری ببینە', certCard: 'کارتا داهێنەری'
  }
};

// What the agency does. Each group: title, one line, and what is delivered.
window.SVC = {
  en: {
    film:    ['Film & commercial production', 'From script to final master, with our own crew, cameras and edit suite.', ['TV commercials (TVC)', 'Brand films', 'Corporate films', 'Factory & industrial films', 'Product films', 'Documentaries', 'Music videos', 'Interviews & testimonials', 'Drone & aerial', 'Promo & teaser videos', 'Launch films', 'Real estate & project films', 'Training & internal videos', 'Behind the scenes', 'Casting, locations & production planning']],
    ads:     ['Advertising & campaigns', 'One idea carried across TV, outdoor, social and the shop floor.', ['Campaign strategy', 'Creative concept & art direction', 'Copywriting & scripts', 'Storyboards', 'Outdoor & billboard', 'Radio spots', 'Media planning & buying', 'Paid social & search ads', 'Social media ad videos']],
    brand:   ['Brand identity & design', 'Brands built to be recognised at a glance and kept consistent everywhere.', ['Brand strategy & positioning', 'Naming', 'Logo & visual identity', 'Brand guidelines', 'Packaging', 'Print & editorial', 'Signage & shop branding']],
    social:  ['Social media', 'Planned, produced and managed month after month.', ['Social strategy', 'Content calendar', 'Reels & short-form video', 'Post & story design', 'Community management', 'Influencer collaborations', 'Monthly reporting']],
    photo:   ['Photography', 'Images made for catalogues, menus, billboards and feeds.', ['Product', 'Food & beverage', 'Fashion & lifestyle', 'Corporate portraits', 'Architecture & interiors', 'Event coverage']],
    post:    ['Post-production & animation', 'Where the footage becomes the film.', ['Editing', 'Colour grading', 'Sound design & mix', 'Voice-over', 'Motion graphics', '2D & 3D animation', 'VFX & CGI', 'Subtitles & language versions', 'Animated explainer videos']],
    ai:      ['AI production', 'Ideas visualised faster, with a director behind every frame.', ['AI films', 'AI product visuals', 'Concept art & storyboards', 'Virtual sets', 'AI voice & dubbing']],
    events:  ['Events & experiential', 'Launches and gatherings, from the first sketch of the stage to the last guest.', ['Launch events', 'Conferences & dealer meetings', 'Stage, LED & lighting design', 'Show direction', 'Live coverage', 'Exhibition stands', 'Event highlight films']],
    digital: ['Digital, YouTube & podcast', 'The places your audience finds you between campaigns.', ['Websites & landing pages', 'E-commerce', 'SEO', 'YouTube channel production', 'Podcast production', 'Live streaming', 'Website maintenance & updates']]
  },
  tr: {
    film:    ['Film ve reklam prodüksiyonu', 'Senaryodan son kopyaya; kendi ekibimiz, kameralarımız ve kurgu odamızla.', ['TV reklam filmleri (TVC)', 'Marka filmleri', 'Kurumsal tanıtım filmleri', 'Fabrika ve tesis tanıtım filmleri', 'Ürün filmleri', 'Belgeseller', 'Müzik klipleri', 'Röportaj ve müşteri hikâyeleri', 'Drone ve hava çekimi', 'Promo ve teaser videoları', 'Lansman filmleri', 'Emlak ve proje tanıtım filmleri', 'Eğitim ve iç iletişim videoları', 'Kamera arkası', 'Oyuncu seçimi, mekân bulma ve prodüksiyon planlama']],
    ads:     ['Reklam ve kampanya', 'Tek bir fikir; televizyonda, açık havada, sosyal medyada ve mağazada.', ['Kampanya stratejisi', 'Kreatif konsept ve sanat yönetimi', 'Reklam yazarlığı ve senaryo', 'Storyboard', 'Açık hava ve billboard', 'Radyo spotları', 'Medya planlama ve satın alma', 'Sosyal medya ve arama reklamları', 'Sosyal medya reklam videoları']],
    brand:   ['Marka kimliği ve tasarım', 'İlk bakışta tanınan ve her yerde tutarlı kalan markalar.', ['Marka stratejisi ve konumlandırma', 'İsim bulma', 'Logo ve görsel kimlik', 'Marka kılavuzu', 'Ambalaj', 'Basılı işler', 'Tabela ve mağaza giydirme']],
    social:  ['Sosyal medya', 'Her ay planlanır, üretilir ve yönetilir.', ['Sosyal medya stratejisi', 'İçerik takvimi', 'Reels ve kısa video', 'Post ve story tasarımı', 'Topluluk yönetimi', 'Influencer iş birlikleri', 'Aylık raporlama']],
    photo:   ['Fotoğraf', 'Kataloglar, menüler, billboardlar ve sosyal medya için çekimler.', ['Ürün', 'Yiyecek ve içecek', 'Moda ve yaşam tarzı', 'Kurumsal portre', 'Mimari ve iç mekân', 'Etkinlik']],
    post:    ['Post prodüksiyon ve animasyon', 'Görüntünün filme dönüştüğü yer.', ['Kurgu', 'Renk düzenleme', 'Ses tasarımı ve miks', 'Seslendirme', 'Motion graphics', '2D ve 3D animasyon', 'VFX ve CGI', 'Altyazı ve dil versiyonları', 'Animasyonlu anlatım (explainer) videoları']],
    ai:      ['Yapay zekâ prodüksiyonu', 'Fikirler daha hızlı görselleşir; her karenin arkasında bir yönetmen vardır.', ['Yapay zekâ filmleri', 'Yapay zekâ ürün görselleri', 'Konsept tasarım ve storyboard', 'Sanal setler', 'Yapay zekâ ses ve dublaj']],
    events:  ['Etkinlik ve deneyim', 'Lansmanlar ve buluşmalar; sahnenin ilk çiziminden son konuğa kadar.', ['Lansman etkinlikleri', 'Konferans ve bayi toplantıları', 'Sahne, LED ve ışık tasarımı', 'Akış yönetimi', 'Canlı çekim', 'Fuar standları', 'Etkinlik özet filmi']],
    digital: ['Dijital, YouTube ve podcast', 'Kampanyalar arasında kitlenizin sizi bulduğu yerler.', ['Web sitesi ve açılış sayfaları', 'E-ticaret', 'SEO', 'YouTube kanal prodüksiyonu', 'Podcast prodüksiyonu', 'Canlı yayın', 'Web sitesi bakımı ve güncellemesi']]
  },
  ar: {
    film:    ['إنتاج الأفلام والإعلانات', 'من النص إلى النسخة النهائية، بفريقنا وكاميراتنا وغرفة المونتاج الخاصة بنا.', ['إعلانات تلفزيونية (TVC)', 'أفلام العلامات التجارية', 'أفلام تعريفية للشركات', 'أفلام المصانع والمنشآت', 'أفلام المنتجات', 'أفلام وثائقية', 'فيديو كليب', 'مقابلات وشهادات العملاء', 'تصوير جوي بالدرون', 'فيديوهات ترويجية وتشويقية', 'أفلام الإطلاق', 'أفلام العقارات والمشاريع', 'فيديوهات التدريب والتواصل الداخلي', 'كواليس التصوير', 'اختيار الممثلين والمواقع وتخطيط الإنتاج']],
    ads:     ['الإعلان والحملات', 'فكرة واحدة تصل عبر التلفزيون والإعلانات الخارجية ووسائل التواصل ونقاط البيع.', ['استراتيجية الحملات', 'الفكرة الإبداعية والإدارة الفنية', 'كتابة الإعلانات والسيناريو', 'ستوري بورد', 'الإعلانات الخارجية واللوحات', 'إعلانات إذاعية', 'تخطيط وشراء الوسائل الإعلانية', 'إعلانات وسائل التواصل ومحركات البحث', 'فيديوهات إعلانية لوسائل التواصل']],
    brand:   ['الهوية البصرية والتصميم', 'علامات تُعرف من النظرة الأولى وتبقى متّسقة في كل مكان.', ['استراتيجية العلامة وتموضعها', 'ابتكار الأسماء', 'الشعار والهوية البصرية', 'دليل الهوية', 'تصميم العبوات', 'المطبوعات', 'اللافتات وتجهيز المتاجر']],
    social:  ['وسائل التواصل الاجتماعي', 'تخطيط وإنتاج وإدارة شهراً بعد شهر.', ['استراتيجية التواصل الاجتماعي', 'تقويم المحتوى', 'ريلز وفيديوهات قصيرة', 'تصميم المنشورات والستوري', 'إدارة المجتمع', 'التعاون مع المؤثرين', 'تقارير شهرية']],
    photo:   ['التصوير الفوتوغرافي', 'صور للكتالوجات وقوائم الطعام واللوحات الإعلانية والمنصات.', ['المنتجات', 'الأطعمة والمشروبات', 'الأزياء وأسلوب الحياة', 'بورتريه للشركات', 'العمارة والديكور الداخلي', 'تغطية الفعاليات']],
    post:    ['المونتاج والأنيميشن', 'حيث تتحوّل اللقطات إلى فيلم.', ['المونتاج', 'تصحيح الألوان', 'تصميم الصوت والمكساج', 'التعليق الصوتي', 'موشن غرافيك', 'أنيميشن ثنائي وثلاثي الأبعاد', 'مؤثرات بصرية و CGI', 'الترجمة والنسخ بلغات متعددة', 'فيديوهات شرح بالأنيميشن']],
    ai:      ['الإنتاج بالذكاء الاصطناعي', 'أفكار تتحوّل إلى صورة بسرعة أكبر، وخلف كل لقطة مخرج.', ['أفلام بالذكاء الاصطناعي', 'صور منتجات بالذكاء الاصطناعي', 'تصاميم أولية وستوري بورد', 'ديكورات افتراضية', 'صوت ودبلجة بالذكاء الاصطناعي']],
    events:  ['الفعاليات والتجارب', 'حفلات إطلاق ولقاءات، من أول رسم للمسرح حتى آخر ضيف.', ['فعاليات الإطلاق', 'المؤتمرات ولقاءات الوكلاء', 'تصميم المسرح وشاشات LED والإضاءة', 'إدارة سير البرنامج', 'التغطية المباشرة', 'أجنحة المعارض', 'أفلام ملخّص الفعاليات']],
    digital: ['الرقمي ويوتيوب والبودكاست', 'الأماكن التي يجدك فيها جمهورك بين حملة وأخرى.', ['المواقع وصفحات الهبوط', 'المتاجر الإلكترونية', 'تحسين محركات البحث', 'إنتاج قنوات يوتيوب', 'إنتاج البودكاست', 'البث المباشر', 'صيانة المواقع وتحديثها']]
  },
  ku: {
    film:    ['بەرهەمئینانا فیلم و ڕیکلامان', 'ژ سیناریۆیێ هەتا کۆپیا دوماهیێ، ب تیم و کامێرا و ژوورا مۆنتاژا مە.', ['ڕیکلامێن تەلەڤزیۆنی (TVC)', 'فیلمێن براندان', 'فیلمێن ناساندنا کۆمپانیان', 'فیلمێن ناساندنا کارگەهان', 'فیلمێن بەرهەمان', 'فیلمێن دۆکیۆمێنتاری', 'ڤیدیۆ کلیپ', 'هەڤپەیڤین و بۆچوونێن کڕیاران', 'وێنەگرتنا ئەسمانی ب درۆنێ', 'ڤیدیۆیێن پرۆمۆ و تیزەر', 'فیلمێن دەستپێکرنێ', 'فیلمێن ناساندنا خانوبەرە و پرۆژەیان', 'ڤیدیۆیێن ڕاهێنانێ و پەیوەندیا ناڤخۆیی', 'پشت پەردە', 'هەلبژارتنا ئەکتەران، دیتنا جهان و پلاندانانا بەرهەمئینانێ']],
    ads:     ['ڕیکلام و کەمپەین', 'ئێک هزر ل تەلەڤزیۆنێ، ل سەر جادەیان، ل سۆشیال میدیایێ و ل دوکانێ.', ['ستراتیژیا کەمپەینێ', 'هزرا داهێنەرانە و ڕێڤەبرنا هونەری', 'نڤیسینا ڕیکلام و سیناریۆیان', 'ستۆری بۆرد', 'ڕیکلامێن دەرڤە و بیلبۆرد', 'ڕیکلامێن ڕادیۆیێ', 'پلاندانان و کڕینا میدیایێ', 'ڕیکلامێن سۆشیال میدیا و گەڕیانێ', 'ڤیدیۆیێن ڕیکلامێ بۆ سۆشیال میدیایێ']],
    brand:   ['ناسنامەیا براندی و دیزاین', 'براندێن ب ئێک دیتنێ دهێنە نیاسین و ل هەمی جهان وەک ئێک دمینن.', ['ستراتیژیا براندی', 'ناڤدانان', 'لۆگۆ و ناسنامەیا دیتنی', 'ڕێبەرێ براندی', 'دیزاینا پاکێتان', 'کارێن چاپێ', 'تابلۆ و دیزاینا دوکانان']],
    social:  ['سۆشیال میدیا', 'هەر هەیڤ پلان دهێتە دانان، دهێتە بەرهەمئینان و ڕێڤەبرن.', ['ستراتیژیا سۆشیال میدیایێ', 'خشتەیێ ناڤەڕۆکێ', 'ڕیلز و ڤیدیۆیێن کورت', 'دیزاینا پۆست و ستۆریان', 'ڕێڤەبرنا جڤاکێ', 'هەڤکاری دگەل ئینفلوێنسەران', 'ڕاپۆرتێن هەیڤانە']],
    photo:   ['وێنەگرتن', 'وێنە بۆ کەتەلۆگ، مینیۆ، بیلبۆرد و سۆشیال میدیایێ.', ['بەرهەم', 'خوارن و ڤەخوارن', 'مۆدە و شێوازێ ژیانێ', 'پۆرترەیتێن کۆمپانیان', 'تەلارسازی و دیزاینا ناڤخۆیی', 'چالاکی']],
    post:    ['مۆنتاژ و ئەنیمەیشن', 'ئەو جهێ دیمەن لێ دبنە فیلم.', ['مۆنتاژ', 'ڕاستکرنا ڕەنگان', 'دیزاینا دەنگی و میکس', 'دەنگدانان', 'مۆشن گرافیک', 'ئەنیمەیشنا 2D و 3D', 'VFX و CGI', 'ژێرنڤیس و وەشانێن ب زمانێن جودا', 'ڤیدیۆیێن ڕوونکرنێ ب ئەنیمەیشنێ']],
    ai:      ['بەرهەمئینان ب ژیریا دەستکرد', 'هزر زویتر دبنە وێنە، و ل پشت هەر دیمەنەکێ دەرهێنەرەک هەیە.', ['فیلم ب ژیریا دەستکرد', 'وێنەیێن بەرهەمان ب ژیریا دەستکرد', 'دیزاینا کۆنسێپتێ و ستۆری بۆرد', 'سێتێن ڤیرچوەل', 'دەنگ و دۆبلاژ ب ژیریا دەستکرد']],
    events:  ['چالاکی و ئەزموون', 'دەستپێکرن و کۆمبوون، ژ ئێکەمین نەخشەیێ ستەیجی هەتا مێهڤانێ دوماهیێ.', ['چالاکیێن دەستپێکرنێ', 'کۆنفرانس و کۆمبوونێن بریکاران', 'دیزاینا ستەیج، LED و ڕۆناهیێ', 'ڕێڤەبرنا بەرنامەی', 'ڤەگوهاستنا ڕاستەوخۆ', 'ستاندێن پێشانگەهان', 'فیلمێ کورتیا چالاکیێ']],
    digital: ['دیجیتال، یوتیوب و پۆدکاست', 'ئەو جهێن بینەرێن تە تە لێ دبینن د ناڤبەرا کەمپەینان دا.', ['مالپەڕ و لاپەڕێن لاندینگێ', 'بازرگانیا ئەلیکترۆنی', 'SEO', 'بەرهەمئینانا کەنالێن یوتیوبێ', 'بەرهەمئینانا پۆدکاستێ', 'وەشانا ڕاستەوخۆ', 'چاڤدێری و نویکرنا مالپەڕان']]
  }
};

(function (x) { for (var l in x) for (var k in x[l]) window.I18N[l][k] = x[l][k]; })({
  en: {
    t_making: 'Making of',
    wa: 'Message us on WhatsApp', musicOff: 'Turn music off', musicOn: 'Turn music on', formT: 'Tell us about your project', fName: 'Your name', fNeed: 'What do you need?', fMsg: 'Your message', fSend: 'Send on WhatsApp', fMail: 'Send by email', fVia: 'Send your message with:', fApp: 'Mail app', fCopy: 'Copy message', fCopied: 'Copied', fHello: 'Hello Sumer Space, I would like to start a project.',
    heroSub: 'Advertising & creative production · Duhok, Iraq', t_factory: 'Factory film', n_approach: 'Approach', n_events: 'Events',
    introK: 'Who we are', intro: 'We are an advertising and creative production agency. We plan, shoot, design and deliver campaigns for brands in Iraq and beyond.',
    st_years: 'Years of experience', st_brands: 'Brands', st_films: 'Films and reels', st_designs: 'Designs', st_caps: 'Capabilities', st_langs: 'Working languages',
    servicesLead: 'A full-service advertising and production house. One team from the first idea to the final frame.',
    approachT: 'How we work',
    ap1: ['Discover', 'We learn the brand, the market and the audience before we write a line.'],
    ap2: ['Concept', 'One clear idea, then a script and a storyboard you approve.'],
    ap3: ['Produce', 'Shoot, design and animation with our own crew and equipment.'],
    ap4: ['Deliver', 'Every format, for every platform, on the agreed date.'],
    cta: 'Start a project', workLead: 'Commercials, brand films, factory films, reels and events for brands across Kurdistan and Iraq.'
  },
  tr: {
    t_making: 'Kamera arkası',
    wa: 'WhatsApp’tan yaz', musicOff: 'Müziği kapat', musicOn: 'Müziği aç', formT: 'Projeni anlat', fName: 'Adın', fNeed: 'Neye ihtiyacın var?', fMsg: 'Mesajın', fSend: 'WhatsApp’tan gönder', fMail: 'E-postayla gönder', fVia: 'Mesajını şununla gönder:', fApp: 'Mail uygulaması', fCopy: 'Mesajı kopyala', fCopied: 'Kopyalandı', fHello: 'Merhaba Sumer Space, bir proje başlatmak istiyorum.',
    heroSub: 'Reklam ve kreatif prodüksiyon · Duhok, Irak', t_factory: 'Fabrika tanıtım filmi', n_approach: 'Yaklaşım', n_events: 'Etkinlikler',
    introK: 'Biz kimiz', intro: 'Bir reklam ve kreatif prodüksiyon ajansıyız. Irak’taki ve dünyadaki markalar için kampanyaları planlar, çeker, tasarlar ve teslim ederiz.',
    st_years: 'Yıl deneyim', st_brands: 'Marka', st_films: 'Film ve reels', st_designs: 'Tasarım', st_caps: 'Hizmet alanı', st_langs: 'Çalışma dili',
    servicesLead: 'Tam hizmet veren bir reklam ve prodüksiyon evi. İlk fikirden son kareye kadar tek ekip.',
    approachT: 'Nasıl çalışıyoruz',
    ap1: ['Keşif', 'Tek satır yazmadan önce markayı, pazarı ve hedef kitleyi öğreniriz.'],
    ap2: ['Konsept', 'Tek ve net bir fikir, ardından sizin onayladığınız senaryo ve storyboard.'],
    ap3: ['Prodüksiyon', 'Çekim, tasarım ve animasyon; kendi ekibimiz ve ekipmanımızla.'],
    ap4: ['Teslim', 'Her format, her platform için, anlaştığımız tarihte.'],
    cta: 'Proje başlat', workLead: 'Kürdistan ve Irak’taki markalar için reklam filmleri, marka filmleri, fabrika tanıtımları, reels’ler ve etkinlikler.'
  },
  ar: {
    t_making: 'كواليس العمل',
    wa: 'راسلنا على واتساب', musicOff: 'إيقاف الموسيقى', musicOn: 'تشغيل الموسيقى', formT: 'أخبرنا عن مشروعك', fName: 'الاسم', fNeed: 'ماذا تحتاج؟', fMsg: 'رسالتك', fSend: 'أرسل عبر واتساب', fMail: 'أرسل بالبريد الإلكتروني', fVia: 'أرسل رسالتك عبر:', fApp: 'تطبيق البريد', fCopy: 'انسخ الرسالة', fCopied: 'تم النسخ', fHello: 'مرحباً Sumer Space، أود أن أبدأ مشروعاً.',
    heroSub: 'إعلان وإنتاج إبداعي · دهوك، العراق', t_factory: 'فيلم تعريفي للمصنع', n_approach: 'أسلوبنا', n_events: 'الفعاليات',
    introK: 'من نحن', intro: 'نحن وكالة إعلان وإنتاج إبداعي. نخطّط ونصوّر ونصمّم وننفّذ الحملات لعلامات تجارية في العراق وخارجه.',
    st_years: 'سنوات خبرة', st_brands: 'علامة تجارية', st_films: 'أفلام وريلز', st_designs: 'تصميم', st_caps: 'مجالات الخدمة', st_langs: 'لغات العمل',
    servicesLead: 'وكالة إعلان وإنتاج متكاملة. فريق واحد من الفكرة الأولى إلى اللقطة الأخيرة.',
    approachT: 'كيف نعمل',
    ap1: ['الاكتشاف', 'نتعرّف على العلامة والسوق والجمهور قبل أن نكتب سطراً واحداً.'],
    ap2: ['الفكرة', 'فكرة واحدة واضحة، ثم سيناريو وستوري بورد بموافقتكم.'],
    ap3: ['الإنتاج', 'تصوير وتصميم وأنيميشن بفريقنا ومعدّاتنا.'],
    ap4: ['التسليم', 'كل الصيغ، لكل المنصات، في الموعد المتفق عليه.'],
    cta: 'ابدأ مشروعك', workLead: 'إعلانات وأفلام علامات تجارية وأفلام مصانع وريلز وفعاليات لعلامات في كوردستان والعراق.'
  },
  ku: {
    t_making: 'پشت کامێرایێ',
    wa: 'ل واتسئاپێ بنڤیسە', musicOff: 'مۆزیکێ بگرە', musicOn: 'مۆزیکێ ڤەکە', formT: 'بەحسێ پرۆژێ خۆ بۆ مە بکە', fName: 'ناڤێ تە', fNeed: 'تە پێدڤی ب چیە؟', fMsg: 'پەیاما تە', fSend: 'ب واتسئاپێ فرێکە', fMail: 'ب ئیمەیلێ فرێکە', fVia: 'پەیاما خۆ ب ڤێ فرێکە:', fApp: 'ئەپێ ئیمەیلێ', fCopy: 'پەیامێ کۆپی بکە', fCopied: 'هاتە کۆپیکرن', fHello: 'سلاڤ Sumer Space، ئەز دخوازم پرۆژەیەکی دەست پێ بکەم.',
    heroSub: 'ڕیکلام و بەرهەمئینانا داهێنەرانە · دهۆک، عێراق', t_factory: 'فیلمێ ناساندنا کارگەهێ', n_approach: 'شێوازێ کاری', n_events: 'چالاکی',
    introK: 'ئەم کینە', intro: 'ئەم ئاژانسەکا ڕیکلام و بەرهەمئینانا داهێنەرانە نە. ئەم کەمپەینان بۆ براندێن عێراقێ و دەرڤەی وێ پلان دکەین، وێنە دگرین، دیزاین دکەین و دگەهینین.',
    st_years: 'سالێن ئەزموونێ', st_brands: 'براند', st_films: 'فیلم و ڕیلز', st_designs: 'دیزاین', st_caps: 'بوارێن خزمەتێ', st_langs: 'زمانێن کاری',
    servicesLead: 'ئاژانسەکا تەمام یا ڕیکلام و بەرهەمئینانێ. ئێک تیم ژ هزرا ئێکێ هەتا دیمەنێ دوماهیێ.',
    approachT: 'ئەم چەوا کار دکەین',
    ap1: ['نیاسین', 'بەری ئێک دێڕ بنڤیسین، ئەم براند، بازاڕ و بینەران دنیاسین.'],
    ap2: ['هزر', 'ئێک هزرا ڕوون، پاشی سیناریۆ و ستۆری بۆرد ب ڕازیبوونا هەوە.'],
    ap3: ['بەرهەمئینان', 'وێنەگرتن، دیزاین و ئەنیمەیشن ب تیم و ئامیرێن مە.'],
    ap4: ['گەهاندن', 'هەمی فۆرمات، بۆ هەمی پلاتفۆرمان، ل دەمێ ڕێککەفتی.'],
    cta: 'پرۆژەیەکێ دەست پێ بکە', workLead: 'ڕیکلام، فیلمێن براندان، فیلمێن کارگەهان، ڕیلز و چالاکی بۆ براندێن کوردستان و عێراقێ.'
  }
});
