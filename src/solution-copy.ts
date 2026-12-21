import type { Lang } from './types';

// Direction-specific copy adapted from the matching Cafés Richard professional pages.
export const solutionChapters: Record<Lang, Record<string, [string, string, string]>> = {
  EN: {
    cafeRestaurant: [
      'Every establishment deserves a coffee that reflects its personality. Signature Blends, Single Origins and Specialty Coffees offer aromatic profiles for different venues and service needs, in bean, ground or single-serve formats. Tea, herbal infusions, chocolate drinks, treats, tableware and professional accessories complete the offer.',
      'Each service has its own constraints. Traditional machines serve espresso throughout the day; automatic or multi-beverage machines support continuous service and small teams; single-serve machines suit more intimate venues.',
      'Coffee training can cover the keys to espresso, essential beverages, workshops on current recipes and good equipment care. Sessions can be adapted to beginners and experienced baristas.',
    ],
    hotel: [
      'Coffee, tea and gourmet drinks can serve different hotel moments, from breakfast and restaurant service to guest rooms, meeting spaces and lobbies.',
      'Traditional espresso suits bar and restaurant service; single-serve equipment can suit guest rooms; filter and automatic machines can support breakfast and conference service.',
      'The coffee offer and equipment can be considered together around each hotel service, helping teams deliver a consistent experience in different spaces.',
    ],
    bakery: [
      'Coffee blends and single origins are available in beans, ground coffee and single-serve formats, complemented by tea, herbal infusions and gourmet drinks.',
      'Automatic or multi-beverage machines can support busy periods and takeaway service, while traditional espresso machines suit a seated area.',
      'Coffee preparation guidance can include espresso technique, signature drinks, recipe ideas and equipment care for the team.',
    ],
    coffeeShop: [
      'Specialty coffees are selected for their distinct aromatic identities, with attention to sourcing, quality and roasting profiles.',
      'Traditional espresso, automatic or multi-beverage, and single-serve equipment offer different ways to match extraction methods and service needs.',
      'Training can explore espresso, extraction, signature beverages and current recipe ideas, for both new and experienced coffee teams.',
    ],
    workplace: [
      'Coffee, tea, herbal infusions and gourmet drinks help shape a dedicated break space around the preferences of a workplace team.',
      'Machine choice and product selection can be considered together for an office coffee corner or a shared catering space.',
      'Guidance on coffee selection, preparation and equipment use helps make the everyday coffee break easier to manage.',
    ],
    healthcare: [
      'Filter coffee in low- or high-volume formats, whole bean or ground coffee, can be matched with tea and gourmet beverages for varied settings.',
      'High-capacity filter machines can suit larger serving areas; automatic or multi-beverage machines can work for receptions and shared break spaces.',
      'A considered beverage and equipment offer can be adapted to the organization, its spaces and the way people are served there.',
    ],
    tailorMade: [
      'Temporary coffee experiences can bring coffee and gourmet beverages to events, pop-ups, trade shows and corporate occasions.',
      'Mobile or modular coffee stations can be configured around the venue, event format and identity of the host.',
      'A bespoke event offer can bring together a coffee menu, skilled preparation and presentation tailored to the occasion.',
    ],
  },
  HY: {
    cafeRestaurant: [
      'Սուրճի ընտրությունը կարող է ընդգծել ձեր հաստատության ոճը։ Հեղինակային խառնուրդները, մեկ ծագման և հատուկ սուրճերն ունեն տարբեր համեր ու բույրեր։ Դրանք հասանելի են հատիկավոր, աղացած և մեկ բաժնի համար նախատեսված տարբերակներով։ Տեսականին լրացնում են թեյը, բուսական թուրմերը, շոկոլադե ըմպելիքները, հյուրասիրության պարագաները և մասնագիտական սպասքը։',
      'Սարքի ընտրությունը կախված է սպասարկման ձևից և հաճախորդների հոսքից։ Ավանդական սարքերը պատրաստում են էսպրեսսո ողջ օրվա ընթացքում, ավտոմատ կամ բազմաֆունկցիոնալ սարքերը հարմար են շարունակական սպասարկման ու փոքր թիմերի համար, մեկ բաժնի սարքերը՝ ավելի փոքր վայրերի։',
      'Դասընթացները կարող են ներառել էսպրեսսոյի պատրաստում, տարածված ըմպելիքների բաղադրատոմսեր և սարքավորումների խնամք։ Բովանդակությունն ընտրվում է սկսնակ կամ փորձառու բարիստաների համար։',
    ],
    hotel: [
      'Սուրճը, թեյը և շոկոլադե ըմպելիքները կարող են ուղեկցել հյուրանոցի տարբեր պահերին՝ նախաճաշից ու ռեստորանից մինչև հյուրասենյակներ, հանդիպումների սրահներ և նախասրահ։',
      'Էսպրեսսո սարքերը հարմար են բարի և ռեստորանի համար, մեկ բաժնի սարքերը՝ հյուրասենյակների, իսկ ֆիլտրային ու ավտոմատ սարքերը՝ նախաճաշի և հանդիպումների սպասարկման համար։',
      'Սուրճի առաջարկն ու սարքավորումները կարելի է դիտարկել միասին՝ հյուրանոցի յուրաքանչյուր սպասարկման ձևին համապատասխան։',
    ],
    bakery: [
      'Տեսականին ներառում է սուրճի խառնուրդներ և մեկ ծագման սուրճեր՝ հատիկավոր, աղացած ու մեկ բաժնի համար նախատեսված տարբերակներով։ Կան նաև թեյեր, բուսական թուրմեր և շոկոլադե ըմպելիքներ։',
      'Պիկ ժամերին և վերցնելու պատվերների համար կարող են հարմար լինել ավտոմատ կամ բազմաֆունկցիոնալ սարքերը։ Նստատեղերով սրահում կարելի է օգտագործել ավանդական էսպրեսսո սարք։',
      'Թիմի ուսուցումը կարող է ներառել էսպրեսսոյի տեխնիկա, յուրահատուկ ըմպելիքներ, բաղադրատոմսերի գաղափարներ և սարքավորումների խնամք։',
    ],
    coffeeShop: [
      'Հատուկ սուրճերն ընտրվում են իրենց առանձնահատուկ բույրային բնութագրով՝ ուշադրություն դարձնելով ծագմանը, որակին և բովման պրոֆիլին։',
      'Ավանդական էսպրեսսո, ավտոմատ կամ բազմաֆունկցիոնալ, ինչպես նաև մեկ բաժնի սարքերը թույլ են տալիս համապատասխանեցնել էքստրակցիայի եղանակն ու սպասարկման կարիքները։',
      'Ուսուցումը կարող է ընդգրկել էսպրեսսո, էքստրակցիա, հեղինակային ըմպելիքներ և արդի բաղադրատոմսեր՝ սկսնակների ու փորձառու թիմերի համար։',
    ],
    workplace: [
      'Սուրճը, թեյը, բուսական թուրմերն ու շոկոլադե ըմպելիքները ձևավորում են աշխատավայրի ընդմիջման տարածքի առաջարկը՝ հաշվի առնելով թիմի նախասիրությունները։',
      'Սարքի և արտադրանքի ընտրությունը կարելի է դիտարկել միասին՝ գրասենյակային սուրճի անկյունի կամ ընդհանուր սննդի տարածքի համար։',
      'Սուրճի ընտրության, պատրաստման և սարքերի օգտագործման վերաբերյալ խորհրդատվությունն օգնում է կազմակերպել ամենօրյա սուրճի ընդմիջումները։',
    ],
    healthcare: [
      'Ֆիլտրային սուրճը՝ փոքր կամ մեծ ծավալների համար, հատիկավոր կամ աղացած տարբերակներով, կարելի է համադրել թեյի և շոկոլադե ըմպելիքների հետ։',
      'Մեծ ծավալի ֆիլտրային սարքերը հարմար են սպասարկման մեծ տարածքների, իսկ ավտոմատ կամ բազմաֆունկցիոնալ սարքերը՝ ընդունարանների և ընդհանուր ընդմիջման գոտիների համար։',
      'Ըմպելիքների և սարքավորումների առաջարկը կարող է համապատասխանել կազմակերպությանը, տարածքներին և մարդկանց սպասարկման ձևին։',
    ],
    tailorMade: [
      'Ժամանակավոր սուրճային փորձառությունները կարող են սուրճ և շոկոլադե ըմպելիքներ բերել միջոցառումների, փոփ-ափ տարածքների, ցուցահանդեսների և կորպորատիվ առիթների։',
      'Շարժական կամ մոդուլային սուրճի կայանները կարելի է հարմարեցնել վայրին, միջոցառման ձևաչափին և կազմակերպչի ինքնությանը։',
      'Միջոցառման անհատական առաջարկը կարող է ներառել սուրճի մենյու, պատրաստման վարպետություն և առիթին համապատասխան ձևավորում։',
    ],
  },
  RU: {
    cafeRestaurant: [
      'Кофе каждого заведения должен отражать его характер. Фирменные купажи, моносортовой и особый кофе предлагают разные ароматы и форматы: зерновой, молотый или порционный. Предложение дополняют чай, травяные настои, шоколадные напитки, сладости, посуда и профессиональные аксессуары.',
      'У каждого формата обслуживания свои условия. Традиционные машины готовят эспрессо в течение дня; автоматические и многофункциональные подходят для непрерывной работы и небольших команд; порционные системы — для более камерных заведений.',
      'Обучение кофе может охватывать основы эспрессо, популярные напитки, мастер-классы по актуальным рецептам и уход за оборудованием — для начинающих и опытных бариста.',
    ],
    hotel: [
      'Кофе, чай и кофейные напитки могут сопровождать разные моменты в отеле: от завтрака и ресторана до номеров, залов для встреч и лобби.',
      'Эспрессо-машины подойдут для бара и ресторана, порционные системы — для номеров, а фильтр-кофе и автоматические аппараты — для завтраков и конференций.',
      'Кофейное предложение и оборудование можно подбирать вместе, учитывая формат обслуживания в разных пространствах отеля.',
    ],
    bakery: [
      'Купажи и моносортовой кофе доступны в зерновом, молотом и порционном формате; предложение дополняют чай, травяные настои и кофейные напитки.',
      'Автоматические и многофункциональные аппараты могут поддержать быстрый поток и обслуживание навынос, а традиционные эспрессо-машины подойдут для посадочной зоны.',
      'Обучение команды может включать технику эспрессо, авторские напитки, идеи рецептов и уход за кофейным оборудованием.',
    ],
    coffeeShop: [
      'Особые сорта кофе подбираются за их выразительные ароматические профили с вниманием к происхождению, качеству и профилю обжарки.',
      'Традиционные эспрессо-машины, автоматические и многофункциональные аппараты, а также порционные системы помогают учесть способы экстракции и задачи сервиса.',
      'Обучение может охватывать эспрессо, экстракцию, авторские напитки и актуальные рецепты для начинающих и опытных команд.',
    ],
    workplace: [
      'Кофе, чай, травяные настои и кофейные напитки помогают сформировать предложение для зоны отдыха с учётом предпочтений команды.',
      'Подбор оборудования и продуктов можно рассматривать вместе для офисного кофейного уголка или общего пространства питания.',
      'Консультации по выбору кофе, приготовлению и работе с оборудованием помогают организовать повседневные кофейные паузы.',
    ],
    healthcare: [
      'Фильтр-кофе для небольших и больших объёмов, в зерновом или молотом виде, можно дополнить чаем и кофейными напитками.',
      'Высокопроизводительные фильтр-машины подойдут для крупных зон обслуживания, автоматические и многофункциональные — для приёмных и общих комнат отдыха.',
      'Предложение напитков и оборудования можно адаптировать к организации, её пространствам и формату обслуживания людей.',
    ],
    tailorMade: [
      'Временные кофейные форматы могут принести кофе и кофейные напитки на мероприятия, pop-up площадки, выставки и корпоративные события.',
      'Мобильные или модульные кофейные станции можно адаптировать к площадке, формату события и стилю организатора.',
      'Индивидуальное предложение для события может объединить кофейное меню, мастерство приготовления и оформление под конкретный повод.',
    ],
  },
};

