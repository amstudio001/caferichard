import type { Dispatch, FormEventHandler, SetStateAction } from 'react';
import { ArrowRight, ArrowUpRight, Camera, Mail, MapPin, Phone } from 'lucide-react';
import { contactDetails, hasContactEmail } from '../contact-details';
import type { ContactForm, Lang, Translations } from '../types';
import './contact.css';

type Props = {
  t: Translations;
  lang: Lang;
  form: ContactForm;
  setForm: Dispatch<SetStateAction<ContactForm>>;
  errors: Record<string, string>;
  notice: string;
  onSubmit: FormEventHandler<HTMLFormElement>;
};

const labels = {
  EN: {
    intro: 'Get in touch with Cafés Richard in Yerevan.',
    phone: 'Café telephone',
    address: 'Café location',
    street: '13 Abovyan Street, Yerevan, Armenia',
    map: 'View on map',
    mapTitle: 'Map showing Cafés Richard on Abovyan Street',
    email: 'Email',
    noEmail: 'Please call or write to us on Instagram.',
    form: 'Write to us',
    draft: 'This opens a draft in your email application.',
    send: 'Open email draft',
    name: 'Your name',
  },
  HY: {
    intro: 'Կապ հաստատեք Երևանում գործող Cafés Richard-ի թիմի հետ։',
    phone: 'Սրճարանի հեռախոս',
    address: 'Սրճարանի հասցե',
    street: 'Հայաստան, Երևան, Աբովյան 13',
    map: 'Դիտել քարտեզում',
    mapTitle: 'Cafés Richard-ի քարտեզը Աբովյան փողոցում',
    email: 'Էլ. փոստ',
    noEmail: 'Խնդրում ենք զանգահարել կամ գրել Instagram-ում։',
    form: 'Գրեք մեզ',
    draft: 'Կբացվի նամակի սևագիր ձեր էլ. փոստի հավելվածում։',
    send: 'Բացել նամակի սևագիրը',
    name: 'Ձեր անունը',
  },
  RU: {
    intro: 'Свяжитесь с Cafés Richard в Ереване.',
    phone: 'Телефон кофейни',
    address: 'Адрес кофейни',
    street: 'Армения, Ереван, ул. Абовяна, 13',
    map: 'Открыть карту',
    mapTitle: 'Карта Cafés Richard на улице Абовяна',
    email: 'Электронная почта',
    noEmail: 'Позвоните или напишите нам в Instagram.',
    form: 'Напишите нам',
    draft: 'Откроется черновик в вашем почтовом приложении.',
    send: 'Открыть черновик',
    name: 'Ваше имя',
  },
};

export default function ContactPage({ t, lang, form, setForm, errors, notice, onSubmit }: Props) {
  const l = labels[lang];
  const field = (key: keyof ContactForm, required = false, multiline = false) => (
    <label className={multiline ? 'form-wide' : ''}>
      {key === 'lastName' ? l.name : t[key]}{required ? ' *' : ''}
      {multiline ? (
        <textarea rows={5} value={form[key]} required={required}
          aria-invalid={!!errors[key]} onChange={(event) => setForm({ ...form, [key]: event.target.value })} />
      ) : (
        <input type={key === 'email' ? 'email' : 'text'} value={form[key]} required={required}
          autoComplete={key === 'email' ? 'email' : key === 'lastName' ? 'name' : 'organization'}
          aria-invalid={!!errors[key]} onChange={(event) => setForm({ ...form, [key]: event.target.value })} />
      )}
      {errors[key] && <small>{errors[key]}</small>}
    </label>
  );

  return (
    <div className="contact-page">
      <section className="contact-overview">
        <div className="contact-heading">
          <p className="eyebrow">Cafés Richard · Armenia</p>
          <h1>{t.contactTitle}</h1>
          <p>{l.intro}</p>
          <div className="contact-map">
            <iframe
              title={l.mapTitle}
              src="https://maps.google.com/maps?q=40.183437%2C44.518044&z=16&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
        <div className="contact-details">
          <div className="contact-detail-row">
            <Phone aria-hidden="true" />
            <div><h2>{l.phone}</h2><a href={contactDetails.phoneHref}>{contactDetails.phone}</a></div>
            <ArrowUpRight aria-hidden="true" />
          </div>
          <div className="contact-detail-row">
            <MapPin aria-hidden="true" />
            <div><h2>{l.address}</h2><p>{l.street}</p>
              <a className="contact-small-link" href={contactDetails.mapUrl} target="_blank" rel="noreferrer">{l.map} <ArrowUpRight /></a>
            </div>
          </div>
          <div className="contact-detail-row">
            <Mail aria-hidden="true" />
            <div><h2>{l.email}</h2>
              {hasContactEmail ? <a href={`mailto:${contactDetails.email}`}>{contactDetails.email}</a> : <p>{l.noEmail}</p>}
            </div>
          </div>
          <div className="contact-detail-row">
            <Camera aria-hidden="true" />
            <div><h2>Instagram</h2><a href={contactDetails.instagram} target="_blank" rel="noreferrer">@cafes_richard_yerevan</a></div>
            <ArrowUpRight aria-hidden="true" />
          </div>
          <div className="contact-detail-row">
            <span className="contact-facebook-icon" aria-hidden="true">f</span>
            <div><h2>Facebook</h2><a href={contactDetails.facebook} target="_blank" rel="noreferrer">Cafés Richard Yerevan</a></div>
            <ArrowUpRight aria-hidden="true" />
          </div>
        </div>
      </section>
      {hasContactEmail && (
        <section className="contact-form-section">
          <div><h2>{l.form}</h2><p>{l.draft}</p></div>
          <form onSubmit={onSubmit} noValidate>
            {field('lastName', true)}
            {field('businessName')}
            {field('email', true)}
            {field('project', true, true)}
            <button className="red-button submit-button" type="submit">{l.send} <ArrowRight /></button>
            {notice && <p role="status" className="status-note">{notice}</p>}
          </form>
        </section>
      )}
    </div>
  );
}
