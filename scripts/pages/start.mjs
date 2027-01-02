// /start/: how a team begins. The days are those of the home page (pr.*), and so are the answers it has already (faq.*).
import { APP, ending, links } from './shell.mjs';

export default {
  slug: 'start',
  name: ['Как започваме', 'How we start'],
  title: ['Как започваме', 'How we start'],
  desc: [
    'Шест стъпки от първия разговор до работещ екип: настройка, прехвърляне на клиентите, обучение и първи оферти. Какво правим ние и какво е нужно от вас.',
    'Six steps from the first call to a working team: setup, moving your clients, training and first proposals. What we do and what we need from you.',
  ],
  body(tools) {
    const { t, home, next } = tools;
    const step = (when, title, text, need) => `
      <li class="step">
        <div><p class="when">${when}</p><h3>${title}</h3><p>${text}</p></div>
        <aside><h4>${t('От вас е нужно', 'What we need from you')}</h4><p>${need}</p></aside>
      </li>`;
    const question = (q, a) => `
      <details><summary>${q}</summary><p>${a}</p></details>`;

    return `
<section class="top words-only">
  <div class="wrap two-col">
    <h1>${t('Ние настройваме, вие работите', 'We set it up, you keep working')}</h1>
    <div>
      <p class="lead">${t('Не купувате празна програма. Настройваме я според вашия бизнес, прехвърляме клиентите ви и оставаме до екипа, докато свикне с нея.', 'You do not buy an empty program. We set it up for your business, move your clients into it and stay with the team until they are used to it.')}</p>
      <div class="cta">${links(tools).ask}${links(tools).demo}</div>
    </div>
  </div>
</section>

<section class="flush">
  <div class="wrap">
    <h2>${t('Шест стъпки', 'Six steps')}</h2>
    <ol class="story">
      <li class="drawn" aria-hidden="true"></li>${step(home('pr.s1.time'), home('pr.s1.t'), t('Разбираме как продавате, как работи екипът ви и къде се губи време. Накрая имате план какво ще настроим и в какъв ред.', 'We learn how you sell, how your team works and where time is lost. At the end you have a plan of what we will set up and in what order.'), t('Човек, който познава продажбите ви, и половин час.', 'Somebody who knows your sales, and half an hour.'))}${step(home('pr.s2.time'), home('pr.s2.t'), t('Подготвяме етапите на сделките, услугите, пакетите с цени и категориите. Отваряте платформа, в която вече пише вашето.', 'We prepare the deal stages, services, price packages and categories. You open a platform that already speaks about your business.'), t('Списък с услугите и цените ви, адрес на сайта, лого.', 'A list of your services and prices, the address of your website, your logo.'))}${step(home('pr.s3.time'), home('pr.s3.t'), t('Данните идват от таблица. Фирма, която вече е вътре, не се добавя втори път, а всеки клиент получава оценка доколко ви подхожда.', 'The data comes from a spreadsheet. A company that is already in is not added twice, and every client gets a score for how well they fit you.'), t('Таблицата с клиентите ви, както си е. Не е нужно да я подреждате.', 'The spreadsheet with your clients as it is. You do not have to tidy it.'))}${step(home('pr.s4.time'), home('pr.s4.t'), t('Минаваме през работния ден на всеки: какво отваря сутрин, къде пише, къде вижда задачите си. В платформата има и ръководство с картинки за всяка страница.', 'We go through everybody’s working day: what they open in the morning, where they write, where they see their tasks. The platform also has a guide with pictures for every page.'), t('Един час с хората, които ще работят с нея.', 'One hour with the people who will work with it.'))}${step(home('pr.s5.time'), home('pr.s5.t'), t('Вземаме истински клиент и правим офертата за него заедно, от пакетите до връзката, която му изпращате.', 'We take a real client and make the proposal for them together, from the packages to the link you send.'), t('Клиент, на когото дължите оферта.', 'A client who is waiting for a proposal.'))}${step(t('След това', 'After that'), t('Оставаме до вас', 'We stay with you'), t('Пишете ни, когато нещо не е ясно или работата ви се промени. Новото в платформата се появява при вас само, без да инсталирате нищо.', 'Write to us when something is unclear or your work changes. New things in the platform appear by themselves; there is nothing to install.'), t('Да ни казвате какво ви пречи.', 'Tell us what gets in your way.'))}
    </ol>
  </div>
</section>

<section class="flush">
  <div class="wrap two-col">
    <div>
      <h2>${t('Ако искате първо да разгледате', 'If you want to look around first')}</h2>
      <p class="lead">${t('Може да видите платформата и преди да говорим.', 'You can see the platform before we talk.')}</p>
    </div>
    <ul class="ways">
      <li><h3><a href="${APP}/demo/try" target="_blank" rel="noopener">${t('Демо', 'Demo')}</a></h3><p>${t('Отваря се веднага, без регистрация, с данните на измислена агенция. Разглеждате всичко, но не може да променяте.', 'It opens right away, without signing up, with the data of a fictional agency. You look at everything but cannot change it.')}</p></li>
      <li><h3><a href="${APP}/demo/paid" target="_blank" rel="noopener">${t('Платен пробен период', 'Paid trial')}</a></h3><p>${t('Ваш собствен профил с кредити за AI за ограничено време. Работите с вашите клиенти и виждате условията, преди да платите.', 'An account of your own with AI credits for a limited time. You work with your own clients and see the terms before you pay.')}</p></li>
      <li><h3><a href="${APP}/request-access" target="_blank" rel="noopener">${t('Разговор с нас', 'A call with us')}</a></h3><p>${t('Разказвате ни за бизнеса си и казваме честно дали платформата е за вас.', 'You tell us about your business, and we say honestly whether the platform is for you.')}</p></li>
    </ul>
  </div>
</section>

<section class="flush">
  <div class="wrap two-col">
    <h2>${t('Въпроси преди началото', 'Questions before you begin')}</h2>
    <div class="questions">${question(home('faq.q1'), home('faq.a1'))}${question(t('Колко време отнема?', 'How long does it take?'), t('Обикновено до две седмици от първия разговор до първите оферти. През това време работите, както досега, и минавате към новата система, когато е готова.', 'Usually up to two weeks from the first call to the first proposals. Meanwhile you work as before, and move to the new system when it is ready.'))}${question(home('faq.q3'), home('faq.a3'))}${question(t('Трябва ли целият екип да започне наведнъж?', 'Does the whole team have to start at once?'), t('Не. Може да започнете с един или двама души и да поканите останалите по-късно. За всеки избирате какво вижда и какво може да променя.', 'No. You can start with one or two people and invite the others later. For each you choose what they see and what they can change.'))}${question(home('faq.q2'), home('faq.a2'))}${question(home('faq.q4'), home('faq.a4'))}${question(home('faq.q6'), home('faq.a6'))}
    </div>
  </div>
</section>
${ending(tools, t('Започваме с разговор от 30 минути', 'We start with a 30-minute call'), t('Заявката е кратка: с какво се занимавате и как да се свържем с вас.', 'The request is short: what you do and how we can reach you.'), next)}`;
  },
};
