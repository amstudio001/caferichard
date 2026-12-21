import type { Lang } from './types';

export type AboutKind = 'about' | 'international' | 'retail' | 'coffee-academy';

type Entry = {
  title: string;
  intro: string;
  sections: [string, string][];
};

export const aboutContent: Record<Lang, Record<AboutKind, Entry>> = {
  EN: {
    retail: {
      title: 'Retail shops',
      intro:
        'Comptoirs Richard shops bring the coffee expertise of the Maison to the public in France.',
      sections: [
        [
          'Coffee for home',
          'The shops offer coffees, teas, herbal infusions and equipment, alongside advice on preparation.',
        ],
        [
          'Explore the catalogue',
          'Discover the coffee and tea categories available to explore on this site.',
        ],
      ],
    },
    'coffee-academy': {
      title: 'Coffee Academy',
      intro:
        'Founded in 2002, the Coffee Academy was created to share the craft of coffee with professionals.',
      sections: [
        [
          'Learning the craft',
          'The Academy covers coffee knowledge, preparation and tasting through professional training.',
        ],
        [
          'Questions in Armenia',
          'Contact the Yerevan team to ask about coffee advice and support for your establishment.',
        ],
      ],
    },
    about: {
      title: 'Who we are',
      intro:
        'Cafés Richard is a French family coffee house sharing the art of coffee with hospitality professionals across generations.',
      sections: [
        [
          'From bean to cup',
          'Our expertise brings together coffee selection, roasting and preparation. Each blend and origin has its own character.',
        ],
        [
          'A partner to professionals',
          'Cafés Richard works with cafés, restaurants and hotels, offering coffee, equipment advice and technical support through its network.',
        ],
        [
          'Sharing the craft',
          'The Coffee Academy passes on knowledge of preparation and tasting to professionals and teams.',
        ],
      ],
    },
    international: {
      title: 'International presence',
      intro:
        'Since creating its export department in 2005, Cafés Richard has shared French coffee culture through a network of local distributors and partners.',
      sections: [
        [
          'Across the world',
          'The network spans Europe, the Americas, the Middle East, Africa and Asia Pacific. Local partners help adapt the coffee experience to their markets.',
        ],
        [
          'Cafés Richard in Armenia',
          'Armenia is among the European markets listed by Cafés Richard. Explore the local selection or contact the Yerevan team.',
        ],
      ],
    },
  },
  HY: {
    retail: {
      title: 'Մանրածախ խանութներ',
      intro:
        'Comptoirs Richard խանութները Ֆրանսիայում հանրությանը փոխանցում են Maison-ի սուրճի փորձը։',
      sections: [
        [
          'Սուրճ տան համար',
          'Խանութներն առաջարկում են սուրճ, թեյ, բուսական թուրմեր, սարքավորումներ և պատրաստման խորհուրդներ։',
        ],
        ['Կատալոգ', 'Ծանոթացեք այս կայքի սուրճի և թեյի բաժիններին։'],
      ],
    },
    'coffee-academy': {
      title: 'Սուրճի ակադեմիա',
      intro:
        '2002-ին հիմնված Սուրճի ակադեմիան մասնագետներին փոխանցում է սուրճի պատրաստման վարպետությունը։',
      sections: [
        [
          'Մասնագիտական ուսուցում',
          'Ակադեմիան ուսուցման միջոցով փոխանցում է սուրճի, պատրաստման և համտեսման գիտելիքներ։',
        ],
        [
          'Հարցեր Հայաստանում',
          'Կապվեք երևանյան թիմի հետ՝ ձեր հաստատության համար խորհրդատվության մասին հարցնելու համար։',
        ],
      ],
    },
    about: {
      title: 'Ո՞վ ենք մենք',
      intro:
        'Cafés Richard-ը ֆրանսիական ընտանեկան սուրճի տուն է, որը սերունդներ շարունակ փոխանցում է սուրճի արվեստը հյուրընկալության ոլորտի մասնագետներին։',
      sections: [
        [
          'Հատիկից մինչև բաժակ',
          'Մեր մասնագիտացումը միավորում է սուրճի ընտրությունը, բովումը և պատրաստումը։ Յուրաքանչյուր խառնուրդ և ծագում ունի իր բնույթը։',
        ],
        [
          'Գործընկեր մասնագետներին',
          'Cafés Richard-ը համագործակցում է սրճարանների, ռեստորանների և հյուրանոցների հետ՝ իր ցանցի միջոցով առաջարկելով սուրճ, սարքավորումների խորհրդատվություն և տեխնիկական աջակցություն։',
        ],
        [
          'Գիտելիքի փոխանցում',
          'Սուրճի ակադեմիան պատրաստման և համտեսման գիտելիքները փոխանցում է մասնագետներին ու թիմերին։',
        ],
      ],
    },
    international: {
      title: 'Միջազգային ներկայություն',
      intro:
        '2005-ին արտահանման բաժնի ստեղծումից ի վեր Cafés Richard-ը տեղական դիստրիբյուտորների և գործընկերների ցանցով տարածում է ֆրանսիական սուրճի մշակույթը։',
      sections: [
        [
          'Աշխարհով մեկ',
          'Ցանցն ընդգրկում է Եվրոպան, Ամերիկան, Մերձավոր Արևելքը, Աֆրիկան և Ասիա-Խաղաղօվկիանոսյան տարածաշրջանը։ Տեղական գործընկերներն օգնում են փորձառությունը հարմարեցնել իրենց շուկաներին։',
        ],
        [
          'Cafés Richard-ը Հայաստանում',
          'Հայաստանը Cafés Richard-ի նշած եվրոպական շուկաներից է։ Ծանոթացեք տեղական տեսականուն կամ կապվեք երևանյան թիմի հետ։',
        ],
      ],
    },
  },
  RU: {
    retail: {
      title: 'Розничные магазины',
      intro:
        'Магазины Comptoirs Richard знакомят покупателей во Франции с кофейным мастерством Maison.',
      sections: [
        [
          'Кофе для дома',
          'В магазинах предлагают кофе, чай, травяные настои, оборудование и советы по приготовлению.',
        ],
        ['Каталог', 'На этом сайте можно изучить категории кофе и чая.'],
      ],
    },
    'coffee-academy': {
      title: 'Академия кофе',
      intro: 'Академию кофе основали в 2002 году для передачи кофейного мастерства профессионалам.',
      sections: [
        [
          'Обучение мастерству',
          'Академия обучает профессионалов знаниям о кофе, приготовлению и дегустации.',
        ],
        [
          'Вопросы в Армении',
          'Свяжитесь с командой в Ереване, чтобы узнать о консультациях для вашего заведения.',
        ],
      ],
    },
    about: {
      title: 'Кто мы',
      intro:
        'Cafés Richard — французский семейный кофейный дом, который из поколения в поколение делится искусством кофе с профессионалами гостеприимства.',
      sections: [
        [
          'От зерна до чашки',
          'Наш опыт объединяет выбор кофе, обжарку и приготовление. У каждого купажа и происхождения свой характер.',
        ],
        [
          'Партнёр профессионалов',
          'Cafés Richard работает с кафе, ресторанами и отелями, предлагая через свою сеть кофе, консультации по оборудованию и техническую поддержку.',
        ],
        [
          'Передача мастерства',
          'Академия кофе делится с профессионалами и командами знаниями о приготовлении и дегустации.',
        ],
      ],
    },
    international: {
      title: 'Международное присутствие',
      intro:
        'С момента создания экспортного отдела в 2005 году Cafés Richard распространяет французскую кофейную культуру через сеть местных дистрибьюторов и партнёров.',
      sections: [
        [
          'По всему миру',
          'Сеть охватывает Европу, Америку, Ближний Восток, Африку и Азиатско-Тихоокеанский регион. Местные партнёры помогают учитывать особенности своих рынков.',
        ],
        [
          'Cafés Richard в Армении',
          'Армения входит в список европейских рынков Cafés Richard. Посмотрите местный ассортимент или свяжитесь с командой в Ереване.',
        ],
      ],
    },
  },
};

export const aboutLabels: Record<Lang, Record<AboutKind | 'commitments', string>> = {
  EN: {
    about: 'Who we are',
    international: 'International presence',
    retail: 'Retail shops',
    'coffee-academy': 'Coffee Academy',
    commitments: 'Our commitments',
  },
  HY: {
    about: 'Ո՞վ ենք մենք',
    international: 'Միջազգային ներկայություն',
    retail: 'Խանութներ',
    'coffee-academy': 'Սուրճի ակադեմիա',
    commitments: 'Մեր հանձնառությունները',
  },
  RU: {
    about: 'Кто мы',
    international: 'Международное присутствие',
    retail: 'Розничные магазины',
    'coffee-academy': 'Академия кофе',
    commitments: 'Наши обязательства',
  },
};
