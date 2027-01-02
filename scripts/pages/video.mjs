// /video/: Synema, the video studio. Only what the studio and the editor do today (the app's Guide is the measure).
import { ending, links } from './shell.mjs';

export default {
  slug: 'video',
  name: ['Видео студио', 'Video studio'],
  title: ['Видео студио с AI аватари и монтаж', 'Video studio with AI avatars and editing'],
  desc: [
    'Synema е видео студиото на Symbiosis OS: видеа с аватар, от описание или от ваши клипове, монтаж, надписи и връзка, която показва дали клиентът е гледал.',
    'The video studio of Symbiosis OS: videos with an avatar, from a description or your own clips, editing, captions and a link that shows if it was watched.',
  ],
  body(tools) {
    const { t, next } = tools;
    const item = (name, text) => `<div><dt>${name}</dt><dd>${text}</dd></div>`;
    const person = (file, w, h, name, role, text) => `
        <li><img src="/assets/img/persona-${file}.webp" alt="" width="${w}" height="${h}" loading="lazy"><div><h3>${name}</h3><p class="from">${role}</p><p>${text}</p></div></li>`;
    const frame = (ratio, css, eager) => `<li class="${css}"><div class="still"><img src="/assets/img/persona-anna.webp" alt="" width="800" height="533"${eager ? ' fetchpriority="high"' : ''}><p class="say"><span>${t('Клиентът пита', 'The client asks')}</span> <b>${t('за цената', 'about the price')}</b></p></div><span>${ratio}</span></li>`;

    return `
<section class="top">
  <div class="wrap two-col">
    <div>
      <h1>${t('Видео студио, свързано с клиентите ви', 'A video studio connected to your clients')}</h1>
      <p class="lead">${t('Synema е студиото в Symbiosis OS. В него правите видеото, монтирате го и го изпращате с връзка. Когато клиентът го изгледа, това се записва в неговия профил.', 'Synema is the studio inside Symbiosis OS. You make the video there, edit it and send it as a link. When the client watches it, that is written in their record.')}</p>
      <div class="cta">${links(tools).ask}${links(tools).demo}</div>
    </div>
    <figure class="ratios">
      <ul>${frame('16:9', 'flat', true)}${frame('1:1', 'even')}${frame('9:16', 'high')}</ul>
      <figcaption>${t('Един кадър в трите формата на редактора. Анна е създадена с AI.', 'One shot in the three formats of the editor. Anna is made with AI.')}</figcaption>
    </figure>
  </div>
</section>

<section class="flush">
  <div class="wrap">
    <h2>${t('Четири начина да започнете видео', 'Four ways to start a video')}</h2>
    <dl class="index">
      ${item(t('С аватар', 'With an avatar'), t('Пишете текста или AI го пише по данните за клиента. Аватарът го казва с гласа, който сте избрали.', 'You write the script, or AI writes it from the client’s details. The avatar says it in the voice you chose.'))}
      ${item(t('От описание', 'From a description'), t('Описвате сцената с думи. Може да изберете AI модела сами или да оставите платформата да предложи подходящ.', 'You describe the scene in words. Choose the AI model yourself, or let the platform suggest one that fits.'))}
      ${item(t('От снимка', 'From a photo'), t('Снимка на продукт или място става начален кадър на видеото. Това е включено в по-високите планове.', 'A photo of a product or a place becomes the first frame of the video. This is included in the higher plans.'))}
      ${item(t('От ваши клипове', 'From your own clips'), t('Качвате заснетото с телефон или камера и го монтирате в редактора.', 'You upload what you filmed with a phone or a camera and edit it in the editor.'))}
    </dl>
    <p class="note">${t('Цената в кредити се показва, преди да създадете видеото.', 'The price in credits is shown before you make the video.')}</p>
  </div>
</section>

<section class="flush">
  <div class="wrap two-col">
    <div>
      <h2>${t('Същото лице и същият глас във всяко видео', 'The same face and the same voice in every video')}</h2>
      <p class="lead">${t('Всеки аватар има име, външност, глас и характер. Пазите ги на едно място и ги избирате за клип, за цяла кампания или за лице на бранда.', 'Every avatar has a name, a look, a voice and a character. You keep them in one place and choose them for a clip, for a whole campaign or as the face of your brand.')}</p>
      <p class="lead">${t('Аватарът може да сте и вие. Лицето и гласът на истински човек се използват само след записано съгласие.', 'The avatar can also be you. The face and the voice of a real person are used only after their consent is recorded.')}</p>
      <p class="note">${t('Тези тримата са създадени с AI. Не са част от екипа ни и не са наши клиенти.', 'These three are made with AI. They are not on our team and they are not our clients.')}</p>
    </div>
    <ul class="cast">${person('anna', 800, 533, t('Анна', 'Anna'), t('B2B консултант', 'B2B consultant'), t('Топъл и спокоен глас за видеа, които обясняват услуга и отговарят на въпроси.', 'A warm, calm voice for videos that explain a service and answer questions.'))}${person('kaloyan', 800, 1200, t('Калоян', 'Kaloyan'), t('Технологичен предприемач', 'Tech founder'), t('Уверен и ясен. Подходящ за представяне на продукт и за лично видео до клиент.', 'Confident and clear. Right for showing a product and for a personal video to a client.'))}${person('katerina', 800, 1200, t('Катерина', 'Katerina'), t('Лайфстайл бранд', 'Lifestyle brand'), t('Жива и непринудена, за социалните мрежи и за реклами.', 'Lively and relaxed, for social media and ads.'))}
    </ul>
  </div>
</section>

<section class="flush">
  <div class="wrap two-col">
    <div>
      <h2>${t('Монтирате, като пишете какво искате', 'You edit by writing what you want')}</h2>
      <p class="lead">${t('Редакторът чете казаното във видеото. Бързият монтаж маха паузите, запълващите думи и неуспешните опити и слага надписи с една стъпка. След това поправяте каквото решите, на ръка или с изречение.', 'The editor reads what is said in the video. Quick edit removes pauses, filler words and failed takes and adds captions in one step. Then you correct whatever you like, by hand or with a sentence.')}</p>
    </div>
    <figure class="shot cut">
      <figcaption>${t('Примерен монтаж: интервю с клиент', 'Sample edit: an interview with a client')}</figcaption>
      <p class="words">${t('Преди да започнем,', 'Before we started,')} <s>${t('ъъъ,', 'um,')}</s> ${t('снимахме сами с телефона.', 'we filmed on our own with a phone.')} <s>${t('Сега имаме… сега…', 'Now we have… now…')}</s> ${t('Сега имаме нови кадри всеки месец.', 'Now we have new footage every month.')}</p>
      <ul class="tracks">
        <li><span>${t('Видео', 'Video')}</span><i class="gap" style="--a:0%;--b:34%"></i><i class="gap" style="--a:36%;--b:58%"></i><i class="gap" style="--a:60%;--b:100%"></i></li>
        <li><span>${t('Кадри отгоре', 'Shots on top')}</span><i class="over" style="--a:12%;--b:27%"></i><i class="over" style="--a:66%;--b:84%"></i></li>
        <li><span>${t('Надписи', 'Captions')}</span><i class="text" style="--a:0%;--b:100%"></i></li>
        <li><span>${t('Музика', 'Music')}</span><i class="tune" style="--a:0%;--b:100%"></i></li>
      </ul>
      <div class="chat"><p class="me">${t('Направи началото по-кратко и намали музиката, докато говоря.', 'Make the opening shorter and turn the music down while I speak.')}</p></div>
    </figure>
  </div>
  <div class="wrap">
    <dl class="index lower">
      ${item(t('Стил по образец', 'Style from a reference'), t('Посочвате видео, чийто монтаж ви харесва, и редакторът взема ритъма, надписите и преходите му. Може да запазите стила за целия екип.', 'You point to a video whose editing you like, and the editor takes its rhythm, captions and transitions. You can save the style for the whole team.'))}
      ${item(t('Графики в движение', 'Motion graphics'), t('Заглавия, числа и диаграми, които се движат. Избирате шаблон или описвате графиката, а тя излиза в цветовете на бранда ви.', 'Titles, numbers and charts that move. Pick a template or describe the graphic, and it comes out in the colors of your brand.'))}
      ${item(t('Лого, цветове и шрифтове', 'Logo, colors and fonts'), t('Задавате ги веднъж. Редакторът и новите видеа ги използват.', 'You set them once. The editor and your new videos use them.'))}
      ${item(t('Преглед от клиента', 'Review by the client'), t('Изпращате връзка и клиентът пише коментар на точния момент от видеото, без да прави профил.', 'You send a link and the client writes a comment on the exact moment of the video, without an account.'))}
      ${item(t('Готов файл', 'The finished file'), t('Сваляте видеото в 720p или 1080p или като проект за CapCut. Форматът е вертикален, квадратен или хоризонтален.', 'Download the video in 720p or 1080p, or as a CapCut project. The format is vertical, square or horizontal.'))}
    </dl>
  </div>
</section>

<section class="flush">
  <div class="wrap">
    <h2>${t('От бранда до подписа', 'From your brand to the signature')}</h2>
    <p class="lead">${t('Видеото е само едно звено. Така изглежда целият път, когато всичко е в една система.', 'The video is only one link in the chain. This is the whole way when everything is in one system.')}</p>
    <ol class="path">
      <li><h3>${t('Описвате бранда си', 'You describe your brand')}</h3><p>${t('Тон, аудитория, услуги, лого и цветове. Всичко, което създавате след това, тръгва оттук.', 'Tone, audience, services, logo and colors. Everything you make after that starts here.')}</p></li>
      <li><h3>${t('Избирате лице и материали', 'You choose a face and material')}</h3><p>${t('Аватар, ваши клипове, снимки и музика стоят в една библиотека.', 'Avatars, your clips, photos and music are in one library.')}</p></li>
      <li><h3>${t('Планирате кампанията', 'You plan the campaign')}</h3><p>${t('Задавате цел, дати и теми. AI предлага публикациите, а вие ги променяте.', 'You set a goal, dates and themes. AI suggests the posts, and you change them.')}</p></li>
      <li><h3>${t('Публикувате или изпращате', 'You publish or send')}</h3><p>${t('Видеото излиза в социалните мрежи по график или стига до един клиент с лична връзка.', 'The video goes out on social media on schedule, or reaches one client through a personal link.')}</p></li>
      <li><h3>${t('Виждате кой се интересува', 'You see who is interested')}</h3><p>${t('Гледанията, отворените оферти и имейлите са заедно в профила на клиента.', 'Views, opened proposals and emails are together in the client’s record.')}</p></li>
      <li><h3>${t('Довеждате сделката докрай', 'You take the deal to the end')}</h3><p>${t('Чатът към сделката предлага какво да напишете, кога да се обадите и какво да изпратите.', 'The chat next to the deal suggests what to write, when to call and what to send.')}</p></li>
    </ol>
  </div>
</section>

<section class="flush">
  <div class="wrap two-col">
    <div>
      <h2>${t('Знаете какво носи всяко видео', 'You know what every video brings')}</h2>
      <p class="lead">${t('Всяка споделена връзка показва дали видеото е отворено и дали е изгледано докрай. Отчетът по източници добавя новите клиенти и стойността на сделките им.', 'Every shared link shows whether the video was opened and whether it was watched to the end. The report by source adds the new clients and what their deals are worth.')}</p>
    </div>
    <figure class="shot">
      <figcaption>${t('Последно гледани видеа', 'Videos watched most recently')}</figcaption>
      <ul class="posts">
        <li><b>${t('Видео за Стоян', 'Video for Stoyan')}</b><span>${t('Велур ООД, понеделник, 11:02', 'Velur Ltd, Monday, 11:02')}</span><em>${t('Изгледано докрай', 'Watched to the end')}</em></li>
        <li><b>${t('Новият месечен пакет', 'The new monthly package')}</b><span>${t('Страница „Месечен пакет видеа“, неделя', 'Page “Monthly video package”, Sunday')}</span><em class="ai">${t('Отворено', 'Opened')}</em></li>
        <li><b>${t('Зад кадър на снимачен ден', 'Behind the scenes of a shoot day')}</b><span>${t('Споделена връзка, събота', 'Shared link, Saturday')}</span><em>${t('Изгледано докрай', 'Watched to the end')}</em></li>
      </ul>
      <p class="more">${t('Имената и данните са примерни.', 'The names and the data are examples.')}</p>
    </figure>
  </div>
</section>

<section class="flush">
  <div class="wrap">
    <h2>${t('За кого е', 'Who it is for')}</h2>
    <dl class="index">
      ${item(t('Маркетингови агенции', 'Marketing agencies'), t('Водите няколко клиента, които искат редовно видео, и за всеки пазите отделен стил.', 'You run several clients who want video regularly, and keep a separate style for each.'))}
      ${item(t('Консултанти и коучове', 'Consultants and coaches'), t('Познават ви по лицето и гласа. Записвате по-рядко, а публикувате редовно.', 'People know you by your face and voice. You record less often and still publish regularly.'))}
      ${item(t('B2B продажби', 'B2B sales'), t('Сделката трае месеци. Личното видео напомня за вас и показва кога е време за обаждане.', 'A deal takes months. A personal video reminds them of you and shows when it is time to call.'))}
      ${item(t('Малки и средни фирми', 'Small and medium businesses'), t('Нямате собствен екип за видео, но имате продукти и истории за показване.', 'You have no video team of your own, but you have products and stories to show.'))}
      ${item(t('Студиа за съдържание', 'Content studios'), t('Монтажът на повтарящите се клипове става по-бързо, а одобрението от клиента минава през една връзка.', 'Recurring clips take less time to edit, and the client’s approval goes through one link.'))}
    </dl>
  </div>
</section>
${ending(tools, t('Покажете ни клип и ще го монтираме заедно', 'Show us a clip and we will edit it together'), t('Заявете достъп и ще минем през студиото с ваш материал в разговор от 30 минути.', 'Request access, and we will go through the studio with your own footage in a 30-minute call.'), next)}`;
  },
};