export const solutionChapterTitles: Record<Lang, Record<string, [string, string, string]>> = {
  EN: {
    cafeRestaurant: ['THE COFFEE THAT DEFINES YOUR HOUSE', 'MACHINES FOR YOUR SERVICE', 'PASSING ON THE ART OF COFFEE'],
    hotel: ['COFFEE THROUGH THE GUEST JOURNEY', 'A MACHINE FOR EACH MOMENT', 'FROM BREAKFAST TO THE LOBBY'],
    bakery: ['COFFEE ALONGSIDE YOUR CRAFT', 'READY FOR THE RUSH', 'A BETTER COFFEE MOMENT'],
    coffeeShop: ['SPECIALTY COFFEE, DISTINCTIVE ORIGINS', 'EXTRACTION SHAPES THE CUP', 'FROM THE BEAN TO YOUR MENU'],
    workplace: ['THE OFFICE COFFEE BREAK', 'A COFFEE CORNER THAT WORKS', 'FOR SHARED CATERING TOO'],
    healthcare: ['AN OFFER FOR DIFFERENT SETTINGS', 'FILTER COFFEE AND MULTI-BEVERAGE', 'A FIT FOR DAILY SERVICE'],
    tailorMade: ['COFFEE EXPERTISE ON THE MOVE', 'A STATION DESIGNED FOR THE EVENT', 'AN EXPERIENCE WITH YOUR SIGNATURE'],
  },
  HY: {
    cafeRestaurant: ['ՍՈՒՐՃ՝ ՁԵՐ ՀԱՍՏԱՏՈՒԹՅԱՆ ՈՃՈՎ', 'ՍԱՐՔԱՎՈՐՈՒՄՆԵՐ՝ ՁԵՐ ՍՊԱՍԱՐԿՄԱՆ ՀԱՄԱՐ', 'ՓՈԽԱՆՑԵԼ ՍՈՒՐՃԻ ԱՐՎԵՍՏԸ'],
    hotel: ['ՍՈՒՐՃ՝ ՀՅՈՒՐԱՆՈՑԱՅԻՆ ՍՊԱՍԱՐԿՄԱՆ ՀԱՄԱՐ', 'ՍԱՐՔ՝ ՅՈՒՐԱՔԱՆՉՅՈՒՐ ՊԱՀԻ ՀԱՄԱՐ', 'ՆԱԽԱՃԱՇԻՑ ՄԻՆՉԵՎ ՆԱԽԱՍՐԱՀ'],
    bakery: ['ՍՈՒՐՃ՝ ՁԵՐ ԱՐՀԵՍՏԻՆ ՀԱՄԱԴՐՎԱԾ', 'ՊԱՏՐԱՍՏ՝ ԱԿՏԻՎ ԺԱՄԵՐԻՆ', 'ՍՈՒՐՃԻ ԱՎԵԼԻ ԼԱՎ ՊԱՀ'],
    coffeeShop: ['ՀԱՏՈՒԿ ՍՈՒՐՃԵՐ ԵՎ ԱՌԱՆՁՆԱՀԱՏՈՒԿ ԾԱԳՈՒՄ', 'ԷՔՍՏՐԱԿՑԻԱՆ ՁԵՎԱՎՈՐՈՒՄ Է ՀԱՄԸ', 'ՀԱՏԻԿԻՑ ՄԻՆՉԵՎ ՁԵՐ ՄԵՆՅՈՒ'],
    workplace: ['ԳՐԱՍԵՆՅԱԿԱՅԻՆ ՍՈՒՐՃԻ ԸՆԴՄԻՋՈՒՄ', 'ՍՈՒՐՃԻ ԱՆԿՅՈՒՆ՝ ՀԱՐՄԱՐ ԱՇԽԱՏԱՆՔԻՆ', 'ՆԱԵՎ ԸՆԴՀԱՆՈՒՐ ՍՊԱՍԱՐԿՄԱՆ ՀԱՄԱՐ'],
    healthcare: ['ԱՌԱՋԱՐԿ՝ ՏԱՐԲԵՐ ՄԻՋԱՎԱՅՐԵՐԻ ՀԱՄԱՐ', 'ՖԻԼՏՐԱՅԻՆ ՍՈՒՐՃ ԵՎ ԲԱԶՄԱՖՈՒՆԿՑԻՈՆԱԼ ՍԱՐՔԵՐ', 'ԱՄԵՆՕՐՅԱ ՍՊԱՍԱՐԿՄԱՆԸ ՀԱՄԱՊԱՏԱՍԽԱՆ'],
    tailorMade: ['ՇԱՐԺԱԿԱՆ ՍՈՒՐՃԻ ԿԱՅԱՆՆԵՐ', 'ԿԱՅԱՆ՝ ՆԱԽԱՏԵՍՎԱԾ ՄԻՋՈՑԱՌՄԱՆ ՀԱՄԱՐ', 'ՓՈՐՁԱՌՈՒԹՅՈՒՆ՝ ՁԵՐ ՈՃՈՎ'],
  },
  RU: {
    cafeRestaurant: ['КОФЕ, КОТОРЫЙ ПОДЧЁРКИВАЕТ ХАРАКТЕР ЗАВЕДЕНИЯ', 'ОБОРУДОВАНИЕ ПОД ВАШ ФОРМАТ СЕРВИСА', 'ПЕРЕДАВАЯ ИСКУССТВО КОФЕ'],
    hotel: ['КОФЕ НА ПРОТЯЖЕНИИ ГОСТЕВОГО ПУТИ', 'ОБОРУДОВАНИЕ ДЛЯ РАЗНЫХ МОМЕНТОВ', 'ОТ ЗАВТРАКА ДО ЛОББИ'],
    bakery: ['КОФЕ В ДОПОЛНЕНИЕ К ВАШЕМУ МАСТЕРСТВУ', 'ГОТОВНОСТЬ К ЧАСАМ ПИК', 'БОЛЕЕ ПРОДУМАННЫЙ КОФЕЙНЫЙ МОМЕНТ'],
    coffeeShop: ['ОСОБЫЙ КОФЕ И ВЫРАЗИТЕЛЬНОЕ ПРОИСХОЖДЕНИЕ', 'ЭКСТРАКЦИЯ ФОРМИРУЕТ ВКУС', 'ОТ ЗЕРНА ДО ВАШЕГО МЕНЮ'],
    workplace: ['КОФЕЙНАЯ ПАУЗА В ОФИСЕ', 'КОФЕЙНЫЙ УГОЛОК ДЛЯ РАБОЧЕГО ПРОСТРАНСТВА', 'ТАКЖЕ ДЛЯ ОБЩЕГО ПИТАНИЯ'],
    healthcare: ['ПРЕДЛОЖЕНИЕ ДЛЯ РАЗНЫХ УЧРЕЖДЕНИЙ', 'ФИЛЬТР-КОФЕ И МНОГОФУНКЦИОНАЛЬНЫЕ АППАРАТЫ', 'ПОДХОДИТ ДЛЯ ПОВСЕДНЕВНОГО СЕРВИСА'],
    tailorMade: ['КОФЕЙНОЕ МАСТЕРСТВО НА ВЫЕЗДЕ', 'СТАНЦИЯ ПОД ФОРМАТ СОБЫТИЯ', 'ВПЕЧАТЛЕНИЕ С ВАШЕЙ ИДЕНТИЧНОСТЬЮ'],
  },
};

