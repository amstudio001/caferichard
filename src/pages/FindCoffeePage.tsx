import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react';
import type { Lang } from '../types';
import { coffeeMatchSignals, coffeeSelection } from '../coffee-products';
import './find-your-coffee.css';

type Taste = 'balanced' | 'strong' | 'mild';
type Flavour = 'chocolate' | 'fruity' | 'nutty' | 'spicy' | 'floral';
type Method = 'espresso' | 'filter' | 'press' | 'automatic' | 'other';
type Answers = { taste?: Taste; flavour?: Flavour; method?: Method };

const words = {
  EN: {
    eyebrow: 'Cafés Richard · Coffee discovery', title: 'Find your coffee', intro: 'A few considered choices can lead you to a cup that feels like your own.', steps: ['Your taste', 'A flavour', 'Your ritual'], taste: 'How do you like your coffee?', flavour: 'Which notes draw you in?', method: 'How do you prepare your coffee?', sub: ['Choose the intensity that feels right.', 'Choose the character you enjoy most.', 'This helps us understand your ritual.'], choices: { balanced: 'Balanced', strong: 'Strong', mild: 'Mild', chocolate: 'Chocolate', fruity: 'Fruity', nutty: 'Nutty', spicy: 'Spicy', floral: 'Floral', espresso: 'Espresso', filter: 'Filter coffee', press: 'French press', automatic: 'Automatic machine', other: 'Other method' }, next: 'Continue', back: 'Back', progress: 'Step', resultEyebrow: 'Selected for your palate', resultTitle: 'Your coffee, thoughtfully matched', best: 'Closest match', alternatives: 'Also worth discovering', why: 'Why it matches', restart: 'Start again', catalogue: 'Explore the coffee catalogue', limitation: 'Our current catalogue records do not confirm preparation methods, so your brewing choice is not used to rank these coffees.', noMatch: 'We don’t have enough verified flavour information to make a confident match for this combination.', noMatchTitle: 'A considered choice needs good information.', signals: 'Catalogue description', selected: 'Your selections', matched: 'Verified match', emptyTaste: 'The current catalogue does not identify a mild profile explicitly.', matchedTaste: (v: string) => `Its catalogue description explicitly identifies a ${v.toLowerCase()} profile.`, matchedFlavour: (v: string) => `The catalogue description explicitly includes “${v.toLowerCase()}”.`, methodNoted: 'Preparation preference noted', aria: 'Discovery progress',
  },
  HY: {
    eyebrow: 'Cafés Richard · Սուրճի ընտրություն', title: 'Գտեք ձեր սուրճը', intro: 'Պատասխանեք երեք կարճ հարցի, որպեսզի գտնենք ձեր նախասիրություններին մոտ սուրճեր։', steps: ['Ձեր համը', 'Համային նոտաները', 'Պատրաստման եղանակը'], taste: 'Ինչպիսի՞ սուրճ եք նախընտրում։', flavour: 'Ո՞ր համային նոտաներն են ձեզ գրավում։', method: 'Ինչպե՞ս եք պատրաստում սուրճը։', sub: ['Ընտրեք սուրճի նախընտրած հագեցվածությունը։', 'Ընտրեք այն համային նոտան, որն ամենից շատ եք սիրում։', 'Նշեք, թե սովորաբար ինչպես եք պատրաստում սուրճը։'], choices: { balanced: 'Հավասարակշռված', strong: 'Թունդ', mild: 'Մեղմ', chocolate: 'Շոկոլադային', fruity: 'Մրգային', nutty: 'Ընկուզային', spicy: 'Համեմունքային', floral: 'Ծաղկային', espresso: 'Էսպրեսսո', filter: 'Ֆիլտրով սուրճ', press: 'Ֆրանսիական պրես', automatic: 'Ավտոմատ սրճեփ', other: 'Այլ եղանակ' }, next: 'Շարունակել', back: 'Հետ', progress: 'Քայլ', resultEyebrow: 'Ձեր նախընտրություններին համապատասխան', resultTitle: 'Ձեզ մոտ համով սուրճեր', best: 'Ամենամոտ տարբերակը', alternatives: 'Այլ տարբերակներ', why: 'Ինչու ենք առաջարկում', restart: 'Սկսել նորից', catalogue: 'Դիտել սուրճի տեսականին', limitation: 'Ընթացիկ կատալոգը չի հաստատում պատրաստման եղանակները, ուստի այդ ընտրությունը չի ազդում սուրճերի դասակարգման վրա։', noMatch: 'Այս համադրության համար վստահելի համապատասխանություն առաջարկելու բավարար հաստատված համային տվյալներ չկան։', noMatchTitle: 'Տվյալները բավարար չեն ընտրության համար', signals: 'Կատալոգի նկարագրություն', selected: 'Ձեր ընտրությունը', matched: 'Հաստատված համընկնում', emptyTaste: 'Կատալոգում մեղմ բնույթը հստակ նշված չէ։', matchedTaste: (v: string) => `Կատալոգի նկարագրության մեջ հստակ նշված է «${v}» բնույթը։`, matchedFlavour: (v: string) => `Կատալոգի նկարագրության մեջ հստակ նշված է «${v}» համը։`, methodNoted: 'Պատրաստման եղանակը նշված է', aria: 'Ընտրության ընթացքը',
  },
  RU: {
    eyebrow: 'Cafés Richard · Подбор кофе', title: 'Найдите свой кофе', intro: 'Несколько продуманных выборов помогут найти близкий вам вкус.', steps: ['Ваш вкус', 'Нота вкуса', 'Ваш ритуал'], taste: 'Какой кофе вы предпочитаете?', flavour: 'Какие вкусовые ноты вам близки?', method: 'Как вы готовите кофе?', sub: ['Выберите подходящую насыщенность.', 'Выберите любимый характер.', 'Это поможет понять ваш ритуал.'], choices: { balanced: 'Сбалансированный', strong: 'Крепкий', mild: 'Мягкий', chocolate: 'Шоколадный', fruity: 'Фруктовый', nutty: 'Ореховый', spicy: 'Пряный', floral: 'Цветочный', espresso: 'Эспрессо', filter: 'Фильтр-кофе', press: 'Френч-пресс', automatic: 'Автоматическая кофемашина', other: 'Другой способ' }, next: 'Продолжить', back: 'Назад', progress: 'Шаг', resultEyebrow: 'Выбор по вашим предпочтениям', resultTitle: 'Ваш кофе — тщательно подобранный', best: 'Ближайшее совпадение', alternatives: 'Также стоит открыть', why: 'Почему подходит', restart: 'Начать заново', catalogue: 'Открыть каталог кофе', limitation: 'В текущем каталоге способы приготовления не подтверждены, поэтому выбор способа не влияет на рейтинг кофе.', noMatch: 'Подтверждённых сведений о вкусе недостаточно, чтобы уверенно подобрать кофе для такого сочетания.', noMatchTitle: 'Для точного выбора нужны достоверные сведения.', signals: 'Описание каталога', selected: 'Ваш выбор', matched: 'Подтверждённое совпадение', emptyTaste: 'В каталоге нет явного описания мягкого профиля.', matchedTaste: (v: string) => `В описании каталога прямо указан профиль «${v}».`, matchedFlavour: (v: string) => `В описании каталога прямо указана нота «${v}».`, methodNoted: 'Способ приготовления учтён', aria: 'Прогресс подбора',
  },
} as const;

