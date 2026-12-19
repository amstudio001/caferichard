import { ArrowRight, MapPin, Phone } from 'lucide-react';
import { contactDetails } from '../contact-details';
import ArmeniaGallery from '../components/ArmeniaGallery';
import type { Lang, Page } from '../types';
import './armenia.css';

const copy = {
  EN: {
    label: 'Cafés Richard · Yerevan', title: 'Cafés Richard in Armenia',
    intro: 'On Abovyan Street in Yerevan, French coffee culture meets Armenian hospitality. Cafés Richard is a place to take a break from the city, enjoy a cup of coffee and discover the traditions of a French coffee house.',
    introMore: 'We invite you to discover the aromas and flavours of Cafés Richard. Choose a coffee or tea, spend time with friends or simply enjoy a quiet moment at the café.',
    storyLabel: 'The café story', storyTitle: 'French roots, a Yerevan address',
    storyText: 'The story of Maison Richard began in France in 1892. The family business first traded wine, before beginning a new chapter in coffee roasting in 1955.',
    storyMore: 'Across generations, Cafés Richard has developed its expertise in roasting, blending and serving coffee. Today, that French heritage can also be discovered in Yerevan, where coffee brings two cultures together.',
    atmosphere: 'The atmosphere of Cafés Richard',
    atmosphereText: 'Attention to detail gives each visit its character. From the aroma of freshly prepared coffee to the way it is served, every moment helps create the atmosphere of a French café.',
    atmosphereMore: 'Our Yerevan café welcomes those who appreciate unhurried meetings, good conversation and the pleasure of quality coffee. Come and discover the coffee culture of Cafés Richard on Abovyan Street.',
    storyLink: 'Explore the Maison’s history',
    gallery: 'Inside the café', captions: ['Coffee at the café', 'Serving at the table', 'Crema d’Oro coffee'],
    visit: 'Visit us', address: '13 Abovyan Street, Yerevan, Armenia',
    map: 'Open in Google Maps', contact: 'Contact us',
    explore: 'Explore Cafés Richard', products: 'Coffee, tea and chocolate', solutions: 'Professional solutions',
    credit: 'Photos from Cafés Richard Yerevan on Instagram', social: 'Follow the café',
  },
  HY: {
    label: 'Cafés Richard · Երևան', title: 'Cafés Richard-ը Հայաստանում',
    intro: 'Երևանի Աբովյան փողոցում ֆրանսիական սուրճի մշակույթը հանդիպում է հայկական հյուրընկալությանը։ Cafés Richard-ը մի վայր է, որտեղ կարող եք մի փոքր կտրվել քաղաքի եռուզեռից, վայելել սուրճի բաժակը և ծանոթանալ ֆրանսիական սուրճի տան ավանդույթներին։',
    introMore: 'Հրավիրում ենք բացահայտել Cafés Richard-ի բույրերն ու համերը։ Ընտրեք սուրճ կամ թեյ, ժամանակ անցկացրեք ընկերների հետ կամ պարզապես վայելեք խաղաղ պահը սրճարանում։',
    storyLabel: 'Սրճարանի պատմությունը', storyTitle: 'Ֆրանսիական արմատներ, երևանյան հասցե',
    storyText: 'Maison Richard-ի պատմությունը սկսվել է Ֆրանսիայում 1892 թվականին։ Ընտանեկան ձեռնարկությունն սկզբում զբաղվում էր գինու առևտրով, իսկ 1955-ին սկսեց սուրճի բովման նոր փուլը։',
    storyMore: 'Սերունդների ընթացքում Cafés Richard-ը զարգացրել է սուրճի բովման, խառնուրդների ստեղծման և մատուցման իր փորձը։ Այսօր այդ ֆրանսիական ժառանգությանը կարելի է ծանոթանալ նաև Երևանում, որտեղ սուրճը միավորում է երկու մշակույթները։',
    atmosphere: 'Cafés Richard-ի մթնոլորտը',
    atmosphereText: 'Մանրուքների նկատմամբ ուշադրությունը յուրաքանչյուր այցելության տալիս է իր բնույթը։ Թարմ պատրաստված սուրճի բույրից մինչև մատուցումը՝ ամեն պահ օգնում է զգալ ֆրանսիական սրճարանի մթնոլորտը։',
    atmosphereMore: 'Երևանի մեր սրճարանը ողջունում է նրանց, ովքեր գնահատում են հանգիստ հանդիպումները, լավ զրույցներն ու որակյալ սուրճի հաճույքը։ Այցելեք մեզ Աբովյան փողոցում և ծանոթացեք Cafés Richard-ի սուրճի մշակույթին։',
    storyLink: 'Բացահայտել Maison-ի պատմությունը',
    gallery: 'Սրճարանի ներսում', captions: ['Սուրճ սրճարանում', 'Մատուցում սեղանին', 'Crema d’Oro սուրճ'],
    visit: 'Այցելեք մեզ', address: 'Աբովյան 13, Երևան, Հայաստան',
    map: 'Բացել Google Maps-ում', contact: 'Կապ մեզ հետ',
    explore: 'Բացահայտել Cafés Richard-ը', products: 'Սուրճ, թեյ և շոկոլադ', solutions: 'Մասնագիտական լուծումներ',
    credit: 'Լուսանկարները՝ Cafés Richard Yerevan-ի Instagram-ից', social: 'Հետևել սրճարանին',
  },
  RU: {
    label: 'Cafés Richard · Ереван', title: 'Cafés Richard в Армении',
    intro: 'На улице Абовяна в Ереване французская кофейная культура встречается с армянским гостеприимством. Cafés Richard — место, где можно ненадолго отвлечься от городской суеты, насладиться чашкой кофе и познакомиться с традициями французского кофейного дома.',
    introMore: 'Мы приглашаем вас открыть для себя мир ароматов и вкусов Cafés Richard. Здесь можно выбрать кофе или чай, провести время с друзьями или просто насладиться спокойным моментом в атмосфере кафе.',
    storyLabel: 'История кафе', storyTitle: 'Французские корни, ереванский адрес',
    storyText: 'История Maison Richard началась во Франции в 1892 году. Первые шаги семейного предприятия были связаны с винной торговлей, а в 1955 году началась новая глава — развитие собственного кофейного производства.',
    storyMore: 'На протяжении поколений Cafés Richard совершенствовал мастерство обжарки, подбора кофейных купажей и подачи напитков. Французское наследие бренда сегодня можно узнать и в Ереване, где кофе становится частью встречи двух культур.',
    atmosphere: 'Атмосфера Cafés Richard',
    atmosphereText: 'Особое внимание к деталям создаёт характер каждого посещения. От аромата свежеприготовленного кофе до сервировки — всё помогает почувствовать утончённую атмосферу французского кафе.',
    atmosphereMore: 'Наше ереванское кафе открыто для тех, кто ценит неспешные встречи, хорошие разговоры и удовольствие от качественного кофе. Приходите познакомиться с Cafés Richard и открыть для себя его кофейную культуру на улице Абовяна.',
    storyLink: 'История Maison',
    gallery: 'Внутри кафе', captions: ['Кофе в кафе', 'Подача за столом', 'Кофе Crema d’Oro'],
    visit: 'Посетить кафе', address: 'ул. Абовяна, 13, Ереван, Армения',
    map: 'Открыть в Google Maps', contact: 'Связаться с нами',
    explore: 'Знакомство с Cafés Richard', products: 'Кофе, чай и шоколад', solutions: 'Решения для бизнеса',
    credit: 'Фото из Instagram Cafés Richard Yerevan', social: 'Соцсети кафе',
  },
};

