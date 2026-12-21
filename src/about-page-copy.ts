import type { Lang } from './types';

export const aboutPageCopy: Record<Lang, {
  title: string; label: string; storyTitle: string; storyText: string; storyLink: string;
  expertiseTitle: string; expertise: { title: string; text: string; link: string }[];
  approachTitle: string; approachText: string; approachLocal: string;
  localTitle: string; localText: string; contact: string;
}> = {
  EN: {
    title: 'Who we are', label: 'Maison Richard · Armenia',
    storyTitle: 'The story behind the cup',
    storyText: 'From a family wine business in 1892 to coffee roasting in 1955, the Maison has built its know-how across generations. Discover the people and moments that shaped it.',
    storyLink: 'Explore our history',
    expertiseTitle: 'Our expertise',
    expertise: [
      { title: 'Coffee and tea', text: 'Explore the Cafés Richard coffee, tea and chocolate selection.', link: 'Discover the catalogue' },
      { title: 'Hospitality partners', text: 'Explore coffee solutions for cafés, restaurants, hotels and other workplaces.', link: 'Explore our solutions' },
      { title: 'Coffee Academy', text: 'Discover the Maison’s approach to coffee preparation and tasting knowledge.', link: 'Discover the Academy' },
    ],
    approachTitle: 'From selection to the cup',
    approachText: 'The Maison’s coffee expertise brings together selection, roasting and preparation. Each blend has its own character, and the way it is brewed and served helps reveal it.',
    approachLocal: 'In Armenia, this approach connects the coffee selection with the needs of local cafés, restaurants and hotels. Our team can help you explore the range and discuss coffee solutions for your establishment.',
    localTitle: 'Cafés Richard in Armenia',
    localText: 'For questions about the local selection or working with Cafés Richard, get in touch with the Yerevan team.',
    contact: 'Contact us',
  },
  HY: {
    title: 'Ո՞վ ենք մենք', label: 'Maison Richard · Հայաստան',
    storyTitle: 'Յուրաքանչյուր բաժակի պատմությունը',
    storyText: '1892-ի ընտանեկան գինու գործից մինչև 1955-ի սուրճի բովումը՝ Maison-ը սերունդների ընթացքում զարգացրել է իր վարպետությունը։ Բացահայտեք պատմությունը ձևավորած մարդկանց և իրադարձությունները։',
    storyLink: 'Բացահայտել մեր պատմությունը',
    expertiseTitle: 'Մեր մասնագիտացումը',
    expertise: [
      { title: 'Սուրճ և թեյ', text: 'Ծանոթացեք Cafés Richard-ի սուրճի, թեյի և շոկոլադի տեսականուն։', link: 'Դիտել կատալոգը' },
      { title: 'Գործընկերներ հյուրընկալության ոլորտում', text: 'Բացահայտեք սրճարանների, ռեստորանների, հյուրանոցների և աշխատավայրերի համար լուծումները։', link: 'Դիտել լուծումները' },
      { title: 'Սուրճի ակադեմիա', text: 'Իմացեք, թե ինչպես է Ակադեմիան օգնում մասնագետներին զարգացնել սուրճ պատրաստելու և համտեսելու հմտությունները։', link: 'Բացահայտել ակադեմիան' },
    ],
    approachTitle: 'Հատիկի ընտրությունից մինչև մատուցում',
    approachText: 'Maison-ի փորձը միավորում է սուրճի ընտրությունը, բովումը և պատրաստումը։ Յուրաքանչյուր խառնուրդ ունի իր բնույթը, որը բացահայտվում է պատրաստման և մատուցման միջոցով։',
    approachLocal: 'Հայաստանում այս մոտեցումը կապում է սուրճի տեսականին տեղական սրճարանների, ռեստորանների և հյուրանոցների կարիքների հետ։ Մեր թիմը կարող է օգնել ծանոթանալ տեսականուն և քննարկել ձեր հաստատության համար սուրճի լուծումները։',
    localTitle: 'Cafés Richard-ը Հայաստանում',
    localText: 'Տեղական տեսականու կամ համագործակցության վերաբերյալ հարցերի համար կապվեք երևանյան թիմի հետ։',
    contact: 'Կապ մեզ հետ',
  },
  RU: {
    title: 'Кто мы', label: 'Maison Richard · Армения',
    storyTitle: 'История за каждой чашкой',
    storyText: 'От семейного винного предприятия в 1892 году до начала обжарки кофе в 1955-м — Maison развивал своё мастерство на протяжении поколений. Узнайте о людях и событиях, которые сформировали бренд.',
    storyLink: 'Наша история',
    expertiseTitle: 'Наш опыт',
    expertise: [
      { title: 'Кофе и чай', text: 'Познакомьтесь с ассортиментом кофе, чая и шоколада Cafés Richard.', link: 'Открыть каталог' },
      { title: 'Партнёры в сфере гостеприимства', text: 'Изучите кофейные решения для кафе, ресторанов, отелей и рабочих пространств.', link: 'Наши решения' },
      { title: 'Академия кофе', text: 'Узнайте, как Maison делится знаниями о приготовлении и дегустации кофе.', link: 'Об академии' },
    ],
    approachTitle: 'От выбора до чашки',
    approachText: 'Опыт Maison объединяет выбор кофе, обжарку и приготовление. У каждого купажа свой характер, который раскрывается благодаря способу приготовления и подачи.',
    approachLocal: 'В Армении этот подход связывает кофейный ассортимент с потребностями местных кафе, ресторанов и отелей. Наша команда поможет познакомиться с ассортиментом и обсудить кофейные решения для вашего заведения.',
    localTitle: 'Cafés Richard в Армении',
    localText: 'По вопросам местного ассортимента и сотрудничества свяжитесь с командой в Ереване.',
    contact: 'Связаться с нами',
  },
};
