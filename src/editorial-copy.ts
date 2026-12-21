import type { Lang, Page } from './types';

type Fact = { anchor: string; title: string; body: string; page: Page };
type EditorialCopy = {
  breadcrumb: string;
  brand: string;
  headline: string;
  intro: string;
  factsLabel: string;
  learn: string;
  facts: Fact[];
  communityLabel: string;
  communityTitle: string;
  communityText: string;
  career: string;
  careerSubject: string;
  partnerTitle: string;
  partnerText: string;
  partnerAction: string;
  customerTitle: string;
  customerText: string;
  customerAction: string;
  region: string;
  language: string;
  location: string;
  phone: string;
  sitemap: string;
  home: string;
};

export const editorialCopy: Record<Lang, EditorialCopy> = {
  EN: {
    breadcrumb: 'About us',
    brand: 'Cafés Richard · Maison Richard',
    headline: 'French coffee culture, shared in Armenia',
    intro: 'A family coffee house with roots in France, Cafés Richard brings its roasting expertise and hospitality culture to professionals and coffee lovers in Armenia.',
    factsLabel: 'The Maison in a few milestones',
    learn: 'Learn more',
    facts: [
      { anchor: '1892', title: 'A family house begins', body: 'Maison Richard was founded in France as a wine business, beginning a family story that would later include coffee.', page: 'story' },
      { anchor: '1955', title: 'Coffee roasting begins', body: 'André Richard launched coffee roasting in Asnières. The Maison went on to develop its coffee expertise in Paris.', page: 'story' },
      { anchor: '2002', title: 'Sharing the craft', body: 'The Coffee Academy was created to share preparation and tasting knowledge with hospitality professionals.', page: 'coffee-academy' },
      { anchor: '2005', title: 'An international network', body: 'The export department began developing relationships with distributors abroad. Armenia is among the markets in the network.', page: 'international' },
    ],
    communityLabel: 'Cafés Richard in Armenia',
    communityTitle: 'Coffee brings people together',
    communityText: 'In Yerevan, we share the pleasure of coffee with our community and the professionals who serve it. Interested in working with us? Get in touch with the local team.',
    career: 'Career enquiries',
    careerSubject: 'Career enquiry',
    partnerTitle: 'For hospitality partners',
    partnerText: 'Discuss coffee, equipment and solutions for your business.',
    partnerAction: 'Partner enquiries',
    customerTitle: 'For individual customers',
    customerText: 'Explore coffee, tea and the Cafés Richard selection.',
    customerAction: 'Browse the catalogue',
    region: 'Region',
    language: 'Language',
    location: 'Café location',
    phone: 'Café telephone',
    sitemap: 'Explore',
    home: 'Home',
  },
  HY: {
    breadcrumb: 'Մեր մասին',
    brand: 'Cafés Richard · Maison Richard',
    headline: 'Ֆրանսիական սուրճի մշակույթը Հայաստանում',
    intro: 'Cafés Richard-ը ֆրանսիական ընտանեկան ընկերություն է, որը մասնագիտացած է սուրճի բովման մեջ։ Հայաստանում մենք կիսում ենք սուրճի պատրաստման և հյուրընկալության մեր փորձը մասնագետների ու սուրճասերների հետ։',
    factsLabel: 'Ընկերության պատմության կարևոր տարեթվերը',
    learn: 'Իմանալ ավելին',
    facts: [
      { anchor: '1892', title: 'Ընտանեկան գործի սկիզբը', body: 'Ընտանիքը Ֆրանսիայում սկսեց զբաղվել գինու առևտրով։ Հետագայում այդ գործից ծնվեց սուրճի տունը։', page: 'story' },
      { anchor: '1955', title: 'Սուրճի բովման սկիզբը', body: 'Անդրե Ռիշարը Ասնիերում սկսեց սուրճի բովումը։ Maison-ը հետագայում զարգացրեց իր փորձը Փարիզում։', page: 'story' },
      { anchor: '2002', title: 'Գիտելիքի փոխանցում', body: 'Սուրճի ակադեմիան ստեղծվեց մասնագետներին պատրաստման և համտեսման գիտելիքները փոխանցելու համար։', page: 'coffee-academy' },
      { anchor: '2005', title: 'Միջազգային ցանց', body: 'Արտահանման բաժինը սկսեց զարգացնել կապերը արտասահմանյան դիստրիբյուտորների հետ։ Հայաստանը ցանցի շուկաներից է։', page: 'international' },
    ],
    communityLabel: 'Cafés Richard-ը Հայաստանում',
    communityTitle: 'Սուրճը միավորում է մարդկանց',
    communityText: 'Երևանում մենք սուրճի հաճույքը կիսում ենք մեր համայնքի և այն մատուցող մասնագետների հետ։ Համագործակցության համար կապվեք տեղական թիմի հետ։',
    career: 'Կարիերայի հարցեր',
    careerSubject: 'Կարիերայի հարցում',
    partnerTitle: 'Գործընկերներ հյուրընկալության ոլորտումին',
    partnerText: 'Քննարկեք սուրճի, սարքավորումների և ձեր բիզնեսի լուծումները։',
    partnerAction: 'Գործընկերության հարցեր',
    customerTitle: 'Անհատ հաճախորդներին',
    customerText: 'Բացահայտեք Cafés Richard-ի սուրճի և թեյի տեսականին։',
    customerAction: 'Դիտել կատալոգը',
    region: 'Տարածաշրջան',
    language: 'Լեզու',
    location: 'Սրճարանի հասցե',
    phone: 'Սրճարանի հեռախոս',
    sitemap: 'Բացահայտել',
    home: 'Գլխավոր',
  },
  RU: {
    breadcrumb: 'О нас',
    brand: 'Cafés Richard · Maison Richard',
    headline: 'Французская кофейная культура в Армении',
    intro: 'Cafés Richard — семейный кофейный дом с французскими корнями. В Армении мы делимся опытом обжарки и культурой гостеприимства с профессионалами и любителями кофе.',
    factsLabel: 'Вехи истории Maison',
    learn: 'Подробнее',
    facts: [
      { anchor: '1892', title: 'Начало семейной истории', body: 'Maison Richard был основан во Франции как винное предприятие. Позже семейная история продолжилась в кофейном деле.', page: 'story' },
      { anchor: '1955', title: 'Первая обжарка кофе', body: 'Андре Ришар начал обжаривать кофе в Аньере. Затем Maison развивал кофейное мастерство в Париже.', page: 'story' },
      { anchor: '2002', title: 'Передача мастерства', body: 'Академию кофе создали, чтобы делиться знаниями о приготовлении и дегустации с профессионалами.', page: 'coffee-academy' },
      { anchor: '2005', title: 'Международная сеть', body: 'Экспортный отдел начал развивать отношения с зарубежными дистрибьюторами. Армения входит в эту сеть рынков.', page: 'international' },
    ],
    communityLabel: 'Cafés Richard в Армении',
    communityTitle: 'Кофе объединяет людей',
    communityText: 'В Ереване мы делимся удовольствием от кофе с нашим сообществом и профессионалами, которые его подают. Хотите работать с нами? Свяжитесь с местной командой.',
    career: 'Вопросы о карьере',
    careerSubject: 'Вопрос о карьере',
    partnerTitle: 'Для партнёров HoReCa',
    partnerText: 'Обсудите кофе, оборудование и решения для вашего бизнеса.',
    partnerAction: 'Запрос о сотрудничестве',
    customerTitle: 'Для частных клиентов',
    customerText: 'Познакомьтесь с ассортиментом кофе и чая Cafés Richard.',
    customerAction: 'Открыть каталог',
    region: 'Регион',
    language: 'Язык',
    location: 'Адрес кофейни',
    phone: 'Телефон кофейни',
    sitemap: 'Разделы',
    home: 'Главная',
  },
};