export default function FindCoffeePage({ lang, onBrowse }: { lang: Lang; onBrowse: () => void }) {
  const t = words[lang];
  const [answers, setAnswers] = useState<Answers>({});
  const [step, setStep] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const options = [
    ['balanced', 'strong', 'mild'],
    ['chocolate', 'fruity', 'nutty', 'spicy', 'floral'],
    ['espresso', 'filter', 'press', 'automatic', 'other'],
  ][step] as (Taste | Flavour | Method)[];
  const selected = [answers.taste, answers.flavour, answers.method][step];
  const results = useMemo(() => coffeeSelection.map((product) => {
    const signals = coffeeMatchSignals(product);
    const tasteMatch = Boolean(answers.taste && signals.taste === answers.taste);
    const flavourMatch = Boolean(answers.flavour && signals.flavours.includes(answers.flavour));
    return { product, signals, tasteMatch, flavourMatch, score: Number(tasteMatch) + Number(flavourMatch) };
  }).filter((item) => item.score > 0).sort((a, b) => b.score - a.score), [answers]);

  const answerKey = (key: string) => key as keyof typeof t.choices;
  const displayProduct = (item: (typeof results)[number], index: number) => (
    <article className={`fyc-product ${index === 0 ? 'is-best' : ''}`} key={item.product.name}>
      <div className="fyc-product-photo"><img src={item.product.image} alt={item.product.name} loading="lazy" /></div>
      <div className="fyc-product-copy">
        <p className="fyc-product-kicker">{index === 0 ? t.best : `0${index + 1} · Cafés Richard`}</p>
        <h3>{item.product.name}</h3>
        <p className="fyc-product-description">{item.product.origin} · {item.product.roast}</p>
        <p className="fyc-why-label">{t.why}</p>
        <ul>{item.tasteMatch && <li>{t.matchedTaste(t.choices[item.signals.taste as Taste])}</li>}{item.flavourMatch && <li>{t.matchedFlavour(t.choices[answers.flavour as Flavour])}</li>}</ul>
        <button type="button" className="fyc-text-link" onClick={onBrowse}>{t.catalogue}<ArrowRight aria-hidden="true" /></button>
      </div>
    </article>
  );

  const reset = () => { setAnswers({}); setStep(0); setShowResult(false); };
  return (
    <main className="fyc-page">
      <header className="fyc-heading">
        <p className="eyebrow">{t.eyebrow}</p>
        <h1>{showResult ? t.resultTitle : t.title}</h1>
        <p>{showResult ? t.resultEyebrow : t.intro}</p>
      </header>
      {!showResult ? (
        <section className="fyc-question" aria-live="polite">
          <div className="fyc-progress" aria-label={t.aria}>
            <div className="fyc-progress-meta"><span>{t.progress} 0{step + 1} / 03</span><span>{t.steps[step]}</span></div>
            <div className="fyc-progress-track"><span style={{ width: `${((step + 1) / 3) * 100}%` }} /></div>
            <div className="fyc-step-labels">{t.steps.map((label, i) => <span className={i <= step ? 'is-current' : ''} key={label}>{label}</span>)}</div>
          </div>
          <div className="fyc-question-copy"><span>0{step + 1}</span><div><h2>{[t.taste, t.flavour, t.method][step]}</h2><p>{t.sub[step]}</p></div></div>
          <div className={`fyc-options fyc-options-${step}`} role="group" aria-label={[t.taste, t.flavour, t.method][step]}>
            {options.map((key, i) => <button key={key} type="button" className={selected === key ? 'is-selected' : ''} aria-pressed={selected === key} onClick={() => setAnswers((old) => ({ ...old, [['taste', 'flavour', 'method'][step]]: key }))}>
              <span className="fyc-option-index">0{i + 1}</span><span>{t.choices[answerKey(key)]}</span><span className="fyc-option-mark" aria-hidden="true" />
            </button>)}
          </div>
          <div className="fyc-controls">
            {step > 0 ? <button type="button" className="fyc-back" onClick={() => setStep(step - 1)}><ArrowLeft aria-hidden="true" />{t.back}</button> : <span />}
            <button type="button" className="fyc-next" disabled={!selected} onClick={() => step < 2 ? setStep(step + 1) : setShowResult(true)}>{t.next}<ArrowRight aria-hidden="true" /></button>
          </div>
        </section>
      ) : (
        <section className="fyc-results" aria-live="polite">
          <div className="fyc-results-note"><p className="eyebrow">{t.selected}</p><p>{[answers.taste, answers.flavour, answers.method].map((x) => t.choices[answerKey(x!)]).join(' · ')}</p></div>
          <p className="fyc-method-note">{t.limitation}</p>
          {results.length ? <>
            <p className="eyebrow fyc-section-label">{t.best}</p>
            {displayProduct(results[0], 0)}
            {results.length > 1 && <><p className="eyebrow fyc-section-label fyc-alt-label">{t.alternatives}</p><div className="fyc-alternatives">{results.slice(1, 3).map((item, i) => displayProduct(item, i + 1))}</div></>}
          </> : <div className="fyc-no-match"><h2>{t.noMatchTitle}</h2><p>{t.noMatch}</p>{answers.taste === 'mild' && <p>{t.emptyTaste}</p>}</div>}
          <div className="fyc-result-actions"><button type="button" className="fyc-next" onClick={onBrowse}>{t.catalogue}<ArrowRight aria-hidden="true" /></button><button type="button" className="fyc-back" onClick={reset}><RotateCcw aria-hidden="true" />{t.restart}</button></div>
        </section>
      )}
    </main>
  );
}