type Entry = { name: string; detail: string };
type RangeContent = {
  title: string;
  intro: string;
  entries: Entry[];
  note: string;
  servicesTitle: string;
  servicesIntro: string;
  services: Entry[];
};

export const solutionRange: Record<Lang, Record<string, RangeContent>> = {
  EN: {
    cafeRestaurant: {
      title: 'Our range of coffee, tea and gourmet drinks',
      intro: 'Alongside coffee for the counter, dining room and terrace, the professional range includes tea and herbal infusions, chocolate and gourmet drinks, treats, tableware and accessories.',
      entries: [
        { name: 'Perle Noire', detail: 'A rich, harmonious blend of high-altitude Arabica coffees, with a rounded body and gingerbread and fruity notes.' },
        { name: 'Rouge Richard', detail: 'A balanced, aromatic espresso, French roasted for a distinctive flavour and a long finish.' },
        { name: 'Florio', detail: 'A powerful, smooth espresso in the Italian tradition, with chocolate notes and toasted flavours.' },
        { name: 'Flor Fina', detail: 'A generous Arabica blend combining sweetness, smoothness, subtle aromas and a long finish.' },
        { name: 'Massaya', detail: 'A full-bodied, velvety coffee from organic terroirs of the Americas, with subtle woody notes.' },
      ],
      note: 'These references appear on the Cafés Richard France site. Ask the Armenia team which products and formats are available locally.',
      servicesTitle: 'Dedicated services',
      servicesIntro: 'Cafés Richard describes a service approach built around advice, equipment support and coffee training. Local service details can be confirmed with the Armenia team.',
      services: [
        { name: 'A dedicated partner', detail: 'Personalized guidance to shape the coffee offer for the character of your establishment.' },
        { name: 'Technical assistance', detail: 'For international markets, Cafés Richard works with local partners on technical support for professional equipment.' },
        { name: 'Coffee training', detail: 'Training topics include espresso, essential beverages, recipe workshops and equipment care.' },
      ],
    },
    hotel: {
      title: 'A range for every hotel moment',
      intro: 'The French site presents hotel coffee service across breakfast, restaurant and bar, guest rooms, seminars and spa spaces, with coffee, tea, herbal infusions and gourmet drinks.',
      entries: [
        { name: 'Rendez-Vous Cafés Richard', detail: 'A hospitality coffee blend of Peru, Brazil and India, described with fruity sweetness, gentle acidity, chocolate and subtle spice.' },
        { name: 'Breakfast selection', detail: 'Coffee, tea, herbal infusions, chocolate and milk-based drinks such as cappuccino, matcha latte and chai latte.' },
        { name: 'Gourmet Richard Chocolate', detail: 'A professional-machine chocolate drink featuring 34% cocoa.' },
        { name: 'Guest-room service', detail: 'The range includes pod coffee, tea and herbal tea, capsule equipment and a compact courtesy tray concept.' },
      ],
      note: 'Product names and formats are taken from the French hotel page. Confirm local availability with Cafés Richard Armenia.',
      servicesTitle: 'From breakfast to the guest room',
      servicesIntro: 'The page groups hotel service by use: restaurant and bar, guest rooms and lobby, then breakfast and conference spaces.',
      services: [
        { name: 'Restaurant and bar', detail: 'Traditional espresso equipment for barista-style preparation.' },
        { name: 'Guest rooms and lobby', detail: 'Single-serve coffee formats for an in-room or self-service coffee moment.' },
        { name: 'Breakfast and conferences', detail: 'Filter, automatic and multi-beverage equipment for a wider range of drinks and service volumes.' },
      ],
    },
    bakery: {
      title: 'Coffee for the counter and takeaway',
      intro: 'The bakery range is described for both on-site consumption and takeaway, with coffee, tea, gourmet drinks, sweet treats, tableware and professional accessories.',
      entries: [
        { name: 'Réserve Richard', detail: 'A balanced Arabica blend with a touch of Robusta, presented as a sweet and aromatic classic.' },
        { name: 'Perle Noire POD', detail: 'A round, balanced coffee offered in E.S.E. pod formats on the French site.' },
        { name: 'Crema d’Oro', detail: 'A full-bodied yet smooth Italian-style espresso blend of Arabica and Robusta.' },
        { name: 'Takeaway cups', detail: 'The French page lists paper cups in takeaway sizes, alongside Zinc cups for espresso, tea and hot chocolate.' },
      ],
      note: 'These are references shown on the Cafés Richard France page; confirm which products and takeaway formats are available in Armenia.',
      servicesTitle: 'Designed around the pace of service',
      servicesIntro: 'The original page distinguishes quick takeaway periods from a seated area, then describes coffee training for bakery teams.',
      services: [
        { name: 'Busy periods and takeaway', detail: 'Automatic or multi-beverage equipment is presented for reliable, faster service.' },
        { name: 'Seated area', detail: 'Traditional coffee machines are suggested for a fuller espresso experience.' },
        { name: 'Coffee craft', detail: 'Training topics include espresso, signature beverages, recipes and equipment care.' },
      ],
    },
    coffeeShop: {
      title: 'Specialty coffee and a wider menu',
      intro: 'The French coffee-shop page combines specialty coffees with loose-leaf tea, herbal infusions, chocolate drinks, accessories and recipe inspiration.',
      entries: [
        { name: 'Colombia Supremo', detail: 'A specialty coffee from Huila, described with apricot and milk-chocolate notes.' },
        { name: 'Sumatra Orang Utan', detail: 'A specialty coffee from the Gayo Highlands with a full body and dried-fruit notes.' },
        { name: 'Chemex', detail: 'The page pairs specialty coffee with slow-brew methods such as Chemex.' },
        { name: 'Tea and gourmet drinks', detail: 'The range includes teas and herbal infusions, chocolate drinks, accessories and creative beverage ideas.' },
      ],
      note: 'Examples come from the Cafés Richard France page; ask the Armenia team about local product availability.',
      servicesTitle: 'From coffee selection to extraction',
      servicesIntro: 'The coffee-shop offer is centered on specialty coffee, extraction methods, team expertise and a menu that reflects the venue.',
      services: [
        { name: 'Coffee expertise', detail: 'The French page describes selection and roasting profiles shaped for distinct aromatic identities.' },
        { name: 'Extraction methods', detail: 'Traditional espresso, automatic and single-serve equipment answer different ways of preparing coffee.' },
        { name: 'Training', detail: 'Training can cover espresso, extraction, signature drinks, recipes and equipment care.' },
      ],
    },
    workplace: {
      title: 'A considered office coffee break',
      intro: 'The workplace page covers Office Coffee Services and collective catering: freshly roasted coffee, machines, tea, herbal infusions, gourmet drinks and coffee-corner concepts.',
      entries: [
        { name: 'Massaya', detail: 'A full-bodied, velvety blend from organic terroirs in the Americas, with subtle woody notes.' },
        { name: 'Espresso pods and capsules', detail: 'The French page presents a selection of espresso pods and capsule formats for office break spaces.' },
        { name: 'Coffee corner', detail: 'A dedicated station concept designed around automatic coffee equipment and the workplace layout.' },
        { name: 'Tea and gourmet drinks', detail: 'The range shown includes tea and herbal infusions, chocolate drinks and other workplace break options.' },
      ],
      note: 'Product examples and service details are from the French page. Confirm current Armenia selection and local servicing with the local team.',
      servicesTitle: 'For offices and collective catering',
      servicesIntro: 'The source page distinguishes everyday office coffee breaks from higher-capacity service in cafeterias and self-service spaces.',
      services: [
        { name: 'Office coffee corner', detail: 'Product and machine selection can be considered together for an office break area.' },
        { name: 'Collective catering', detail: 'The French site presents robust, higher-capacity machines for cafeterias and self-service environments.' },
        { name: 'Local support', detail: 'The international model described by Cafés Richard works with local partners; details for Armenia should be confirmed directly.' },
      ],
    },
    healthcare: {
      title: 'Coffee for institutional service',
      intro: 'The French page addresses healthcare facilities, educational institutions and public administrations, with coffee formats and equipment suited to different service volumes.',
      entries: [
        { name: 'Plantations Filter Coffee', detail: 'The French page lists pre-dosed filter formats and describes this reference as organic and Fairtrade.' },
        { name: 'Select Filter Coffee', detail: 'A second pre-dosed filter reference shown for simple preparation in larger service settings.' },
        { name: 'Coffee Pack', detail: 'A range of pre-measured ground coffee packs is presented for batch filter preparation.' },
        { name: 'Tea and gourmet drinks', detail: 'Tea, herbal infusions, chocolate and gourmet drinks complete the beverage offer.' },
      ],
      note: 'Product references and certifications are shown on the French site; confirm local availability and applicable specifications in Armenia.',
      servicesTitle: 'Match the equipment to the service',
      servicesIntro: 'The source separates high-volume filter preparation from automatic or multi-beverage service in reception and break spaces.',
      services: [
        { name: 'Filter coffee', detail: 'High-capacity filter machines are presented for breakfast, catering areas and meeting spaces.' },
        { name: 'Reception and breaks', detail: 'Automatic or multi-beverage machines are shown for reception, breakfast and coffee breaks.' },
        { name: 'Specified requirements', detail: 'For public organizations, the French page describes adapting proposals to the stated specification; local procurement conditions should be checked separately.' },
      ],
    },
    tailorMade: {
      title: 'A coffee experience shaped around the event',
      intro: 'Cafés Richard’s event page describes mobile coffee modules for trade shows, pop-ups, corporate moments and private events. Availability and delivery in Armenia should be discussed with the local team.',
      entries: [
        { name: 'Mobile coffee modules', detail: 'Temporary coffee setups designed to bring coffee and gourmet beverages to an event space.' },
        { name: 'A custom beverage menu', detail: 'The source describes menus built around Signature Blends, Single Origins and gourmet drinks.' },
        { name: 'Event identity', detail: 'Presentation details such as menus, signage, screens, uniforms and cups can be tailored to the host identity.' },
      ],
      note: 'The French page states turnkey event services are available in France and also describes international partner support. Contact the Armenia team to confirm what can be delivered locally.',
      servicesTitle: 'From setup to the guest experience',
      servicesIntro: 'The source outlines a three-part event approach: mobile coffee expertise, a modular station, then a tailored menu and presentation.',
      services: [
        { name: 'Coffee on the move', detail: 'Mobile modules are described for events, trade shows, seminars, conventions and pop-up spaces.' },
        { name: 'A modular station', detail: 'Station design is shaped around the venue, format and identity of the event.' },
        { name: 'Preparation and presentation', detail: 'The French page highlights extraction, latte art, gourmet drinks and event-specific branding.' },
      ],
    },
  },
  HY: {
    cafeRestaurant: {
      title: 'Սուրճի, թեյի և շոկոլադե ըմպելիքների տեսականի',
      intro: 'Սուրճի հետ մեկտեղ մասնագիտական տեսականին ներառում է թեյ և բուսական թուրմեր, շոկոլադ և շոկոլադե ըմպելիքներ, հյուրասիրություն, սպասք և աքսեսուարներ։',
      entries: [
        { name: 'Perle Noire', detail: 'Բարձրադիր վայրերի արաբիկա սուրճերի հարուստ և ներդաշնակ խառնուրդ՝ կլոր համով, կոճապղպեղի հացի և մրգային նոտաներով։' },
        { name: 'Rouge Richard', detail: 'Հավասարակշռված, բուրավետ էսպրեսսո՝ ֆրանսիական բովմամբ և երկարատև համով։' },
        { name: 'Florio', detail: 'Իտալական ավանդույթի հզոր ու նուրբ էսպրեսսո՝ շոկոլադի և բոված նոտաներով։' },
        { name: 'Flor Fina', detail: 'Արաբիկայի առատ խառնուրդ՝ քաղցրությամբ, նրբությամբ և երկարատև ավարտով։' },
        { name: 'Massaya', detail: 'Ամերիկայի օրգանական տարածաշրջանների լիահամ, թավշյա սուրճ՝ մեղմ փայտային նոտաներով։' },
      ],
      note: 'Այս օրինակները ներկայացված են Cafés Richard France կայքում։ Հայաստանում հասանելի տեսականին ճշտեք տեղական թիմի հետ։',
      servicesTitle: 'Մասնագիտական աջակցություն',
      servicesIntro: 'Cafés Richard-ի էջում նկարագրված սպասարկումը ներառում է խորհրդատվություն, սարքավորումների աջակցություն և սուրճի ուսուցում։ Հայաստանում ծառայությունների մանրամասները ճշտեք տեղական թիմի հետ։',
      services: [
        { name: 'Գործընկերային խորհրդատվություն', detail: 'Կօգնենք ընտրել սուրճի տեսականի՝ հաշվի առնելով ձեր հաստատության ձևաչափն ու հաճախորդների նախասիրությունները։' },
        { name: 'Տեխնիկական աջակցություն', detail: 'Միջազգային շուկաներում Cafés Richard-ը տեխնիկական աջակցության համար համագործակցում է տեղական գործընկերների հետ։' },
        { name: 'Սուրճի ուսուցում', detail: 'Թեմաները ներառում են էսպրեսսո, հիմնական ըմպելիքներ, բաղադրատոմսերի աշխատարաններ և սարքավորումների խնամք։' },
      ],
    },
    hotel: {
      title: 'Սուրճի տեսականի՝ հյուրանոցի տարբեր ծառայությունների համար',
      intro: 'Ֆրանսիական կայքը ներկայացնում է հյուրանոցային սպասարկման տարբեր պահեր՝ նախաճաշ, ռեստորան և բար, հյուրասենյակներ, սեմինարներ և սպա տարածքներ։',
      entries: [
        { name: 'Rendez-Vous Cafés Richard', detail: 'Պերուի, Բրազիլիայի և Հնդկաստանի սուրճերից կազմված հյուրանոցային խառնուրդ՝ մրգային քաղցրությամբ, մեղմ թթվայնությամբ, շոկոլադի և համեմունքների նոտաներով։' },
        { name: 'Նախաճաշի ընտրանի', detail: 'Սուրճ, թեյ, բուսական թուրմեր, շոկոլադ և կաթնային ըմպելիքներ՝ կապուչինո, մատչա լատտե և չայ լատտե։' },
        { name: 'Gourmet Richard Chocolate', detail: 'Մասնագիտական սարքերի համար նախատեսված շոկոլադե ըմպելիք՝ 34% կակաոյով։' },
        { name: 'Հյուրասենյակի սպասարկում', detail: 'Էջում ներկայացված են սուրճի պոդեր, թեյ և բուսական թուրմեր, կապսուլային սարքեր և կոմպակտ հյուրասիրության սկուտեղ։' },
      ],
      note: 'Արտադրանքի անուններն ու ձևաչափերը վերցված են ֆրանսիական հյուրանոցային էջից։ Հայաստանում հասանելիությունը ճշտեք Cafés Richard Armenia-ի հետ։',
      servicesTitle: 'Նախաճաշից մինչև հյուրասենյակ',
      servicesIntro: 'Էջում սպասարկումը բաժանված է ըստ կիրառման վայրի՝ ռեստորան և բար, հյուրասենյակ և նախասրահ, նախաճաշ և հանդիպումների սրահ։',
      services: [
        { name: 'Ռեստորան և բար', detail: 'Ավանդական էսպրեսսո սարքեր՝ բարիստայի ոճով պատրաստման համար։' },
        { name: 'Հյուրասենյակ և նախասրահ', detail: 'Մեկ բաժնի սուրճի ձևաչափեր՝ սենյակում կամ ինքնասպասարկման գոտում վայելելու համար։' },
        { name: 'Նախաճաշ և հանդիպումներ', detail: 'Ֆիլտրային, ավտոմատ և բազմաֆունկցիոնալ սարքեր՝ ըմպելիքների լայն ընտրանի և սպասարկման տարբեր ծավալներ ապահովելու համար։' },
      ],
    },
    bakery: {
      title: 'Սուրճ՝ տեղում կամ ընդմիջման ճանապարհին',
      intro: 'Հացատների էջում սուրճի առաջարկը նախատեսված է ինչպես տեղում վայելելու, այնպես էլ վերցնելու համար և լրացվում է թեյով, շոկոլադե ըմպելիքներով, քաղցրավենիքով, սպասքով ու մասնագիտական աքսեսուարներով։',
      entries: [
        { name: 'Réserve Richard', detail: 'Արաբիկայի և մի փոքր ռոբուստայի հավասարակշռված խառնուրդ՝ քաղցր և բուրավետ բնույթով։' },
        { name: 'Perle Noire POD', detail: 'Կլոր և հավասարակշռված սուրճ, որը ֆրանսիական էջում ներկայացված է E.S.E. պոդերով։' },
        { name: 'Crema d’Oro', detail: 'Լիահամ, բայց նուրբ իտալական ոճի էսպրեսսո՝ արաբիկայի և ռոբուստայի խառնուրդից։' },
        { name: 'Բաժակներ՝ վերցնելու համար', detail: 'Ֆրանսիական էջում կան տարբեր չափերի թղթե բաժակներ և էսպրեսսոյի, թեյի ու շոկոլադի համար մետաղական բաժակներ։' },
      ],
      note: 'Այս օրինակները ցուցադրված են Cafés Richard France կայքում։ Հայաստանում հասանելի արտադրանքն ու վերցնելու սպասքը ճշտեք տեղական թիմի հետ։',
      servicesTitle: 'Սարքավորումներ՝ սպասարկման ձևաչափին համապատասխան',
      servicesIntro: 'Ֆրանսիական էջում առանձին դիտարկվում են արագ վերցնելու սպասարկումն ու նստելու հատվածը, ինչպես նաև սուրճի ուսուցումը։',
      services: [
        { name: 'Պիկ ժամեր և սուրճ՝ վերցնելու համար', detail: 'Ավտոմատ կամ բազմաֆունկցիոնալ սարքեր՝ արագ և հուսալի սպասարկման համար։' },
        { name: 'Նստելու հատված', detail: 'Ավանդական սուրճի սարքեր՝ լիահամ էսպրեսսոյի համար։' },
        { name: 'Թիմի ուսուցում', detail: 'Ուսուցման թեմաներն են էսպրեսսոն, հեղինակային ըմպելիքները, բաղադրատոմսերն ու սարքավորումների խնամքը։' },
      ],
    },
    coffeeShop: {
      title: 'Սպասարկում՝ յուրահատուկ սուրճի տեսականիով',
      intro: 'Cafés Richard-ի ֆրանսիական կայքում մասնագիտացված սրճարանների համար ներկայացված են հատուկ սուրճեր, թեյեր, բուսական թուրմեր, շոկոլադե ըմպելիքներ և մատուցման պարագաներ։',
      entries: [
        { name: 'Colombia Supremo', detail: 'Հուիլայի հատուկ սուրճ՝ ծիրանի և կաթնային շոկոլադի նոտաներով։' },
        { name: 'Sumatra Orang Utan', detail: 'Գայո լեռնաշխարհի հատուկ սուրճ՝ լիահամ բնույթով և չորացրած մրգերի նոտաներով։' },
        { name: 'Chemex', detail: 'Էջում հատուկ սուրճերը ներկայացվում են նաև դանդաղ պատրաստման եղանակներով, օրինակ՝ Chemex-ով։' },
        { name: 'Թեյ և շոկոլադե ըմպելիքներ', detail: 'Տեսականին ներառում է թեյ, բուսական թուրմեր, շոկոլադե ըմպելիքներ, աքսեսուարներ և ըմպելիքների գաղափարներ։' },
      ],
      note: 'Օրինակները վերցված են Cafés Richard France էջից։ Հայաստանում արտադրանքի հասանելիության մասին հարցրեք տեղական թիմին։',
      servicesTitle: 'Սուրճի ընտրությունն ու պատրաստումը',
      servicesIntro: 'Սրճարանի մենյուն կարելի է լրացնել տարբեր ծագման սուրճերով և պատրաստման եղանակներով։ Թիմի փորձն օգնում է յուրաքանչյուր սուրճի համը ճիշտ բացահայտել։',
      services: [
        { name: 'Սուրճի ընտրություն', detail: 'Ֆրանսիական էջը շեշտում է ընտրությունն ու բովման պրոֆիլները՝ տարբեր բույրային բնութագրերի համար։' },
        { name: 'Էքստրակցիայի եղանակներ', detail: 'Ավանդական էսպրեսսո, ավտոմատ և մեկ բաժնի սարքերը համապատասխանում են պատրաստման տարբեր ձևերին։' },
        { name: 'Ուսուցում', detail: 'Թեմաները կարող են ներառել էսպրեսսո, էքստրակցիա, հեղինակային ըմպելիքներ, բաղադրատոմսեր և սարքավորումների խնամք։' },
      ],
    },
    workplace: {
      title: 'Սուրճի ընդմիջում աշխատավայրում',
      intro: 'Աշխատավայրի էջն ընդգրկում է գրասենյակային սուրճի սպասարկումը և ընդհանուր սննդի տարածքները՝ թարմ բոված սուրճ, սարքեր, թեյ, բուսական թուրմեր, շոկոլադե ըմպելիքներ և սուրճի անկյուններ։',
      entries: [
        { name: 'Massaya', detail: 'Ամերիկայի օրգանական տարածաշրջանների լիահամ, թավշյա խառնուրդ՝ մեղմ փայտային նոտաներով։' },
        { name: 'Էսպրեսսո պոդեր և կապսուլաներ', detail: 'Ֆրանսիական էջում գրասենյակային ընդմիջման համար ներկայացված են էսպրեսսո պոդերի ու կապսուլաների ընտրանի։' },
        { name: 'Սուրճի անկյուն', detail: 'Ավտոմատ սուրճի սարքերի և աշխատավայրի դասավորության համար նախատեսված կայանի գաղափար։' },
        { name: 'Թեյ և շոկոլադե ըմպելիքներ', detail: 'Ցուցադրված տեսականին ներառում է թեյ, բուսական թուրմեր, շոկոլադե և այլ ըմպելիքներ։' },
      ],
      note: 'Արտադրանքի օրինակներն ու սպասարկման մանրամասները վերցված են ֆրանսիական էջից։ Հայաստանում հասանելիությունն ու սպասարկման ձևը ճշտեք տեղական թիմի հետ։',
      servicesTitle: 'Գրասենյակների և ընդհանուր սննդի տարածքների համար',
      servicesIntro: 'Աղբյուրի էջում տարբերակվում են գրասենյակային ամենօրյա սուրճի ընդմիջումն ու մեծ ծավալների սպասարկումը ճաշարաններում և ինքնասպասարկման տարածքներում։',
      services: [
        { name: 'Գրասենյակային սուրճի անկյուն', detail: 'Արտադրանքի և սարքի ընտրությունը կարելի է դիտարկել միասին՝ հանգստի գոտու համար։' },
        { name: 'Ընդհանուր սննդի սպասարկում', detail: 'Ֆրանսիական կայքում ճաշարանների և ինքնասպասարկման տարածքների համար ներկայացված են բարձր հզորության սարքեր։' },
        { name: 'Տեղական աջակցություն', detail: 'Միջազգային մոդելում Cafés Richard-ը համագործակցում է տեղական գործընկերների հետ։ Հայաստանի մանրամասները պետք է ճշտել անմիջապես։' },
      ],
    },
    healthcare: {
      title: 'Սուրճ՝ հաստատությունների սպասարկման համար',
      intro: 'Ֆրանսիական էջը վերաբերում է առողջապահական, կրթական և հանրային կառույցներին՝ առաջարկելով սուրճի ձևաչափեր և սարքավորումներ տարբեր ծավալների սպասարկման համար։',
      entries: [
        { name: 'Plantations Filter Coffee', detail: 'Ֆրանսիական էջում այս ֆիլտրային սուրճը ներկայացված է նախաչափված փաթեթներով և որպես օրգանական ու Fairtrade։' },
        { name: 'Select Filter Coffee', detail: 'Նախաչափված ֆիլտրային սուրճի ևս մեկ տեսակ՝ մեծ սպասարկման միջավայրերի համար։' },
        { name: 'Coffee Pack', detail: 'Նախաչափված աղացած սուրճի փաթեթներ՝ խմբաքանակով ֆիլտրային պատրաստման համար։' },
        { name: 'Թեյ և շոկոլադե ըմպելիքներ', detail: 'Առաջարկը լրացնում են թեյը, բուսական թուրմերը, շոկոլադը և շոկոլադե ըմպելիքները։' },
      ],
      note: 'Արտադրանքի օրինակներն ու հավաստագրերը ներկայացված են ֆրանսիական կայքում։ Հայաստանում հասանելիությունը և տեղական պահանջներին համապատասխանությունը ճշտեք առանձին։',
      servicesTitle: 'Սարքավորումը՝ սպասարկման ծավալին համապատասխան',
      servicesIntro: 'Աղբյուրի էջում տարբերակվում են մեծ ծավալի ֆիլտրային պատրաստումն ու ընդունարանների կամ ընդմիջման տարածքների ավտոմատ սպասարկումը։',
      services: [
        { name: 'Ֆիլտրային սուրճ', detail: 'Բարձր հզորության ֆիլտրային սարքեր՝ նախաճաշի, սննդի տարածքների և հանդիպումների սրահների համար։' },
        { name: 'Ընդունարան և ընդմիջումներ', detail: 'Ավտոմատ կամ բազմաֆունկցիոնալ սարքեր՝ ընդունարանի, նախաճաշի և այցելուների կամ աշխատակիցների ընդմիջման համար։' },
        { name: 'Սահմանված պահանջներ', detail: 'Ֆրանսիական էջում հանրային կազմակերպությունների առաջարկները կազմվում են ըստ տեխնիկական պահանջների։ Տեղական գնումների պայմանները պետք է ստուգել առանձին։' },
      ],
    },
    tailorMade: {
      title: 'Սուրճի սպասարկում՝ ձեր միջոցառման համար',
      intro: 'Cafés Richard-ի միջոցառումների էջը ներկայացնում է շարժական սուրճի մոդուլներ ցուցահանդեսների, փոփ-ափ տարածքների, կորպորատիվ և մասնավոր միջոցառումների համար։ Հայաստանում հասանելիությունը ճշտեք տեղական թիմի հետ։',
      entries: [
        { name: 'Շարժական սուրճի մոդուլներ', detail: 'Ժամանակավոր սուրճային կայաններ՝ միջոցառման վայրում սուրճ և շոկոլադե ըմպելիքներ մատուցելու համար։' },
        { name: 'Անհատական ըմպելիքների մենյու', detail: 'Աղբյուրի էջում մենյուն կազմվում է Signature Blends, Single Origins և շոկոլադե ըմպելիքների շուրջ։' },
        { name: 'Միջոցառման ինքնություն', detail: 'Մենյուն, ցուցանակները, էկրանները, համազգեստը և բաժակները կարող են համապատասխանել կազմակերպչի ոճին։' },
      ],
      note: 'Ֆրանսիական էջում նշված է, որ ամբողջական սպասարկումը հասանելի է Ֆրանսիայում և միջազգային գործընկերներին՝ տեղական ծրագրերի համար։ Հայաստանում հնարավորությունները ճշտեք տեղական թիմի հետ։',
      servicesTitle: 'Կազմակերպումից մինչև մատուցում',
      servicesIntro: 'Ֆրանսիական կայքում ներկայացված են շարժական սուրճի կայաններ, միջոցառմանը հարմարեցված մենյու և մատուցման տարբերակներ։',
      services: [
        { name: 'Սուրճ՝ շարժական ձևաչափով', detail: 'Մոդուլներ՝ միջոցառումների, ցուցահանդեսների, սեմինարների, համաժողովների և փոփ-ափ տարածքների համար։' },
        { name: 'Մոդուլային կայան', detail: 'Կայանի դիզայնը հարմարեցվում է վայրին, միջոցառման ձևաչափին և ինքնությանը։' },
        { name: 'Պատրաստում և մատուցում', detail: 'Ֆրանսիական կայքում ներկայացված են սուրճի պատրաստումը, լատտե արտը, շոկոլադե ըմպելիքներն ու միջոցառման ոճին համապատասխան ձևավորումը։' },
      ],
    },
  },
  RU: {
    cafeRestaurant: {
      title: 'Ассортимент кофе, чая и кофейных напитков',
      intro: 'Помимо кофе для стойки, зала и террасы, профессиональная линейка включает чай и травяные настои, шоколадные напитки, сладости, посуду и аксессуары.',
      entries: [
        { name: 'Perle Noire', detail: 'Богатый гармоничный купаж высокогорной арабики с округлым телом и нотами пряника и фруктов.' },
        { name: 'Rouge Richard', detail: 'Сбалансированный ароматный эспрессо французской обжарки с выразительным вкусом и долгим послевкусием.' },
        { name: 'Florio', detail: 'Мощный, мягкий эспрессо в итальянской традиции с шоколадными и обжаренными нотами.' },
        { name: 'Flor Fina', detail: 'Щедрый купаж арабики, сочетающий сладость, мягкость, тонкий аромат и долгое послевкусие.' },
        { name: 'Massaya', detail: 'Плотный бархатистый кофе из органических терруаров Америки с деликатными древесными нотами.' },
      ],
      note: 'Эти примеры представлены на сайте Cafés Richard France. Уточните у команды в Армении, какие позиции доступны на местном рынке.',
      servicesTitle: 'Профессиональная поддержка',
      servicesIntro: 'На странице Cafés Richard описывает подход, включающий консультации, поддержку по оборудованию и обучение кофе. Местные услуги уточняйте у команды в Армении.',
      services: [
        { name: 'Персональный партнёр', detail: 'Индивидуальная консультация по кофейному предложению с учётом характера заведения.' },
        { name: 'Техническая поддержка', detail: 'На международных рынках Cafés Richard сотрудничает с местными партнёрами в вопросах технической поддержки.' },
        { name: 'Обучение кофе', detail: 'Темы включают эспрессо, основные напитки, мастер-классы по рецептам и уход за оборудованием.' },
      ],
    },
    hotel: {
      title: 'Ассортимент для разных моментов в отеле',
      intro: 'Французская страница рассматривает кофе для завтраков, ресторанов и баров, номеров, семинаров и спа-зон.',
      entries: [
        { name: 'Rendez-Vous Cafés Richard', detail: 'Гостиничный купаж из кофе Перу, Бразилии и Индии с фруктовой сладостью, лёгкой кислотностью, шоколадными и пряными нотами.' },
        { name: 'Завтрак', detail: 'Кофе, чай, травяные настои, шоколад и молочные напитки, включая капучино, матча-латте и чай-латте.' },
        { name: 'Gourmet Richard Chocolate', detail: 'Шоколадный напиток для профессиональных аппаратов с содержанием какао 34%.' },
        { name: 'Обслуживание номеров', detail: 'На странице представлены кофейные поды, чай и травяные настои, капсульное оборудование и компактный поднос для номера.' },
      ],
      note: 'Названия и форматы взяты со страницы отелей французского сайта. Наличие в Армении уточняйте у Cafés Richard Armenia.',
      servicesTitle: 'От завтрака до номера',
      servicesIntro: 'Страница группирует кофейное обслуживание по пространствам: ресторан и бар, номер и лобби, завтрак и конференц-зал.',
      services: [
        { name: 'Ресторан и бар', detail: 'Традиционные эспрессо-машины для приготовления в стиле бариста.' },
        { name: 'Номер и лобби', detail: 'Порционный кофе для номера или зоны самообслуживания.' },
        { name: 'Завтрак и конференции', detail: 'Фильтр-кофе, автоматические и многофункциональные аппараты для разных объёмов и широкого выбора напитков.' },
      ],
    },
    bakery: {
      title: 'Кофе у стойки и навынос',
      intro: 'Страница пекарен рассматривает кофе для зала и навынос; предложение дополняют чай, кофейные напитки, сладости, посуда и профессиональные аксессуары.',
      entries: [
        { name: 'Réserve Richard', detail: 'Сбалансированный купаж арабики с небольшой долей робусты, описанный как сладкий и ароматный классический кофе.' },
        { name: 'Perle Noire POD', detail: 'Округлый сбалансированный кофе, представленный на французской странице в формате E.S.E. pod.' },
        { name: 'Crema d’Oro', detail: 'Насыщенный, но мягкий эспрессо в итальянском стиле из арабики и робусты.' },
        { name: 'Стаканы навынос', detail: 'Французская страница показывает бумажные стаканы разных размеров и металлические чашки для эспрессо, чая и шоколада.' },
      ],
      note: 'Эти примеры показаны на сайте Cafés Richard France. Уточните у местной команды, какие позиции и стаканы доступны в Армении.',
      servicesTitle: 'С учётом темпа обслуживания',
      servicesIntro: 'На исходной странице отдельно рассматриваются быстрый поток и навынос, посадочная зона и обучение работе с кофе.',
      services: [
        { name: 'Часы пик и навынос', detail: 'Автоматические и многофункциональные аппараты для быстрого и надёжного обслуживания.' },
        { name: 'Посадочная зона', detail: 'Традиционные кофемашины для насыщенного эспрессо.' },
        { name: 'Кофейное мастерство', detail: 'Обучение может включать эспрессо, авторские напитки, идеи рецептов и уход за оборудованием.' },
      ],
    },
    coffeeShop: {
      title: 'Особый кофе и более широкое меню',
      intro: 'Французская страница для кофеен объединяет особые сорта кофе, чай, травяные настои, шоколадные напитки, аксессуары и идеи рецептов.',
      entries: [
        { name: 'Colombia Supremo', detail: 'Особый кофе из Уилы с нотами абрикоса и молочного шоколада.' },
        { name: 'Sumatra Orang Utan', detail: 'Особый кофе из нагорья Гайо с плотным вкусом и нотами сухофруктов.' },
        { name: 'Chemex', detail: 'На странице коллекция особых сортов сочетается с медленными способами заваривания, например Chemex.' },
        { name: 'Чай и кофейные напитки', detail: 'Ассортимент включает чай, травяные настои, шоколадные напитки, аксессуары и идеи напитков.' },
      ],
      note: 'Примеры взяты со страницы Cafés Richard France. Наличие продуктов в Армении уточняйте у местной команды.',
      servicesTitle: 'От выбора кофе до экстракции',
      servicesIntro: 'Предложение для кофейни строится вокруг особого кофе, способов экстракции, знаний команды и меню, отражающего характер места.',
      services: [
        { name: 'Кофейная экспертиза', detail: 'Французская страница описывает отбор и профили обжарки для выразительных ароматических характеристик.' },
        { name: 'Способы экстракции', detail: 'Традиционные эспрессо-машины, автоматические аппараты и порционные системы отвечают разным способам приготовления.' },
        { name: 'Обучение', detail: 'Темы могут включать эспрессо, экстракцию, авторские напитки, рецепты и уход за оборудованием.' },
      ],
    },
    workplace: {
      title: 'Продуманная кофейная пауза в офисе',
      intro: 'Страница для рабочих пространств охватывает офисное обслуживание кофе и коллективное питание: свежая обжарка, кофемашины, чай, травяные настои, кофейные напитки и кофейные уголки.',
      entries: [
        { name: 'Massaya', detail: 'Плотный бархатистый купаж из органических терруаров Америки с деликатными древесными нотами.' },
        { name: 'Эспрессо-поды и капсулы', detail: 'На французской странице представлены поды и капсульные форматы для офисных зон отдыха.' },
        { name: 'Кофейный уголок', detail: 'Концепция станции с учётом автоматических кофемашин и планировки рабочего пространства.' },
        { name: 'Чай и кофейные напитки', detail: 'В представленной линейке есть чай, травяные настои, шоколадные и другие напитки.' },
      ],
      note: 'Примеры и детали взяты с французской страницы. Наличие в Армении и местный сервис уточняйте у команды на месте.',
      servicesTitle: 'Для офисов и коллективного питания',
      servicesIntro: 'Исходная страница различает ежедневные офисные кофейные паузы и обслуживание больших объёмов в столовых и зонах самообслуживания.',
      services: [
        { name: 'Офисный кофейный уголок', detail: 'Подбор кофемашины и продуктов можно рассматривать вместе для зоны отдыха.' },
        { name: 'Коллективное питание', detail: 'Французский сайт предлагает высокопроизводительные машины для столовых и самообслуживания.' },
        { name: 'Местная поддержка', detail: 'В международной модели Cafés Richard сотрудничает с местными партнёрами. Условия для Армении нужно уточнить напрямую.' },
      ],
    },
    healthcare: {
      title: 'Кофе для обслуживания учреждений',
      intro: 'Французская страница посвящена медицине, образованию и государственным организациям, с форматами кофе и оборудованием для разных объёмов.',
      entries: [
        { name: 'Plantations Filter Coffee', detail: 'На французской странице этот фильтр-кофе представлен в порционных форматах и отмечен как органический и Fairtrade.' },
        { name: 'Select Filter Coffee', detail: 'Ещё один предварительно дозированный формат фильтр-кофе для крупных сервисных пространств.' },
        { name: 'Coffee Pack', detail: 'Порционные пакеты молотого кофе представлены для приготовления фильтр-кофе большими партиями.' },
        { name: 'Чай и кофейные напитки', detail: 'Предложение дополняют чай, травяные настои, шоколад и кофейные напитки.' },
      ],
      note: 'Продукты и сертификаты представлены на французском сайте. Наличие в Армении и соответствие местным требованиям уточняйте отдельно.',
      servicesTitle: 'Оборудование под объём обслуживания',
      servicesIntro: 'На исходной странице отдельно описаны фильтр-кофе для больших объёмов и автоматическое обслуживание в приёмных и зонах отдыха.',
      services: [
        { name: 'Фильтр-кофе', detail: 'Высокопроизводительные фильтр-машины для завтраков, зон питания и переговорных.' },
        { name: 'Приёмные и перерывы', detail: 'Автоматические и многофункциональные аппараты для приёмных, завтраков и перерывов посетителей и сотрудников.' },
        { name: 'Заданные требования', detail: 'Французская страница говорит о подготовке предложений по техническим требованиям госорганизаций. Местные условия закупок следует проверить отдельно.' },
      ],
    },
    tailorMade: {
      title: 'Кофейное впечатление под формат события',
      intro: 'На странице Cafés Richard для мероприятий описаны мобильные кофейные модули для выставок, pop-up площадок, корпоративных и частных событий. Возможность проведения в Армении уточняйте у местной команды.',
      entries: [
        { name: 'Мобильные кофейные модули', detail: 'Временные станции для подачи кофе и кофейных напитков на площадке события.' },
        { name: 'Индивидуальное меню напитков', detail: 'В исходной странице меню строится вокруг Signature Blends, Single Origins и кофейных напитков.' },
        { name: 'Идентичность события', detail: 'Меню, вывески, экраны, форма и чашки могут отражать стиль организатора.' },
      ],
      note: 'Французская страница сообщает, что turnkey-сервисы доступны во Франции, а международные проекты реализуются с партнёрами. Уточните у команды в Армении, что можно организовать на месте.',
      servicesTitle: 'От установки до впечатления гостя',
      servicesIntro: 'Исходная страница описывает три части: мобильный кофейный формат, модульную станцию, индивидуальное меню и подачу.',
      services: [
        { name: 'Кофе в мобильном формате', detail: 'Модули для мероприятий, выставок, семинаров, конвенций и pop-up пространств.' },
        { name: 'Модульная станция', detail: 'Дизайн станции зависит от места, формата события и его идентичности.' },
        { name: 'Приготовление и подача', detail: 'Французская страница выделяет экстракцию, латте-арт, кофейные напитки и оформление под стиль события.' },
      ],
    },
  },
};