export default function ArmeniaPage({ lang, onNavigate }: { lang: Lang; onNavigate: (page: Page) => void }) {
  const t = copy[lang];
  return (
    <div className="armenia-page">
      <section className="armenia-hero">
        <div>
          <p className="armenia-label">{t.label}</p>
          <h1>{t.title}</h1>
          <p className="armenia-intro">{t.intro}</p>
          <p className="armenia-intro armenia-intro-more">{t.introMore}</p>
        </div>
        <img src="/brand/yerevan/outside.jpg" alt="Cafés Richard Yerevan" fetchPriority="high" />
      </section>
      <section className="armenia-story">
        <img src="/brand/yerevan-social/coffee-selection.jpg" alt="" loading="lazy" />
        <div>
          <p className="armenia-label">{t.storyLabel}</p>
          <h2>{t.storyTitle}</h2>
          <p>{t.storyText}</p>
          <p>{t.storyMore}</p>
          <button onClick={() => onNavigate('story')}>{t.storyLink} <ArrowRight aria-hidden="true" /></button>
        </div>
      </section>
      <section className="armenia-atmosphere">
        <div>
          <p className="armenia-label">Cafés Richard</p>
          <h2>{t.atmosphere}</h2>
        </div>
        <div>
          <p>{t.atmosphereText}</p>
          <p>{t.atmosphereMore}</p>
        </div>
      </section>
      <ArmeniaGallery lang={lang} />
      <section className="armenia-visit">
        <div>
          <p className="armenia-label">{t.label}</p>
          <h2>{t.visit}</h2>
          <p><MapPin aria-hidden="true" /> {t.address}</p>
          <a href={contactDetails.phoneHref}><Phone aria-hidden="true" /> {contactDetails.phone}</a>
        </div>
      </section>
    </div>
  );
}
