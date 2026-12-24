// 英語・中国語・韓国語ページの文章。
// 料金・教室・作品の内容は日本語ページ（public/*.html）に合わせている。日本語側を変えたら、ここも直す。

export type PageLang = 'en' | 'zh' | 'ko';

type Card = { title: string; text: string };
type Price = { name: string; note?: string; price: string };
type Room = { name: string; address: string; when: string; note: string; img: string; alt: string; map: string };

export type PageText = {
  htmlLang: string;
  fonts: string;
  title: string;
  description: string;
  school: string;
  skip: string;
  menu: string;
  nav: { lessons: string; access: string; online: string; works: string; about: string };
  line: string;
  hero: { h1: string; sub: string; text: string; trial: string; works: string; price: string; alt: string };
  stats: { label: string; value: string; sub: string }[];
  about: { eyebrow: string; h: string; ps: string[]; quote: string; after: string[]; name: string; cred: string; alt: string };
  points: { eyebrow: string; h: string; items: Card[] };
  first: { eyebrow: string; h: string; lead: string; steps: Card[]; note: string; alt: string };
  voices: { h: string; items: { tag: string; who: string; text: string }[]; note: string };
  fees: { eyebrow: string; h: string; lead: string; trial: string; monthly: string; trialItems: Price[]; monthlyItems: Price[]; note: string };
  access: { eyebrow: string; h: string; lead: string; map: string; rooms: Room[]; otherH: string; others: string[]; otherNote: string; partnerH: string; partners: string[]; partnerNote: string };
  online: { eyebrow: string; h: string; lead: string; items: Price[]; note: string };
  works: { eyebrow: string; h: string; lead: string; naming: string; namingText: string; namingItems: Price[]; otherH: string; otherItems: Price[]; notes: string[]; photos: { img: string; ar: number; cap: string }[]; insta: string };
  faq: { eyebrow: string; h: string; items: { q: string; a: string }[] };
  cta: { h: string; text: string };
  footer: { teacher: string; contact: string; lineLabel: string; instaClass: string; instaWorks: string; legal: string };
};

const mapUrl = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
const HAGA = '兵庫県宍粟市波賀町皆木443-1';
const YAMAZAKI = '兵庫県宍粟市山崎町青木717';
const HIMEJI = '兵庫県姫路市岡田333-1';

// 講師名は直筆の画像で見せる（title・description・alt は文字のまま）
const NAME = '<img class="fude fude-name" src="/assets/img/fude-namae-2.webp" width="108" height="26" alt="牛谷 日出心">';

