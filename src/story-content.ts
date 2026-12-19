import type { Lang } from './types';

export const storyYears = ['1892', '1955', '1976', '1980', '1989', '2000', '2002', '2005', '2018', '2022'];

export const storyContent: Record<Lang, {
  label: string;
  heading: string;
  intro: string;
  history: string;
  choose: string;
  milestones: [string, string][];
  armenia: string;
  armeniaText: string;
  contact: string;
}> = {
  EN: {
    label: 'Maison Richard · France',
    heading: 'A family story, a coffee heritage',
    intro: 'Maison Richard began in 1892 as a wine business founded by Pierre Fayel. Coffee roasting began in 1955, and the Maison has since shared its expertise with cafés, restaurants and hotels.',
    history: 'The history of the Maison',
    choose: 'Explore the years',
    milestones: [
      ['The creation of Maison Richard', 'Pierre Fayel founded the business with a wholesale wine warehouse in Clichy. His son Auguste continued its development.'],
      ['The first coffee roasting', 'André Richard launched the coffee roasting business in Asnières. Pierre Richard joined in 1964 and helped develop the coffee activity in Paris.'],
      ['A home in Gennevilliers', 'Cafés Richard established its roasting site in Gennevilliers, which remains the company’s headquarters.'],
      ['Closer to regional customers', 'The Maison expanded to Tours, which became its second coffee roasting site.'],
      ['Expresso Service', 'The technical service for coffee and hot beverages was created for hospitality professionals.'],
      ['Comptoirs Richard', 'The first Comptoirs Richard shops brought the Maison’s coffee expertise to the public.'],
      ['Sharing the craft', 'The Coffee Academy and UniversiThé were created to share knowledge and train professionals.'],
      ['An international chapter', 'The Maison established its export department and developed relationships with distributors around the world.'],
      ['La Manufacture', 'The Manufacture was created with a focus on specialty coffees and less familiar origins.'],
      ['A commitment to responsibility', 'Cafés Richard received the Engagé RSE and Responsibility Europe labels from AFNOR Certification.'],
    ],
    armenia: 'Cafés Richard in Armenia',
    armeniaText: 'Armenia is part of the international Cafés Richard network. Discover the coffee selection or get in touch with the Yerevan team.',
    contact: 'Contact us',
  },
  HY: {
    label: 'Maison Richard · Ֆրանսիա',
    heading: 'Ընտանեկան պատմություն, սուրճի ժառանգություն',
    intro: 'Maison Richard-ի պատմությունը սկսվել է 1892 թվականին՝ Պիեռ Ֆայելի հիմնադրած գինու բիզնեսով։ Սուրճի բովումը սկսվել է 1955-ին, և տունն իր գիտելիքները փոխանցել է սրճարաններին, ռեստորաններին ու հյուրանոցներին։',
    history: 'Maison-ի պատմությունը',
    choose: 'Բացահայտել տարիները',
    milestones: [
      ['Maison Richard-ի հիմնադրումը', 'Պիեռ Ֆայելը Կլիշիում հիմնեց գինու մեծածախ պահեստ։ Գործը շարունակեց նրա որդին՝ Օգյուստը։'],
      ['Սուրճի առաջին բովումը', 'Անդրե Ռիշարը Ասնիերում սկսեց սուրճի բովման գործունեությունը։ Պիեռ Ռիշարը միացավ 1964-ին և զարգացրեց գործը Փարիզում։'],
      ['Ժենվիլիեում', 'Cafés Richard-ը Ժենվիլիեում հիմնեց բովման արտադրամասը, որտեղ մինչ այժմ ընկերության գլխավոր գրասենյակն է։'],
      ['Տարածաշրջանային զարգացում', 'Maison-ն ընդլայնվեց դեպի Տուր, որտեղ բացվեց սուրճի բովման երկրորդ արտադրամասը։'],
      ['Expresso Service', 'Ստեղծվեց սուրճի և տաք ըմպելիքների տեխնիկական ծառայությունը՝ հյուրընկալության ոլորտի մասնագետների համար։'],
      ['Comptoirs Richard', 'Առաջին խանութները Maison-ի սուրճի գիտելիքները հասանելի դարձրին լայն հանրությանը։'],
      ['Գիտելիքի փոխանցում', 'Ստեղծվեցին Սուրճի ակադեմիան և UniversiThé-ն՝ մասնագետների ուսուցման համար։'],
      ['Միջազգային փուլ', 'Maison-ը ստեղծեց արտահանման բաժինը և զարգացրեց կապերը միջազգային գործընկերների հետ։'],
      ['La Manufacture', 'Ստեղծվեց մասնագիտացված սուրճերին և քիչ հայտնի ծագումներին նվիրված Manufacture-ը։'],
      ['Պատասխանատու մոտեցում', 'Cafés Richard-ն ստացավ AFNOR Certification-ի Engagé RSE և Responsibility Europe պիտակները։'],
    ],
    armenia: 'Cafés Richard-ը Հայաստանում',
    armeniaText: 'Հայաստանը Cafés Richard-ի միջազգային ցանցի մաս է։ Ծանոթացեք սուրճի տեսականուն կամ կապվեք երևանյան թիմի հետ։',
    contact: 'Կապ մեզ հետ',
  },
  RU: {
    label: 'Maison Richard · Франция',
    heading: 'Семейная история и кофейное наследие',
    intro: 'Maison Richard начинался в 1892 году как винное предприятие Пьера Файеля. Обжарка кофе началась в 1955 году, и с тех пор Maison передаёт своё мастерство кафе, ресторанам и отелям.',
    history: 'История Maison',
    choose: 'Изучить историю по годам',
    milestones: [
      ['Основание Maison Richard', 'Пьер Файель основал предприятие с оптовым винным складом в Клиши. Его сын Огюст продолжил развитие дела.'],
      ['Первая обжарка кофе', 'Андре Ришар начал обжарку кофе в Аньере. В 1964 году Пьер Ришар присоединился к компании и развивал кофейное направление в Париже.'],
      ['Переезд в Женвилье', 'Cafés Richard открыл в Женвилье площадку для обжарки, где до сих пор находится штаб-квартира компании.'],
      ['Развитие в регионах', 'Maison расширил присутствие в Туре, где появился второй завод по обжарке кофе.'],
      ['Expresso Service', 'Для профессионалов индустрии гостеприимства создали техническую службу кофе и горячих напитков.'],
      ['Comptoirs Richard', 'Первые магазины Comptoirs Richard открыли кофейное мастерство Maison широкой публике.'],
      ['Передача мастерства', 'Для обучения профессионалов были созданы Академия кофе и UniversiThé.'],
      ['Международное развитие', 'Maison учредил экспортный отдел и начал развивать отношения с дистрибьюторами по всему миру.'],
      ['La Manufacture', 'Создана Manufacture, посвящённая спешелти кофе и менее известным регионам происхождения.'],
      ['Ответственный подход', 'Cafés Richard получил знаки Engagé RSE и Responsibility Europe от AFNOR Certification.'],
    ],
    armenia: 'Cafés Richard в Армении',
    armeniaText: 'Армения входит в международную сеть Cafés Richard. Посмотрите ассортимент кофе или свяжитесь с командой в Ереване.',
    contact: 'Связаться с нами',
  },
};
