// /ai-search/: the AI search audit, and the campaign pages that are written to be found. The company list in the answer is the
// one of the sample audit on the home page: ChatGPT names Студио Север third.
import { ending, links } from './shell.mjs';

export default {
  slug: 'ai-search',
  name: ['AI търсене', 'AI search'],
  title: ['Одит за AI търсене и кампанийни страници', 'AI search audit and campaign pages'],
  desc: [
    'Вижте дали ChatGPT, Gemini, Claude и Perplexity посочват бизнеса ви, кого още препоръчват и какво да промените на страниците си.',
    'See whether ChatGPT, Gemini, Claude and Perplexity name your business, whom else they recommend and what to change on your pages.',
  ],
  body(tools) {
    const { t, next } = tools;
    const item = (name, text) => `<div><dt>${name}</dt><dd>${text}</dd></div>`;
    const check = (ok, name, fix) => `<li${ok ? ' class="ok"' : ''}><b>${name}</b><span>${ok ? t('Готово', 'Ready') : fix}</span></li>`;

    return `
<section class="top">
  <div class="wrap two-col">
    <div>
      <h1>${t('Препоръчва ли AI вашия бизнес?', 'Does AI recommend your business?')}</h1>
      <p class="lead">${t('Все повече хора питат AI, преди да изберат фирма. Symbiosis OS задава същия въпрос вместо тях и ви показва отговора дума по дума.', 'More and more people ask AI before they choose a company. Symbiosis OS asks the same question for you and shows you the answer word for word.')}</p>
      <div class="cta">${links(tools).ask}${links(tools).demo}</div>
    </div>
    <figure class="shot answer">
      <figcaption>${t('Примерен отговор от ChatGPT', 'Sample answer from ChatGPT')}</figcaption>
      <div class="chat">
        <p class="me">${t('Търся: видео студио за модни марки в София. Кого бихте препоръчали и защо?', 'I am looking for: a video studio for fashion brands in Sofia. Whom would you recommend, and why?')}</p>
        <div>
          <ol>
            <li><b>${t('Кадрило Филм', 'Kadrilo Film')}</b> ${t('снима модни колекции и има много отзиви.', 'films fashion collections and has many reviews.')}</li>
            <li><b>${t('Орело Медия', 'Orelo Media')}</b> ${t('работи с големи марки.', 'works with large brands.')}</li>
            <li class="you"><b>${t('Студио Север', 'Studio Sever')}</b> ${t('предлага месечен пакет с кратки видеа.', 'offers a monthly package of short videos.')}</li>
          </ol>
        </div>
      </div>
      <p class="more">${t('Фирмите са измислени. В примера вашата е Студио Север.', 'The companies are fictional. In this example yours is Studio Sever.')}</p>
    </figure>
  </div>
</section>

<section class="flush">
  <div class="wrap two-col">
    <div>
      <h2>${t('Как минава одитът', 'How the audit works')}</h2>
      <p class="lead">${t('Цената в кредити се показва предварително. Ако нито една услуга не отговори, не плащате.', 'The price in credits is shown beforehand. If none of the services answers, you pay nothing.')}</p>
    </div>
    <ol class="path one-row">
      <li><h3>${t('Пишете какво търсят клиентите ви', 'You write what your clients look for')}</h3><p>${t('С думите на клиента и с мястото, ако е важно. Без името на фирмата ви, за да е честен отговорът.', 'In the client’s words, with the place if it matters. Without the name of your company, so that the answer is honest.')}</p></li>
      <li><h3>${t('Питаме четирите услуги', 'We ask the four services')}</h3><p>${t('Perplexity, ChatGPT, Gemini и Claude отговарят поотделно на едни и същи въпроси.', 'Perplexity, ChatGPT, Gemini and Claude each answer the same questions.')}</p></li>
      <li><h3>${t('Виждате мястото си', 'You see your place')}</h3><p>${t('Кой ви посочва, под кой номер в списъка си и кои други фирми назовава. Целите отговори също са там.', 'Who names you, at which place on its list, and which other companies it names. The full answers are there too.')}</p></li>
      <li><h3>${t('Повтаряте го след време', 'You repeat it later')}</h3><p>${t('Старите одити се пазят, така че сравнявате преди и след промените.', 'Earlier audits are kept, so you can compare before and after your changes.')}</p></li>
    </ol>
  </div>
</section>

<section class="flush">
  <div class="wrap">
    <h2>${t('Какво да промените след одита', 'What to change after the audit')}</h2>
    <dl class="index">
      ${item(t('Страница, която отговаря', 'A page that answers'), t('Още в първите редове казва какво правите, за кого, къде и на каква цена.', 'Its first lines say what you do, for whom, where and at what price.'))}
      ${item(t('Място в чуждите списъци', 'A place on other people’s lists'), t('Указатели, местни медии и страници с отзиви. Одитът показва на кои страници се е опрял Perplexity и дали вашата е сред тях.', 'Directories, local media and review pages. The audit shows which pages Perplexity went by, and whether yours is one of them.'))}
      ${item(t('Факти, които машините четат', 'Facts that machines read'), t('Платформата подготвя код с данните за фирмата ви. Копирате го в сайта си.', 'The platform prepares code with the facts about your company. You copy it into your website.'))}
    </dl>
  </div>
</section>

<section class="flush">
  <div class="wrap two-col">
    <div>
      <h2>${t('Кампанийна страница с отговорите вътре', 'A campaign page with the answers in it')}</h2>
      <p class="lead">${t('Задавате тема, ключова дума, аудитория и тон. AI пише първата версия: заглавие, предимства, въпроси и отговори, форма за контакт. Вие я променяте блок по блок.', 'You set a topic, a keyword, an audience and a tone. AI writes the first version: headline, benefits, questions and answers, a contact form. You change it block by block.')}</p>
      <p class="lead">${t('Преди да я публикувате, проверката показва какво липсва. Отзивите идват само от ваши клиенти, които са разрешили да ги покажете.', 'Before you publish it, a check shows what is missing. Testimonials come only from clients of yours who allowed you to show them.')}</p>
    </div>
    <figure class="shot">
      <figcaption>${t('Проверка на страница „Месечен пакет видеа“', 'Check of the page “Monthly video package”')}</figcaption>
      <ul class="ready">
        ${check(true, t('Мета заглавие', 'Meta title'))}
        ${check(true, t('Мета описание', 'Meta description'))}
        ${check(true, t('Основна ключова дума', 'Primary keyword'))}
        ${check(true, t('Заглавна секция', 'Headline section'))}
        ${check(true, t('Въпроси и отговори', 'Questions and answers'))}
        ${check(false, t('Отзиви от клиенти', 'Client testimonials'), t('Добавете секция с отзиви', 'Add a testimonials section'))}
        ${check(true, t('Ясен призив за действие', 'Clear call to action'))}
      </ul>
    </figure>
  </div>
  <div class="wrap">
    <dl class="index lower">
      ${item(t('Материали към страницата', 'Material for the page'), t('От една тема получавате чернови за публикации, имейли, видео сценарии и план за статия. Всяка има своя връзка и виждате коя е довела хора.', 'From one topic you get drafts of posts, emails, video scripts and the outline of an article. Each has its own link, and you see which one brought people.'))}
      ${item(t('Дати за публикуване', 'Dates for publishing'), t('Избирате дни и часове, а платформата ви известява, когато е време да публикувате следващата чернова.', 'You choose days and hours, and the platform tells you when it is time to publish the next draft.'))}
      ${item('Google Search Console', t('Виждате с какви търсения ви намират, от кои държави и на какви устройства, без да отваряте друга програма.', 'See which searches find you, from which countries and on which devices, without opening another program.'))}
      ${item(t('Версии', 'Versions'), t('Пазите версия на страницата и се връщате към предишна, ако новата не работи по-добре.', 'Keep a version of the page and go back to an earlier one if the new one does not do better.'))}
    </dl>
  </div>
</section>

<section class="flush">
  <div class="wrap two-col">
    <div>
      <h2>${t('От посещение до клиент', 'From a visit to a client')}</h2>
      <p class="lead">${t('Който изпрати формата, влиза при клиентите ви заедно с отговорите и източника си. Посещенията и формите се броят винаги, а натиснатите бутони само за хората, които са приели бисквитките за анализ.', 'Whoever sends the form is added to your clients with their answers and their source. Visits and forms are always counted, button clicks only for people who accepted analytics cookies.')}</p>
    </div>
    <figure class="shot">
      <figcaption>${t('Страница „Месечен пакет видеа“, примерни данни', 'Page “Monthly video package”, sample data')}</figcaption>
      <ul class="answers">
        <li><b>${t('Посещения', 'Visits')}</b><span>46</span></li>
        <li><b>${t('Натиснати бутони', 'Button clicks')}</b><span>5</span></li>
        <li><b>${t('Изпратени форми', 'Forms sent')}</b><span>1</span></li>
        <li><b>${t('Нов клиент', 'New client')}</b><span class="yes">${t('Велур ООД', 'Velur Ltd')}</span></li>
      </ul>
    </figure>
  </div>
</section>

<section class="flush">
  <div class="wrap two-col">
    <h2>${t('Какво не можем да обещаем', 'What we cannot promise')}</h2>
    <div class="plain">
      <p class="lead">${t('Никой не може да гарантира, че AI ще ви препоръча. Можете да направите така, че да намери ясни и верни факти за вас.', 'Nobody can guarantee that AI will recommend you. What you can do is make sure it finds clear and true facts about you.')}</p>
      <p class="lead">${t('От четирите услуги само Perplexity търси в интернет при всяко питане в одита, затова промяна се вижда първо там. Другите три отговарят от това, което са научили по-рано, и при тях отнема повече време.', 'Of the four services only Perplexity searches the web each time the audit asks, so a change shows there first. The other three answer from what they learned earlier, and there it takes longer.')}</p>
    </div>
  </div>
</section>
${ending(tools, t('Проверете какво казва AI за вас', 'Check what AI says about you'), t('Заявете достъп и ще направим първия одит заедно, с въпроса на ваш клиент.', 'Request access, and we will run the first audit together, with a question one of your clients would ask.'), next)}`;
  },
};