export const pages: Record<PageLang, PageText> = {
  en: {
    htmlLang: 'en',
    fonts: 'family=Shippori+Mincho:wght@500;600;700&family=Zen+Kaku+Gothic+New:wght@400;500;700',
    title: 'Sayaka Calligraphy Class | Japanese Calligraphy Lessons in Himeji, Shiso & Online',
    description:
      'Japanese calligraphy lessons for children and adults at 11 classrooms in Hyogo and online, taught by Hideko Ushitani, 8th dan with 30 years of experience. Trial lessons from ¥1,000. Hand-brushed name certificates and artwork to order.',
    school: 'Sayaka Calligraphy Class',
    skip: 'Skip to content',
    menu: 'Menu',
    nav: { lessons: 'Lessons & Fees', access: 'Classrooms', online: 'Online', works: 'Order Calligraphy', about: 'Instructor' },
    line: 'Contact us on LINE',
    hero: {
      h1: 'Settle your writing,<br><em>settle your heart.</em>',
      sub: 'You don’t have to write well to start.<br>We look for what is good in your writing first.',
      text: '30 years of teaching, 8th dan in Nihon Shuji.<br>11 classrooms in Hyogo and online, for children and adults.',
      trial: 'See the trial lesson',
      works: 'Order calligraphy',
      price: '60-minute trial: <b>¥1,000</b> children / <b>¥1,500</b> adults',
      alt: 'Instructor Hideko Ushitani holding a brush',
    },
    stats: [
      { label: 'Rank', value: '8th dan', sub: 'Nihon Shuji Foundation' },
      { label: 'Teaching', value: '30+ years', sub: 'Licensed instructor' },
      { label: 'Classrooms', value: '11', sub: 'in Hyogo, plus online' },
      { label: 'Students', value: '1,000+', sub: 'from preschoolers to adults' },
    ],
    about: {
      eyebrow: 'Instructor',
      h: 'I was the child with<br><em>messy handwriting.</em>',
      ps: [
        'Hello, I’m Hideko Ushitani of Sayaka Calligraphy Class.',
        'When I was in elementary school, my report card said my handwriting was messy. I envied the classmates who wrote beautifully, so I asked my parents to let me take lessons, starting in fourth grade.',
      ],
      quote: '“So careful, and so beautiful.”',
      after: [
        'Those words made me so happy that I began writing carefully even in my everyday notebooks. Before I knew it, I had become a brighter person, too.',
        'I have now been teaching for 30 years, and that happiness is still where my teaching begins. Before I correct anything, I find what is good in your writing and tell you.',
      ],
      name: 'Hideko Ushitani',
      cred: '8th dan and licensed instructor, Nihon Shuji Foundation. As a calligraphy artist, she works under the name Eisuian Keishu.',
      alt: 'Portrait of Hideko Ushitani',
    },
    points: {
      eyebrow: 'How we teach',
      h: 'Five things we <em>care about</em>',
      items: [
        { title: 'Praise comes first', text: 'We point out what is good before what to fix. The joy of being praised turns into wanting to write more.' },
        { title: 'Play is part of learning', text: 'We include games that help handwriting improve, so children who find it hard to sit still can enjoy lessons too.' },
        { title: 'Left-handed is fine', text: 'You can keep writing with your left hand or try your right. We ask the student and the family what they would like.' },
        { title: 'Models made for you', text: 'Only brush pen, only ballpoint, only your own name: the instructor writes a model to suit you. (For students who are not Nihon Shuji members. Members practice with the monthly Nihon Shuji models.)' },
        { title: 'All the way to teaching', text: 'You can work toward ranks and qualifications through Nihon Shuji, with support right up to opening your own classroom.' },
      ],
    },
    first: {
      eyebrow: 'Trial lesson',
      h: 'The first thing you write is <em>your own name.</em>',
      lead: 'The instructor writes a model of your name. You place it beside you and take your time over one sheet. All you need to bring is your usual pencil case.',
      steps: [
        { title: 'Book on LINE', text: 'Add us as a friend and send “レッスン希望” (I’d like a lesson) with the classroom you prefer and, for children, their school year.' },
        { title: 'Say hello', text: 'We introduce ourselves and begin once everyone feels relaxed.' },
        { title: 'Holding the brush, basic strokes', text: 'We start gently, with posture and how to hold the brush.' },
        { title: 'Write your name', text: 'Look closely at the model and practice your own name.' },
      ],
      note: 'The content varies with age and goals. We recommend dark clothes or an apron. After the trial, we won’t pressure you to join.',
      alt: 'Calligraphy by students from first to fifth grade',
    },
    voices: {
      h: 'From our students',
      items: [
        { tag: 'Children', who: 'A parent', text: 'My child used to write small, faint characters and now writes big, powerful ones! People say how beautiful the writing has become, and my child’s expression has brightened. My child now takes on everything with confidence.' },
        { tag: 'Adults', who: 'A student', text: 'When I concentrate on writing, my doubts disappear and my mind feels clear. As my writing improved I became more confident in other things too, and I now enjoy going out with friends who share the same hobby.' },
      ],
      note: 'These are personal impressions.',
    },
    fees: {
      eyebrow: 'Fees',
      h: 'Lessons & fees',
      lead: 'If this is your first time, please start with a trial lesson.',
      trial: 'Trial lesson (60 min)',
      monthly: 'Monthly fee',
      trialItems: [
        { name: 'Children', note: 'Up to junior high school. No enrollment fee', price: '¥1,000' },
        { name: 'Adults', note: 'From high school age. No enrollment fee', price: '¥1,500' },
      ],
      monthlyItems: [
        { name: 'Children', note: 'Four 60-minute lessons a month', price: '¥3,500' },
        { name: 'Adults', note: 'Four 60-minute lessons a month. Brush, pen, brush pen or instructor training', price: '¥5,500' },
        { name: 'Himeji classroom', note: 'Three lessons a month', price: 'Children ¥3,500<br>Adults ¥4,500' },
      ],
      note: 'Joining Nihon Shuji, the organization that provides models and rank examinations, is optional. If you don’t join, you pay only the monthly fee. If you do, its enrollment and membership fees are separate; see the <a href="https://www.nihon-shuji.or.jp/admission/" target="_blank" rel="noopener">Nihon Shuji website</a> (Japanese). Supplies are available at the classroom.',
    },
    access: {
      eyebrow: 'Classrooms',
      h: '11 classrooms in Hyogo',
      lead: 'Three regular classrooms, plus others held from once a month and at partner facilities.',
      map: 'Open map',
      rooms: [
        { name: 'Haga (Shiso City)', address: `〒671-4216 ${HAGA}`, when: '<b>Every Wednesday</b><br>10:00–12:00 / 15:00–17:00', note: 'Upstairs on the 2nd floor. Chairs or floor seating. Parking for about 10 cars.', img: 'haga-building', alt: 'Haga classroom building with a red roof', map: mapUrl(HAGA) },
        { name: 'Yamazaki (Shiso City)', address: `〒671-2564 ${YAMAZAKI}`, when: '<b>Every Tuesday</b><br>From 16:00 preschool / 17:00 elementary / 18:00 junior high', note: 'On the grounds of Kuriyama Kasei Kogyosho. Chairs or floor seating. Parking for about 100 cars.', img: 'yamazaki-room', alt: 'Inside the Yamazaki classroom', map: mapUrl(YAMAZAKI) },
        { name: 'Hako Plus (Himeji City)', address: `〒670-0982 ${HIMEJI}`, when: '<b>Saturdays, three times a month</b><br>Children 10:00–11:00 / Adults 11:00–12:00', note: '10-minute walk from JR Tegarayama-Heiwakoen Station. Chairs. Parking for 9 cars.', img: 'haco-building', alt: 'Front of the Hako Plus building', map: mapUrl(HIMEJI) },
      ],
      otherH: 'Held from once a month',
      others: ['Shingu (Tatsuno City)', 'Kamikawa (Kanzaki District)', 'Monjuso (Fukusaki, Kanzaki District)', 'Mori Reform (Fukusaki, Kanzaki District)', 'Tatsuno and Akashi (private homes)'],
      otherNote: 'Please ask on LINE for the next date.',
      partnerH: 'Partner facilities',
      partners: ['Edic Kids Tegara (エディックきっず 手柄校)', 'Renes Hanakita (ルネス花北)'],
      partnerNote: 'Please apply directly to each facility.',
    },
    online: {
      eyebrow: 'Online',
      h: 'Learn at home, <em>online</em>',
      lead: 'One-to-one lessons use a LINE video call. Small-group lessons use Google Meet. We show each other our hands as we write. A smartphone and a stand are enough. Before a group lesson, we send the Meet link on LINE and walk you through joining.',
      items: [
        { name: 'Trial lesson', price: 'Children ¥1,000<br>Adults ¥1,500' },
        { name: 'One-to-one', note: 'LINE video call. 1 hour. ¥20,000 for four lessons a month', price: '¥5,500' },
        { name: 'Small group', note: 'Google Meet. Up to 5 people, four 60-minute lessons a month', price: '¥5,500' },
      ],
      note: 'Online lessons are held on weekdays. The fee includes video corrections: send a photo of your work on LINE and receive a video of the instructor correcting it.',
    },
    works: {
      eyebrow: 'Order calligraphy',
      h: 'Names and words,<br><em>brushed by hand</em>',
      lead: 'A baby’s name, words for someone dear, a nameplate for your home. Each piece is written by hand, one at a time, after hearing what it means to you.',
      naming: 'Name certificate (meimeisho)',
      namingText: 'A Japanese tradition: a newborn’s name written with a brush, together with the date of birth.',
      namingItems: [
        { name: 'Paper only', price: '¥5,500' },
        { name: 'Framed (A4)', price: '¥6,500' },
        { name: 'Canvas', price: '¥10,000' },
        { name: 'Acrylic (A4)', price: '¥15,000' },
      ],
      otherH: 'Artwork and commissions',
      otherItems: [
        { name: 'Small pieces', note: 'Postcard frames, mini shikishi boards', price: 'from ¥2,200' },
        { name: 'Framed pieces', note: 'For an entrance or living room', price: 'from ¥9,800' },
        { name: 'Large works', note: 'Large formats, hanging scrolls', price: 'from ¥30,000' },
        { name: 'House nameplates', price: 'from ¥10,000' },
        { name: 'Gift envelopes, place cards', note: 'Per 10 pieces', price: 'from ¥5,000' },
        { name: 'Banners', price: 'from ¥30,000' },
        { name: 'Signs, logos, custom work', price: 'Please ask' },
      ],
      notes: [
        'Prices include tax and shipping within Japan. Overseas shipping is charged at cost.',
        'Noshi and gift wrapping: ¥300. For gifts overseas, we can add the meaning of the words in English.',
        'Shipped within 2 weeks of ordering; nameplates in about 10 days. Dates for signs are arranged individually.',
        'Payment is by bank transfer. Name certificates are written exactly as you submit the details, so please check them carefully.',
      ],
      photos: [
        { img: 'name-canvas', ar: 1.672, cap: 'Name certificates on canvas' },
        { img: 'work-kansha', ar: 1.333, cap: 'Gratitude (感謝) and other pieces' },
        { img: 'work-en', ar: 1.5, cap: 'Words brushed by hand' },
      ],
      insta: 'See more works on Instagram',
    },
    faq: {
      eyebrow: 'FAQ',
      h: 'Common questions',
      items: [
        { q: 'Is it all right if I’m a complete beginner?', a: 'Yes. We begin with how to hold the brush and the basic strokes, using a model written to suit you.' },
        { q: 'Can I make up a lesson I missed?', a: 'We don’t move lessons to another day, but you can practice for two hours instead of one at a later lesson. Please let us know on LINE when you will be absent.' },
        { q: 'How do I pay the monthly fee?', a: 'In cash. Bank transfer is also possible if you prefer.' },
        { q: 'How do I pause or leave?', a: 'Please let us know on LINE at least one month in advance.' },
        { q: 'Can parents learn together with their children?', a: 'Yes, parents who practice can join at the same time. At the Himeji classroom, please ask us first. If you are not practicing, we ask that you drop off and pick up your child.' },
        { q: 'Can I return or exchange calligraphy I ordered?', a: 'Each piece is made for you, so we can’t accept returns or exchanges for personal reasons. If it arrives damaged or with a writing mistake, contact us on LINE within 7 days and we will rewrite it at our expense.' },
      ],
    },
    cta: { h: '“I just have a question”<br>is a good way to start.', text: 'Trial lessons, classroom visits and calligraphy orders are all handled on LINE.' },
    footer: {
      teacher: 'Instructor: Hideko Ushitani<br>8th dan, licensed instructor, Nihon Shuji Foundation<br>11 classrooms in Himeji, Shiso and elsewhere in Hyogo / Online',
      contact: 'Contact',
      lineLabel: 'LINE (questions and bookings)',
      instaClass: 'Instagram: class @sayakaclass0506',
      instaWorks: 'Instagram: works @keisyu.eisuian',
      legal: 'Legal notice (Japanese)',
    },
  },

  zh: {
    htmlLang: 'zh-Hans',
    fonts: 'family=Noto+Serif+SC:wght@500;600;700&family=Noto+Sans+SC:wght@400;500;700',
    title: '清枫书法教室｜日本兵库县姬路・宍粟及线上书法课，命名书与手写作品',
    description: '日本兵库县内11个教室及线上课程，儿童到成人均可学习。讲师牛谷日出心为日本习字八段，教龄30年。体验课儿童1,000日元、成人1,500日元。另承接命名书、门牌等手写作品。',
    school: '清枫书法教室',
    skip: '跳至正文',
    menu: '菜单',
    nav: { lessons: '课程与费用', access: '教室地点', online: '线上课程', works: '定制书法', about: '讲师介绍' },
    line: '通过LINE咨询',
    hero: {
      h1: '字端正了，<br><em>心也随之安定。</em>',
      sub: '不必一开始就写得好。<br>我们先从您字里的优点看起。',
      text: '教龄30年，日本习字八段。<br>兵库县内11个教室及线上课程，儿童到成人皆可学习。',
      trial: '了解体验课',
      works: '定制书法作品',
      price: '体验课60分钟：儿童<b>1,000日元</b>／成人<b>1,500日元</b>',
      alt: '手持毛笔的讲师牛谷日出心',
    },
    stats: [
      { label: '最高段位', value: '八段', sub: '日本习字教育财团' },
      { label: '教龄', value: '30年以上', sub: '持有教授资格' },
      { label: '教室', value: '11个', sub: '兵库县内＋线上' },
      { label: '学员', value: '1,000+', sub: '从幼儿到成人' },
    ],
    about: {
      eyebrow: '讲师介绍',
      h: '我曾是一个<br><em>字迹潦草的孩子。</em>',
      ps: [
        `您好，我是清枫（Sayaka）书法教室的${NAME}。`,
        '上小学时，我的成绩单上写着“字迹潦草”。看到写字好看的同学，我十分羡慕，便请父母让我从四年级开始学习书法。',
      ],
      quote: '“写得真认真，真漂亮。”',
      after: [
        '这句话让我非常高兴，从此连平时的练习本也认真书写。不知不觉间，性格也变得开朗了。',
        '如今我已任教30年，当年的那份喜悦，依然是我教学的起点。看学员的字时，我会先找出优点并告诉对方，然后再谈需要改进的地方。',
      ],
      name: NAME,
      cred: '日本习字教育财团八段，持有教授资格。以书法家身份创作时，使用“永翠庵 桂秀”之名。',
      alt: '讲师牛谷日出心',
    },
    points: {
      eyebrow: '教学方式',
      h: '我们<em>重视</em>的五件事',
      items: [
        { title: '先说优点', text: '先告诉您哪里写得好，再说哪里可以改进。被表扬的喜悦，会变成“还想再写”的动力。' },
        { title: '寓教于乐', text: '课程中加入有助于写字的游戏，坐不住的孩子也能乐在其中。' },
        { title: '左撇子也没关系', text: '可以继续用左手，也可以尝试右手。我们会听取本人和家长的意愿。' },
        { title: '为您书写专属范本', text: '只学软笔、只学圆珠笔、只想写好自己的名字，都可以。讲师会按您的需要书写范本。（适用于未加入日本习字的学员；会员使用日本习字每月的范本练习。）' },
        { title: '直至成为讲师', text: '可通过日本习字的检定考取段位和资格，我们也会支持您开办自己的教室。' },
      ],
    },
    first: {
      eyebrow: '体验课',
      h: '最先写的，是<em>您自己的名字</em>',
      lead: '讲师会为您书写名字的范本。把它放在旁边，慢慢写好一张。只需带上平时用的笔袋。',
      steps: [
        { title: '通过LINE预约', text: '添加好友后，发送“レッスン希望”（希望上课），并告知想去的教室；儿童请注明年级。' },
        { title: '互相认识', text: '先做自我介绍，放松下来后再开始。' },
        { title: '握笔与基本笔画', text: '从正确的坐姿和握笔方法开始，耐心讲解。' },
        { title: '写自己的名字', text: '仔细观察范本，练习书写自己的名字。' },
      ],
      note: '内容会因年龄和目的而有所不同。建议穿深色衣服或带围裙。体验后不会强行劝您入会。',
      alt: '一年级至五年级学员的书法作品',
    },
    voices: {
      h: '学员的声音',
      items: [
        { tag: '儿童', who: '家长', text: '原本写字又小又无力的孩子，现在能写出有力的大字了！周围的人都夸“字变漂亮了”，孩子的表情也开朗起来，做什么事都更有自信、更积极。' },
        { tag: '成人', who: '学员', text: '专心写字时，迷茫会消失，心情也变得舒畅。随着字的进步，我对其他事情也有了自信，还能和兴趣相同的伙伴一起外出，度过愉快的时光。' },
      ],
      note: '以上为个人感想。',
    },
    fees: {
      eyebrow: '费用',
      h: '课程与费用',
      lead: '初次学习的朋友，请先参加体验课。',
      trial: '体验课（60分钟）',
      monthly: '月费',
      trialItems: [
        { name: '儿童', note: '初中生及以下，无需入会费', price: '1,000日元' },
        { name: '成人', note: '高中生及以上，无需入会费', price: '1,500日元' },
      ],
      monthlyItems: [
        { name: '儿童', note: '每月4次，每次60分钟', price: '3,500日元' },
        { name: '成人', note: '每月4次，每次60分钟。毛笔、硬笔、软笔、讲师培养', price: '5,500日元' },
        { name: '姬路教室', note: '每月3次', price: '儿童 3,500日元<br>成人 4,500日元' },
      ],
      note: '是否加入日本习字（提供范本和检定的团体）由您自由决定。不加入时只需支付月费；加入时需另付入会费和会费，详情请见<a href="https://www.nihon-shuji.or.jp/admission/" target="_blank" rel="noopener">日本习字官网</a>（日语）。教室备有专用用具。',
    },
    access: {
      eyebrow: '教室',
      h: '兵库县内11个教室',
      lead: '3个固定教室，另有每月1次起的不定期教室和合作机构的教室。',
      map: '打开地图',
      rooms: [
        { name: '波贺教室（宍粟市）', address: `〒671-4216 ${HAGA}`, when: '<b>每周三</b><br>10:00–12:00／15:00–17:00', note: '教室在2楼。可选椅子或席地而坐。约10个停车位。', img: 'haga-building', alt: '红色屋顶的波贺教室', map: mapUrl(HAGA) },
        { name: '山崎教室（宍粟市）', address: `〒671-2564 ${YAMAZAKI}`, when: '<b>每周二</b><br>16:00起 幼儿／17:00起 小学生／18:00起 初中生', note: '位于栗山化成工业所院内。可选椅子或席地而坐。约100个停车位。', img: 'yamazaki-room', alt: '山崎教室内部', map: mapUrl(YAMAZAKI) },
        { name: 'Hako Plus教室（姬路市）', address: `〒670-0982 ${HIMEJI}`, when: '<b>每月3次，周六</b><br>儿童 10:00–11:00／成人 11:00–12:00', note: '从JR手柄山平和公园站步行10分钟。椅子座位。9个停车位。', img: 'haco-building', alt: 'Hako Plus正面', map: mapUrl(HIMEJI) },
      ],
      otherH: '不定期教室（每月1次起）',
      others: ['新宫教室（龙野市）', '神河教室（神崎郡）', '文殊庄教室（神崎郡福崎町）', 'Mori Reform教室（神崎郡福崎町）', '龙野教室、明石教室（私人住宅）'],
      otherNote: '下次开课日期请通过LINE咨询。',
      partnerH: '合作机构',
      partners: ['Edic Kids 手柄校（エディックきっず 手柄校）', 'Renes花北（ルネス花北）'],
      partnerNote: '请直接向各机构报名。',
    },
    online: {
      eyebrow: '线上课程',
      h: '在家也能学的<em>线上课程</em>',
      lead: '一对一课程使用LINE视频通话，小组课使用Google Meet。一边互相展示手部动作一边书写。只需一部手机和支架。小组课开始前，我们会通过LINE发送Meet链接，并说明加入方法。',
      items: [
        { name: '体验课', price: '儿童 1,000日元<br>成人 1,500日元' },
        { name: '一对一', note: 'LINE视频通话。每次1小时。每月4次为20,000日元', price: '5,500日元' },
        { name: '小组课', note: 'Google Meet。最多5人，每月4次，每次60分钟', price: '5,500日元' },
      ],
      note: '线上课程在平日开课。费用包含视频批改：把作品拍照通过LINE发送，您会收到讲师边批改边讲解的视频。',
    },
    works: {
      eyebrow: '定制书法',
      h: '名字与话语，<br><em>一笔一画亲手书写</em>',
      lead: '宝宝的名字、送给重要的人的话、家里的门牌。我们会先了解其中的心意，再逐件亲手书写。',
      naming: '命名书',
      namingText: '日本的传统习俗：用毛笔写下新生儿的名字和出生日期，作为纪念。',
      namingItems: [
        { name: '仅纸张', price: '5,500日元' },
        { name: '含画框（A4）', price: '6,500日元' },
        { name: '帆布画板', price: '10,000日元' },
        { name: '亚克力（A4）', price: '15,000日元' },
      ],
      otherH: '作品与定制',
      otherItems: [
        { name: '小型作品', note: '明信片画框、迷你色纸', price: '2,200日元起' },
        { name: '装框作品', note: '适合玄关或客厅', price: '9,800日元起' },
        { name: '大型作品', note: '大幅作品、挂轴', price: '30,000日元起' },
        { name: '门牌', price: '10,000日元起' },
        { name: '礼金袋、座位卡', note: '每10张', price: '5,000日元起' },
        { name: '横幅', price: '30,000日元起' },
        { name: '招牌、标志、其他定制', price: '请咨询' },
      ],
      notes: [
        '价格含税及日本国内运费。寄往海外的运费按实际费用收取。',
        '礼签和礼品包装为300日元。赠送海外亲友时，可附上文字含义的英文说明。',
        '下单后2周内寄出，门牌约10天。招牌等的日期另行告知。',
        '付款方式为银行转账。命名书将完全按照您提供的内容书写，请仔细核对。',
      ],
      photos: [
        { img: 'name-canvas', ar: 1.672, cap: '帆布命名书' },
        { img: 'work-kansha', ar: 1.333, cap: '“感谢”等作品' },
        { img: 'work-en', ar: 1.5, cap: '亲手书写的话语' },
      ],
      insta: '在Instagram查看更多作品',
    },
    faq: {
      eyebrow: '常见问题',
      h: '常见问题',
      items: [
        { q: '完全没有基础也可以吗？', a: '可以。讲师会为您书写合适的范本，从握笔方法和基本笔画开始。' },
        { q: '缺课可以补课吗？', a: '不能改到其他日期，但之后上课时，可以把1小时延长为2小时练习。请假请通过LINE联系。' },
        { q: '月费如何支付？', a: '请以现金支付。如有需要，也可以银行转账。' },
        { q: '停课或退会需要提前多久告知？', a: '请至少提前1个月通过LINE告知。' },
        { q: '家长可以和孩子一起学吗？', a: '可以，一起练习的家长可在同一时间上课。姬路教室请先咨询。不参加练习的家长，请负责接送孩子。' },
        { q: '定制的作品可以退换吗？', a: '作品均为逐件书写，因此不接受因个人原因的退换。如有破损或书写错误，请在收到后7天内通过LINE联系，我们将承担运费并重新书写。' },
      ],
    },
    cta: { h: '“只是想问一下”<br>也欢迎联系。', text: '体验课、教室参观和书法定制，都可以通过LINE咨询。' },
    footer: {
      teacher: `讲师：${NAME}<br>日本习字教育财团八段，持有教授资格<br>兵库县姬路市、宍粟市等11个教室／线上`,
      contact: '联系方式',
      lineLabel: 'LINE（咨询与预约）',
      instaClass: 'Instagram 教室 @sayakaclass0506',
      instaWorks: 'Instagram 作品 @keisyu.eisuian',
      legal: '特定商业交易法标示（日语）',
    },
  },

  ko: {
    htmlLang: 'ko',
    fonts: 'family=Noto+Serif+KR:wght@500;600;700&family=Noto+Sans+KR:wght@400;500;700',
    title: '사야카 서예교실 | 일본 효고현 히메지・시소・온라인 서예 수업, 명명서와 붓글씨 작품',
    description: '일본 효고현 내 11개 교실과 온라인에서 어린이부터 성인까지 배울 수 있는 서예교실입니다. 지도 경력 30년, 일본습자 8단 강사 우시타니 히데코. 체험 수업은 어린이 1,000엔, 성인 1,500엔. 명명서와 문패 등 붓글씨도 주문받습니다.',
    school: '사야카 서예교실',
    skip: '본문으로 이동',
    menu: '메뉴',
    nav: { lessons: '수업・요금', access: '교실 위치', online: '온라인', works: '붓글씨 주문', about: '강사 소개' },
    line: 'LINE으로 문의하기',
    hero: {
      h1: '글씨가 가지런해지면,<br><em>마음도 가지런해집니다.</em>',
      sub: '처음부터 잘 쓰지 않아도 괜찮습니다.<br>먼저 좋은 점부터 찾아 드립니다.',
      text: '지도 경력 30년, 일본습자 8단.<br>효고현 내 11개 교실과 온라인. 어린이부터 성인까지.',
      trial: '체험 수업 보기',
      works: '붓글씨 주문하기',
      price: '체험 60분: 어린이 <b>1,000엔</b> / 성인 <b>1,500엔</b>',
      alt: '붓을 든 강사 우시타니 히데코',
    },
    stats: [
      { label: '최고 단위', value: '8단', sub: '일본습자교육재단' },
      { label: '지도 경력', value: '30년 이상', sub: '교수 면허 취득' },
      { label: '교실', value: '11곳', sub: '효고현 내 + 온라인' },
      { label: '지도 인원', value: '1,000명+', sub: '유아부터 성인까지' },
    ],
    about: {
      eyebrow: '강사 소개',
      h: '저는<br><em>글씨가 거친 아이</em>였습니다.',
      ps: [
        '안녕하세요. 사야카 서예교실의 우시타니 히데코입니다.',
        '초등학생 때 통지표에 “글씨가 거칠다”고 적혀 있었습니다. 글씨를 잘 쓰는 친구들이 부러워 부모님께 부탁드렸고, 4학년 때부터 서예교실에 다니기 시작했습니다.',
      ],
      quote: '“정성스럽고 참 예쁘구나.”',
      after: [
        '그 한마디가 기뻐서 평소 쓰는 공책까지 정성껏 쓰게 되었고, 어느새 성격까지 밝아졌습니다.',
        '가르치는 일을 한 지 30년. 그때의 기쁨이 지금도 제 지도의 출발점입니다. 고칠 점보다 먼저 좋은 점을 찾아 말씀드립니다.',
      ],
      name: '우시타니 히데코',
      cred: '일본습자교육재단 8단, 교수 면허 취득. 서예가로 작품을 쓸 때는 ‘에이스이안 게이슈(永翠庵 桂秀)’라는 이름을 씁니다.',
      alt: '강사 우시타니 히데코',
    },
    points: {
      eyebrow: '지도 방식',
      h: '<em>소중히 여기는</em> 다섯 가지',
      items: [
        { title: '칭찬이 먼저입니다', text: '고칠 점보다 먼저 좋은 점을 말씀드립니다. 칭찬받는 기쁨이 “더 쓰고 싶다”는 마음으로 이어집니다.' },
        { title: '놀이를 곁들여 즐겁게', text: '글씨 실력에 도움이 되는 놀이를 함께하여, 가만히 있기 어려운 아이도 즐겁게 배울 수 있습니다.' },
        { title: '왼손잡이도 괜찮습니다', text: '왼손 그대로 배워도, 오른손에 도전해도 좋습니다. 본인과 보호자의 희망을 여쭙니다.' },
        { title: '나만의 글씨본', text: '붓펜만, 볼펜 글씨만, 내 이름만이라도 좋습니다. 강사가 희망에 맞춰 글씨본을 써 드립니다. (일본습자에 가입하지 않은 분 대상입니다. 회원은 매월 일본습자 글씨본으로 연습합니다.)' },
        { title: '강사가 되는 길까지', text: '일본습자 검정으로 단위와 자격에 도전할 수 있으며, 교실을 여는 것까지 도와드립니다.' },
      ],
    },
    first: {
      eyebrow: '체험 수업',
      h: '처음 쓰는 글씨는<br><em>내 이름</em>입니다',
      lead: '강사가 이름 글씨본을 써 드립니다. 그것을 옆에 두고 천천히 한 장을 써 봅니다. 준비물은 평소 쓰는 필통이면 충분합니다.',
      steps: [
        { title: 'LINE으로 예약', text: '친구 추가 후 “レッスン希望”(수업 희망)이라고 보내 주세요. 원하는 교실과, 어린이는 학년도 함께 적어 주세요.' },
        { title: '인사 나누기', text: '서로 자기소개를 하고, 긴장이 풀리면 시작합니다.' },
        { title: '붓 잡는 법과 기본 획', text: '바른 자세와 붓 잡는 법부터 차근차근 알려 드립니다.' },
        { title: '내 이름 써 보기', text: '글씨본을 잘 보면서 이름을 연습합니다.' },
      ],
      note: '나이와 목적에 따라 내용이 달라집니다. 어두운 색 옷이나 앞치마를 권합니다. 체험 후 무리하게 가입을 권하지 않습니다.',
      alt: '1학년부터 5학년까지의 서예 작품',
    },
    voices: {
      h: '학생들의 이야기',
      items: [
        { tag: '어린이', who: '보호자', text: '힘없이 작은 글씨를 쓰던 아이가 힘차고 큰 글씨를 쓰게 되었습니다! 주변에서도 “글씨가 예뻐졌네!”라고 칭찬받아 표정이 밝아졌습니다. 무슨 일이든 자신감을 가지고 적극적으로 하게 되었습니다.' },
        { tag: '성인', who: '학생', text: '집중해서 글씨를 쓰다 보면 고민이 사라지고 마음이 개운해집니다. 글씨가 늘면서 다른 일에도 자신감이 생겼고, 취미가 같은 동료들과 함께 외출하며 즐겁게 지내게 되었습니다.' },
      ],
      note: '개인의 소감입니다.',
    },
    fees: {
      eyebrow: '요금',
      h: '수업・요금',
      lead: '처음이신 분은 체험 수업부터 시작해 보세요.',
      trial: '체험 수업 (60분)',
      monthly: '월 수업료',
      trialItems: [
        { name: '어린이', note: '중학생까지. 입회금 없음', price: '1,000엔' },
        { name: '성인', note: '고등학생부터. 입회금 없음', price: '1,500엔' },
      ],
      monthlyItems: [
        { name: '어린이', note: '월 4회, 1회 60분', price: '3,500엔' },
        { name: '성인', note: '월 4회, 1회 60분. 붓글씨, 펜글씨, 붓펜, 강사 양성', price: '5,500엔' },
        { name: '히메지 교실', note: '월 3회', price: '어린이 3,500엔<br>성인 4,500엔' },
      ],
      note: '글씨본과 검정을 제공하는 단체인 일본습자 가입은 자유입니다. 가입하지 않으면 월 수업료만 듭니다. 가입 시에는 입회금과 회비가 별도이며, 자세한 내용은 <a href="https://www.nihon-shuji.or.jp/admission/" target="_blank" rel="noopener">일본습자 홈페이지</a>(일본어)를 확인해 주세요. 도구는 교실에 준비되어 있습니다.',
    },
    access: {
      eyebrow: '교실',
      h: '효고현 내 11개 교실',
      lead: '정기 교실 3곳과 월 1회부터 여는 비정기 교실, 제휴 시설 교실이 있습니다.',
      map: '지도 열기',
      rooms: [
        { name: '하가 교실 (시소시)', address: `〒671-4216 ${HAGA}`, when: '<b>매주 수요일</b><br>10:00–12:00 / 15:00–17:00', note: '2층에서 수업합니다. 의자 또는 바닥 좌석. 주차 약 10대.', img: 'haga-building', alt: '빨간 지붕의 하가 교실', map: mapUrl(HAGA) },
        { name: '야마자키 교실 (시소시)', address: `〒671-2564 ${YAMAZAKI}`, when: '<b>매주 화요일</b><br>16:00~ 유아 / 17:00~ 초등학생 / 18:00~ 중학생', note: '구리야마 화성공업소 부지 안. 의자 또는 바닥 좌석. 주차 약 100대.', img: 'yamazaki-room', alt: '야마자키 교실 내부', map: mapUrl(YAMAZAKI) },
        { name: '하코 플러스 교실 (히메지시)', address: `〒670-0982 ${HIMEJI}`, when: '<b>월 3회 토요일</b><br>어린이 10:00–11:00 / 성인 11:00–12:00', note: 'JR 데가라야마헤이와코엔역에서 도보 10분. 의자 좌석. 주차 9대.', img: 'haco-building', alt: '하코 플러스 건물 정면', map: mapUrl(HIMEJI) },
      ],
      otherH: '비정기 교실 (월 1회~)',
      others: ['신구 교실 (다쓰노시)', '가미카와 교실 (간자키군)', '몬주소 교실 (간자키군 후쿠사키초)', '모리 리폼 교실 (간자키군 후쿠사키초)', '다쓰노 교실・아카시 교실 (개인 주택)'],
      otherNote: '다음 수업일은 LINE으로 문의해 주세요.',
      partnerH: '제휴 시설',
      partners: ['에딕 키즈 데가라교 (エディックきっず 手柄校)', '르네스 하나키타 (ルネス花北)'],
      partnerNote: '신청은 각 시설에 문의해 주세요.',
    },
    online: {
      eyebrow: '온라인',
      h: '집에서 배우는 <em>온라인 수업</em>',
      lead: '1:1 수업은 LINE 영상 통화, 그룹 수업은 Google Meet으로 진행합니다. 서로의 손끝을 보여 주며 함께 씁니다. 스마트폰과 거치대만 있으면 됩니다. 그룹 수업 전에는 LINE으로 Meet 링크를 보내 드리고, 참여 방법도 안내합니다.',
      items: [
        { name: '체험 수업', price: '어린이 1,000엔<br>성인 1,500엔' },
        { name: '1:1 수업', note: 'LINE 영상 통화. 1회 1시간. 월 4회는 20,000엔', price: '5,500엔' },
        { name: '그룹 수업', note: 'Google Meet. 최대 5명, 월 4회, 1회 60분', price: '5,500엔' },
      ],
      note: '온라인 수업은 평일에 진행합니다. 요금에는 영상 첨삭이 포함됩니다. 작품 사진을 LINE으로 보내시면 강사가 첨삭하며 설명하는 영상을 보내 드립니다.',
    },
    works: {
      eyebrow: '붓글씨 주문',
      h: '이름과 말을,<br><em>한 장씩 손으로 씁니다</em>',
      lead: '아기의 이름, 소중한 분께 드리는 말, 우리 집 문패. 담긴 마음을 먼저 듣고 한 장씩 손으로 씁니다.',
      naming: '명명서 (命名書)',
      namingText: '갓 태어난 아기의 이름과 생년월일을 붓으로 써서 기념하는 일본의 전통입니다.',
      namingItems: [
        { name: '종이만', price: '5,500엔' },
        { name: '액자 포함 (A4)', price: '6,500엔' },
        { name: '캔버스', price: '10,000엔' },
        { name: '아크릴 (A4)', price: '15,000엔' },
      ],
      otherH: '작품과 맞춤 제작',
      otherItems: [
        { name: '작은 작품', note: '엽서 액자, 미니 색지', price: '2,200엔~' },
        { name: '액자 작품', note: '현관이나 거실에', price: '9,800엔~' },
        { name: '대형 작품', note: '큰 작품, 족자', price: '30,000엔~' },
        { name: '문패', price: '10,000엔~' },
        { name: '축의금 봉투, 좌석 카드', note: '10장 기준', price: '5,000엔~' },
        { name: '현수막', price: '30,000엔~' },
        { name: '간판, 로고, 기타 맞춤 제작', price: '문의' },
      ],
      notes: [
        '가격에는 세금과 일본 국내 배송비가 포함됩니다. 해외 배송비는 실비로 부담해 주세요.',
        '노시(선물 장식지)와 선물 포장은 300엔입니다. 해외 선물에는 글의 뜻을 영어로 함께 넣어 드릴 수 있습니다.',
        '주문 후 2주 이내에 발송하며, 문패는 약 10일입니다. 간판 등의 일정은 따로 안내해 드립니다.',
        '결제는 은행 송금입니다. 명명서는 보내 주신 내용 그대로 쓰므로 꼼꼼히 확인해 주세요.',
      ],
      photos: [
        { img: 'name-canvas', ar: 1.672, cap: '캔버스 명명서' },
        { img: 'work-kansha', ar: 1.333, cap: '‘감사(感謝)’ 등의 작품' },
        { img: 'work-en', ar: 1.5, cap: '손으로 쓴 말' },
      ],
      insta: 'Instagram에서 작품 더 보기',
    },
    faq: {
      eyebrow: '질문',
      h: '자주 묻는 질문',
      items: [
        { q: '완전 초보여도 괜찮나요?', a: '네. 강사가 맞춤 글씨본을 써 드리며, 붓 잡는 법과 기본 획부터 시작합니다.' },
        { q: '빠진 수업을 보충할 수 있나요?', a: '다른 날로 옮길 수는 없지만, 이후 수업에서 1시간 대신 2시간 연습하실 수 있습니다. 결석은 LINE으로 알려 주세요.' },
        { q: '월 수업료는 어떻게 내나요?', a: '현금으로 받고 있습니다. 원하시면 계좌 이체도 가능합니다.' },
        { q: '휴회나 탈퇴는 언제까지 알려야 하나요?', a: '1개월 이상 전에 LINE으로 알려 주세요.' },
        { q: '부모도 함께 배울 수 있나요?', a: '네. 함께 연습하시는 보호자는 같은 시간에 배우실 수 있습니다. 히메지 교실은 먼저 문의해 주세요. 연습하지 않으시는 경우에는 아이의 등하원을 부탁드립니다.' },
        { q: '주문한 작품을 반품하거나 교환할 수 있나요?', a: '한 장씩 써 드리는 작품이라 개인 사정에 의한 반품과 교환은 받지 않습니다. 파손이나 잘못 쓴 글자가 있으면 도착 후 7일 이내에 LINE으로 연락해 주세요. 배송비를 부담하여 다시 써 드립니다.' },
      ],
    },
    cta: { h: '“잠깐 물어보고 싶어요”<br>그것만으로도 괜찮습니다.', text: '체험 수업, 교실 견학, 붓글씨 주문 모두 LINE으로 문의하실 수 있습니다.' },
    footer: {
      teacher: '강사: 우시타니 히데코<br>일본습자교육재단 8단, 교수 면허<br>효고현 히메지시・시소시 등 11개 교실 / 온라인',
      contact: '문의',
      lineLabel: 'LINE (문의・예약)',
      instaClass: 'Instagram 교실 @sayakaclass0506',
      instaWorks: 'Instagram 작품 @keisyu.eisuian',
      legal: '특정상거래법에 따른 표기 (일본어)',
    },
  },
};
