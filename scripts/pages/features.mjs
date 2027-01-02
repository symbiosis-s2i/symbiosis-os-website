// /features/: everything that is in the platform, by kind of work. The measure is the app's own Guide (src/config/guide.ts in the
// app's repository): one line here for a page there, and nothing that the app does not do today.
import { ending, links } from './shell.mjs';

export default {
  slug: 'features',
  name: ['Всички функции', 'All features'],
  title: ['Всички функции', 'All features'],
  desc: [
    'Пълният списък на Symbiosis OS: клиенти и оферти, нови клиенти, видео и съдържание, проекти, финанси, екип и вграден AI.',
    'The full list of Symbiosis OS: clients and proposals, new clients, video and content, projects, finances, team and built-in AI.',
  ],
  body(tools) {
    const { t, at, next } = tools;
    const groups = [
      ['sales', t('Клиенти и продажби', 'Clients and sales'), t('От първия разговор до подписаната оферта.', 'From the first conversation to the signed proposal.'), [
        [t('Клиенти', 'Clients'), t('Фирмите, които искате да спечелите: хората в тях, етапът, стойността и оценка доколко ви подхождат.', 'The companies you want to win: their people, stage, value and a score for how well they fit you.')],
        [t('Контакти', 'Contacts'), t('Всички хора, с които работите, свързани с фирмата си. Подреждате ги с етикети.', 'Everybody you work with, linked to their company. You group them with tags.')],
        [t('Етапи на сделките', 'Deal stages'), t('Дъска, на която местите сделките, таблица или прогноза. Застоялите сделки се отбелязват.', 'A board on which you move deals, a table or a forecast. Deals that have stood still are marked.')],
        [t('Пътят към сделката', 'The road to the deal'), t('Чат към всеки клиент, който помни историята му и предлага следващата стъпка.', 'A chat for every client that remembers their history and suggests the next step.')],
        [t('Пакети и цени', 'Packages and prices'), t('Описвате услугите си веднъж и виждате на кои клиенти подхожда всеки пакет.', 'You describe your services once and see which clients each package fits.')],
        [t('Оферти', 'Proposals'), t('Клиентът отваря връзка, избира пакет и подписва, без да прави профил. Виждате кога я е отворил.', 'The client opens a link, chooses a package and signs without an account. You see when they opened it.')],
        [t('Имейли', 'Emails'), t('Свързвате пощата си и пишете от профила на клиента. Поредиците спират, когато той отговори.', 'You connect your mailbox and write from the client’s record. Sequences stop when they reply.')],
        [t('Срещи', 'Meetings'), t('Календар и страница, на която хората сами си избират свободен час.', 'A calendar, and a page on which people pick a free time themselves.')],
        [t('Конкуренти', 'Competitors'), t('Карта за всеки конкурент: какво казват те и какво отговаряте вие.', 'A card for every competitor: what they say and what you answer.')],
        [t('Автоматизации', 'Automations'), t('Когато нещо се случи с клиент, платформата прави следващата стъпка вместо вас. Започвате от готов пример.', 'When something happens to a client, the platform takes the next step for you. You start from a ready-made example.')],
      ]],
      ['new-clients', t('Нови клиенти', 'New clients'), t('Кого да потърсите и с какво да започнете.', 'Whom to look for and how to begin.'), [
        [t('Търсене на фирми и хора', 'Finding companies and people'), t('По длъжност, място, индустрия и размер. Намерените влизат направо при клиентите ви.', 'By job title, place, industry and size. Those you find go straight to your clients.')],
        [t('Идеален клиент', 'Ideal client'), t('Описвате с кого искате да работите и всеки нов клиент получава оценка спрямо това описание.', 'You describe whom you want to work with, and every new client is scored against it.')],
        [t('Новини за фирмите', 'News about companies'), t('Ново финансиране, нов ръководител, нова технология: повод за разговор, винаги с източника.', 'New funding, a new manager, a new tool: a reason to talk, always with the source.')],
        [t('Съобщения в LinkedIn', 'LinkedIn messages'), t('Планирате ги на дъска. Изпращате ги вие, платформата не изпраща нищо вместо вас.', 'You plan them on a board. You send them yourself; the platform sends nothing for you.')],
        [t('Анкети и формуляри', 'Surveys and forms'), t('Хората отговарят от връзка. Който остави данни, може да влезе направо при клиентите ви.', 'People answer from a link. Whoever leaves their details can go straight to your clients.')],
      ]],
      ['content', t('Видео и съдържание', 'Video and content'), t('Всичко, което излиза от името на бранда ви.', 'Everything that goes out in the name of your brand.'), [
        [`<a href="${at('video')}">${t('Видео студио', 'Video studio')}</a>`, t('Видеа с аватар, от описание или от ваши клипове, с монтаж, надписи и графики.', 'Videos with an avatar, from a description or from your clips, with editing, captions and graphics.')],
        [t('Персонални видеа', 'Personal videos'), t('Аватар се обръща към клиента по име. За един човек или за цял списък.', 'An avatar addresses the client by name. For one person or for a whole list.')],
        [t('Текстове', 'Texts'), t('Имейли, публикации и страници в тона на бранда ви, с одобрение, преди да излязат.', 'Emails, posts and pages in the tone of your brand, approved before they go out.')],
        [t('Публикации', 'Posts'), t('Пишете веднъж, виждате как изглежда във всеки канал и публикувате веднага или по график.', 'Write once, see how it looks on each channel, and publish now or on schedule.')],
        [t('Кампании', 'Campaigns'), t('AI планира публикациите по вашата цел. Вие решавате колко от видеата са заснети и колко са с AI.', 'AI plans the posts around your goal. You decide how many of the videos are filmed and how many are AI.')],
        [t('Платени реклами', 'Paid ads'), t('Рекламните ви акаунти са до публикациите. Всяка реклама се създава на пауза и тръгва, когато я пуснете.', 'Your ad accounts stand next to your posts. Every ad is created paused and starts when you start it.')],
        [t('Кампанийни страници', 'Campaign pages'), t('Страница с форма, написана с AI и поправена от вас. Който я попълни, става ваш потенциален клиент.', 'A page with a form, written with AI and corrected by you. Whoever fills it in becomes a lead.')],
        [t('Страница с връзки', 'Link page'), t('Една страница с всичките ви контакти, с QR код за визитка или витрина.', 'One page with every way to reach you, with a QR code for a business card or a shop window.')],
        [t('Кратки връзки', 'Short links'), t('Кратък адрес към всяка страница, с брой отваряния.', 'A short address for any page, with the number of openings.')],
        [`<a href="${at('ai-search')}">${t('AI търсене', 'AI search')}</a>`, t('Проверка дали AI услугите посочват бизнеса ви и кого още препоръчват.', 'A check whether AI services name your business and whom else they recommend.')],
      ]],
      ['work', t('Проекти и работа', 'Projects and work'), t('Какво следва, след като офертата е подписана.', 'What comes after the proposal is signed.'), [
        [t('Проекти', 'Projects'), t('Всеки проект има задачи, заданието си и парите по него. Започвате го направо от спечелената сделка.', 'Every project has its tasks, its brief and its money. You start it straight from the deal you won.')],
        [t('Задачи', 'Tasks'), t('По проект, по клиент или по важност и спешност. Просрочените са най-отгоре.', 'By project, by client or by importance and urgency. Late ones are at the top.')],
        [t('Бърз запис', 'Brain dump'), t('Пишете каквото ви е в главата или качвате документ. AI предлага задачите, а вие ги одобрявате.', 'Write what is on your mind or upload a document. AI proposes the tasks, and you approve them.')],
        [t('Задания и стратегии', 'Briefs and strategies'), t('Оформени документи за клиента, които споделяте с връзка само за четене.', 'Designed documents for the client, which you share with a read-only link.')],
        [t('База знания', 'Knowledge base'), t('Как работи екипът ви: процеси, шаблони и бележки на едно място.', 'How your team works: processes, templates and notes in one place.')],
        [t('Портфолио и CV', 'Portfolio and CV'), t('В стила на бранда ви, готови като PDF.', 'In the look of your brand, ready as a PDF.')],
      ]],
      ['money', t('Пари и отчети', 'Money and reports'), t('Числа, а не усещане.', 'Numbers instead of a feeling.'), [
        [t('Приходи и разходи', 'Income and expenses'), t('По месец, категория и проект. Разход се попълва от снимка на касова бележка.', 'By month, category and project. An expense is filled in from a photo of a receipt.')],
        [t('Анализ на продажбите', 'Sales analysis'), t('Откъде идват сделките, докъде стигат и къде спират.', 'Where deals come from, how far they get and where they stop.')],
        [t('Откъде идват клиентите', 'Where clients come from'), t('По източник, кампания, страница и видео, заедно със стойността на сделките.', 'By source, campaign, page and video, with the value of their deals.')],
        [t('Резултати от публикациите', 'Results of your posts'), t('Какво е донесла всяка публикация, коментарите към нея и какво да промените в следващата.', 'What every post brought, its comments and what to change in the next one.')],
      ]],
      ['care', t('Грижа за клиента', 'Client care'), t('Отношенията след първия проект.', 'The relationship after the first project.'), [
        [t('Отзиви и оценки', 'Testimonials and scores'), t('Изпращате връзка и клиентът пише няколко думи или дава оценка. Получавате известие.', 'You send a link, and the client writes a few words or gives a score. You get a notice.')],
        [t('Как е клиентът', 'How the client is doing'), t('Според последния контакт, оценката му и задачите, които му дължите.', 'By the last contact, their score and the tasks you still owe them.')],
        [t('Препоръки', 'Referrals'), t('Кой кого ви е препоръчал и колко е донесло това.', 'Who sent whom to you, and what it was worth.')],
        [t('Следваща услуга', 'The next service'), t('Платформата показва коя от услугите ви подхожда на клиент, с когото вече работите.', 'The platform shows which of your services suits a client you already work with.')],
      ]],
      ['team', t('Екип и сигурност', 'Team and security'), t('Кой какво вижда и какво остава ваше.', 'Who sees what, and what stays yours.'), [
        [t('Роли и достъп', 'Roles and access'), t('Каните хората с имейл и избирате кои части на платформата може да използва всеки.', 'You invite people by email and choose which parts of the platform each may use.')],
        [t('Бранд', 'Brand'), t('Кои сте и как пишете. AI може да подготви профила от сайта ви, а вие го одобрявате.', 'Who you are and how you write. AI can draft the profile from your website, and you approve it.')],
        [t('Известия', 'Notices'), t('В платформата, а при завършена задача и в Slack, Teams, Google Chat или Discord.', 'In the platform, and for a finished task also in Slack, Teams, Google Chat or Discord.')],
        [t('Внос на данни', 'Bringing data in'), t('Клиенти и контакти от таблица, задачи от Todoist или от файл.', 'Clients and contacts from a spreadsheet, tasks from Todoist or from a file.')],
        [t('История на промените', 'History of changes'), t('Кой какво е променил и кога: клиенти, сделки, оферти и покани.', 'Who changed what, and when: clients, deals, proposals and invitations.')],
        [t('Вашите данни', 'Your data'), t('Сваляте всичко в един файл, когато поискате.', 'Download everything in one file whenever you want.')],
      ]],
    ];

    return `
<section class="top">
  <div class="wrap">
    <h1>${t('Всичко, което е в Symbiosis OS', 'Everything in Symbiosis OS')}</h1>
    <p class="lead">${t('Пълният списък, подреден по вид работа. Не е нужно да използвате всичко: простият изглед показва страниците, които повечето екипи отварят всеки ден, а разширеният показва всички.', 'The full list, by kind of work. You do not have to use all of it: the simple view shows the pages most teams open every day, and the advanced view shows them all.')}</p>
    <ul class="jump" aria-label="${t('Групи функции', 'Groups of features')}">${groups.map(([id, name]) => `<li><a href="#${id}">${name}</a></li>`).join('')}<li><a href="#models">${t('Вграден AI', 'Built-in AI')}</a></li></ul>
  </div>
</section>
${groups.map(([id, name, line, items]) => `
<section id="${id}" class="group">
  <div class="wrap two-col">
    <div class="stay">
      <h2>${name}</h2>
      <p class="lead">${line}</p>
    </div>
    <dl class="all">
      ${items.map(([title, text]) => `<div><dt>${title}</dt><dd>${text}</dd></div>`).join('\n      ')}
    </dl>
  </div>
</section>`).join('\n')}

<section id="models" class="group">
  <div class="wrap two-col">
    <div class="stay">
      <h2>${t('Вграден AI', 'Built-in AI')}</h2>
      <p class="lead">${t('Водещите модели за текст, изображения и видео работят във всички тези страници, без отделен абонамент за всеки.', 'The leading models for text, pictures and video work in all of these pages, with no separate subscription for each.')}</p>
    </div>
    <dl class="all">
      <div><dt>${t('Чат с избран от вас модел', 'Chat with the model you choose')}</dt><dd>${t('Прикачвате файлове, а в проект пазите инструкции и материали за всеки разговор в него.', 'You attach files, and in a project you keep instructions and material for every chat in it.')}</dd></div>
      <div><dt>${t('Съветник за бизнеса ви', 'An adviser for your business')}</dt><dd>${t('Познава бранда, проектите и предишните ви разговори. Избирате дали да говори направо, или официално.', 'It knows your brand, your projects and your earlier chats. You choose whether it is blunt or formal.')}</dd></div>
      <div><dt>${t('Кредити вместо абонаменти', 'Credits instead of subscriptions')}</dt><dd>${t('Виждате цената преди всяко видео, изображение и одит и после за какво са отишли кредитите. Собственикът може да сложи месечен таван.', 'You see the price before every video, picture and audit, and afterwards what the credits went on. The owner can set a monthly limit.')}</dd></div>
      <div><dt>${t('Собствени ключове', 'Your own keys')}</dt><dd>${t('В по-високите планове може да използвате и собствени ключове за AI.', 'In the higher plans you can also use your own AI keys.')}</dd></div>
      <div><dt>${t('Връзка с вашето AI приложение', 'A connection to your own AI app')}</dt><dd>${t('В по-високите планове работите с платформата и от Claude или ChatGPT, със същите права, които имате в нея.', 'In the higher plans you can also work with the platform from Claude or ChatGPT, with the same rights you have in it.')}</dd></div>
    </dl>
  </div>
</section>
${ending(tools, t('Вижте го с примерни данни', 'See it with sample data'), t('Демото отваря същата платформа веднага. За да я видите с вашите клиенти, заявете достъп.', 'The demo opens the same platform right away. To see it with your own clients, request access.'), next)}`;
  },
};
