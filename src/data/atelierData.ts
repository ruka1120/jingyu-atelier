import stillLifeFigs from '../assets/still_life_figs.jpg';
import stillLifeGlass from '../assets/still_life_glass.jpg';
import stillLifeTea from '../assets/still_life_tea.jpg';
import charcoalBust from '../assets/charcoal_bust.jpg';
import watercolorAlley from '../assets/watercolor_alley.jpg';
import pastelCafe from '../assets/pastel_cafe.jpg';

import detailCharcoalHatching from '../assets/detail_charcoal_hatching.jpg';
import detailStillLifeGlaze from '../assets/detail_still_life_glaze.jpg';
import detailAlleyReflection from '../assets/detail_alley_reflection.jpg';

export type PageRoute = 'home' | 'exhibitions' | 'atelier' | 'contact';

export interface Artwork {
  id: string;
  exhibitionId: string;
  title: string;
  englishTitle: string;
  medium: string;
  dimensions: string;
  year: string;
  studentName: string;
  studentContext: string;
  isAnonymous?: boolean;
  statement: string;
  teacherNote: string;
  image: string;
  aspect: 'landscape' | 'portrait';
  featuredOnHome?: boolean;
  detailPlate?: {
    image: string;
    caption: string;
    note: string;
  };
}

export interface Exhibition {
  id: string;
  termCode: string;
  periodZh: string;
  periodEn: string;
  title: string;
  englishTitle: string;
  mediumSummary: string;
  shortDesc: string;
  curatorialStatement: string;
  coverImage: string;
}

export interface ContactChannel {
  id: 'line' | 'instagram' | 'email';
  labelZh: string;
  labelEn: string;
  handle: string;
  description: string;
  href: string;
  actionLabel: string;
}

export const STUDIO_INFO = {
  nameZh: '靜隅畫室',
  nameEn: 'Jingyu Atelier',
  tagline: '成人古典與日常繪畫工作室 · 台北',
  heroKicker: 'ADULT FINE ART ATELIER · TAIPEI',
  heroHeadlineLine1: '讓成熟的目光，',
  heroHeadlineLine2: '在畫布上慢慢安頓。',
  heroDescription:
    '靜隅畫室專為成人學員設立，從古典寫實的光影觀察到水彩粉彩的日常紀錄，以沉靜的小班節奏，陪伴每一位學員找回專注觀看與表達的可能。',
  quote:
    '「畫畫從來不是天賦的競賽，而是成年人在繁忙生活之外，重新學會安靜觀看、與時間同處的一種方式。」',
  quoteAuthor: '林硯白｜靜隅畫室主持人',
  enrollmentInvite:
    '工作室採小班常態制，不定期開放新生與插班名額。若你在這批學員作品裡看見自己想靠近的光影或節奏，歡迎透過 LINE、Instagram 或 Email 與我們聯繫，洽詢近期時段與參觀安排。',
  address: '台北市大安區青田街 12 巷 9 號 2 樓',
  addressNote: '（示範地址，未來可於資料檔替換）',
  hours: '週三至週日 13:30 – 20:30（週一、二公休）',
  hoursNote: '工作室參觀與招生諮詢採事前預約制，以維持學員作畫的安靜氛圍。',
  transit: [
    '捷運古亭站 5 號出口，沿和平東路一段步行約 8 分鐘',
    '捷運大安森林公園站 2 號出口，步行約 10 分鐘',
  ],
};

export const TEACHER_PROFILE = {
  name: '林硯白',
  englishName: 'Lin Yen-Bai',
  role: '主持人／繪畫指導',
  portraitImage: stillLifeTea,
  portraitCaption: '工作室午後自然光靜物擺設｜油彩與日常器物研究',
  paragraphs: [
    '畢業於藝術學院繪畫組，後赴歐洲進行古典寫實油畫與素描材料研究。十餘年來長期專注於成人藝術教學，深信成年人擁有最豐富的生活感知與情緒層次，欠缺的往往只是不被催促的練習空間。',
    '在靜隅畫室，課堂不追求速成模板或討喜的可愛構圖，而是回歸最根本的「觀察」——看清楚光如何在陶器表面轉折、陰影裡藏著哪些冷暖層次、雨後的柏油路怎麼承接街燈的溫度。',
    '無論是從未拿過畫筆的零基礎學員，或希望重拾舊日興趣的創作者，我們都以一對一的個別對話陪伴前進，讓每幅畫都能誠實停留在屬於學員當下的生命狀態裡。',
  ],
  timeline: [
    { year: '2014', event: '畢業於美術學系西畫組，專研油畫材料與古典技法' },
    { year: '2017', event: '旅居歐洲參與學院派素描與靜物寫生駐地研習' },
    { year: '2020', event: '創立「靜隅畫室」，專注成人古典寫實與日常媒材教學' },
    { year: '2025–26', event: '定期策劃學員年度與季度線上線下展，累計陪伴逾百位成人學員' },
  ],
};

export const STUDIO_PILLARS = [
  {
    id: 'light',
    kicker: 'OBSERVING LIGHT',
    title: '觀察光影與質地',
    image: detailStillLifeGlaze,
    alt: '油畫局部細節：陶壺釉色與無花果光影筆觸',
    description:
      '從亞麻布、粗陶、玻璃與果實的表面開始，學習分辨受光、背光與反光的細微色階，讓靜物擁有安靜卻真實的重量。',
  },
  {
    id: 'daily',
    kicker: 'EVERYDAY IMPRESSIONS',
    title: '記錄日常的溫度',
    image: detailAlleyReflection,
    alt: '水彩局部細節：台北雨後老街窗光與濕潤倒影',
    description:
      '將水彩與軟粉彩帶入下班後的街角與晨間窗邊，以鬆弛卻有節奏的筆觸，留住成人生活裡容易被匆忙忽略的片刻。',
  },
  {
    id: 'structure',
    kicker: 'FORM & STRUCTURE',
    title: '建立紮實的結構',
    image: detailCharcoalHatching,
    alt: '炭筆素描局部細節：石膏像眉骨交叉排線與測量線',
    description:
      '透過炭筆與古典石膏像研究，理解比例、明暗交界線與體積轉折，為所有進階油畫、肖像與寫生建立從容的底氣。',
  },
];

export const EXHIBITIONS: Exhibition[] = [
  {
    id: 'autumn-2026',
    termCode: 'EXHIBITION 01',
    periodZh: '2026 秋季期展',
    periodEn: 'AUTUMN 2026',
    title: '《靜光與器物》',
    englishTitle: 'Still Light & Vessels',
    mediumSummary: '油畫靜物 · 古典寫實光影研究',
    shortDesc:
      '聚焦午後自然光落在陶器、玻璃、果實與亞麻布上的安靜變化，呈現學員在數週慢工疊色中建立的沉穩畫面。',
    curatorialStatement:
      '這一期的靜物主題，我們刻意放慢了每一張畫的完成速度。從打底、建立大塊明暗，到最後層層罩染出釉面與果皮的微光，成人學員在重複觀察中慢慢放下「必須立刻畫像」的焦慮，轉而傾聽光線與物件之間安靜的距離。',
    coverImage: stillLifeFigs,
  },
  {
    id: 'spring-2026',
    termCode: 'EXHIBITION 02',
    periodZh: '2026 春季期展',
    periodEn: 'SPRING 2026',
    title: '《雨後街角與晨光》',
    englishTitle: 'After Rain & Morning Light',
    mediumSummary: '水彩 · 軟粉彩 · 城市日常觀察',
    shortDesc:
      '走出畫桌，將目光投向台北老巷弄的鐵窗、雨夜咖啡館與清晨餐桌，練習在水份與粉彩顆粒間捕捉空氣感。',
    curatorialStatement:
      '台北的春天總帶著潮濕的空氣與柔散的日光。這兩件作品分別以透明水彩與軟粉彩完成——前者在紙面濕潤的瞬間留住雨後街燈的倒影，後者則以乾燥柔和的色粉堆疊出窗邊紗簾的暖意，展現日常題材特有的成熟詩意。',
    coverImage: watercolorAlley,
  },
  {
    id: 'archive-2025',
    termCode: 'EXHIBITION 03',
    periodZh: '2025 基礎研究特展',
    periodEn: 'ARCHIVE 2025',
    title: '《石膏與結構》',
    englishTitle: 'Plaster & Form',
    mediumSummary: '炭筆 · 白粉筆 · 學院素描研究',
    shortDesc:
      '回歸古典訓練的核心，以保留測量線的炭筆石膏像研究與局部排線細節，展現結構思維的成長軌跡。',
    curatorialStatement:
      '許多成人學員在剛踏入畫室時，最常問的是「我可以直接畫油畫嗎？」這幅耗時四週完成的炭筆石膏像，正是我們保留下來的誠實註解。那些留在紙邊淡淡的輔助線與反覆修飾的排線，記錄了一雙眼睛如何一步步理解立體與光影的秩序。',
    coverImage: charcoalBust,
  },
];

export const ARTWORKS: Artwork[] = [
  {
    id: 'figs-and-stoneware',
    exhibitionId: 'autumn-2026',
    title: '陶壺、無花果與石榴',
    englishTitle: 'Stoneware Pitcher, Figs & Pomegranate',
    medium: '亞麻布油畫（Oil on Linen）',
    dimensions: '41 × 53 cm（10F）',
    year: '2026',
    studentName: '陳宥安',
    studentContext: '建築設計師 · 入室第 14 個月',
    statement:
      '平日習慣處理精準的線條與圖面，一開始總想把亞麻布的皺褶畫得非常俐落。直到第三週老師要我退後三公尺看整張畫，我才第一次發現，原來稍微模糊的邊緣反而更接近真實的呼吸。',
    teacherNote:
      '宥安對器物的比例掌握很敏銳，這幅作品最動人的是後段罩染時放下了過度銳利的邊線，讓陶壺與無花果自然融進暖灰色的空間裡。',
    image: stillLifeFigs,
    aspect: 'landscape',
    featuredOnHome: true,
  },
  {
    id: 'amber-carafe-pears',
    exhibitionId: 'autumn-2026',
    title: '琥珀玻瓶與雙梨',
    englishTitle: 'Amber Carafe & Two Pears',
    medium: '亞麻布油畫（Oil on Linen）',
    dimensions: '45.5 × 38 cm（8F）',
    year: '2026',
    studentName: '匿名學員',
    studentContext: '金融業 · 入室第 9 個月',
    isAnonymous: true,
    statement:
      '一直以為玻璃最難畫的是反光，真正動筆才明白，玻璃其實沒有自己的顏色，它只是安靜映出背後的牆與光。畫完這張之後，我開始在通勤路上也會多看兩眼午後窗框的影子。',
    teacherNote:
      '透過克制的筆觸處理透光琥珀色，梨子與橄欖葉的冷暖對比恰到好處，是一幅十分耐看的古典靜物練習。',
    image: stillLifeGlass,
    aspect: 'portrait',
    featuredOnHome: true,
  },
  {
    id: 'teapot-and-notebook',
    exhibitionId: 'autumn-2026',
    title: '茶器與舊手帳',
    englishTitle: 'Clay Teapot & Leather Notebook',
    medium: '畫布油畫（Oil on Canvas）',
    dimensions: '38 × 45.5 cm（8F）',
    year: '2026',
    studentName: '周致遠',
    studentContext: '出版編輯 · 入室第 11 個月',
    statement:
      '我把平時隨身帶的舊筆記本一起放進靜物擺設裡。週末下午在畫室花三個小時只為了把青瓷杯上的開片光澤調準，那段完全不用回覆訊息的安靜，對我來說像一場深呼吸。',
    teacherNote:
      '深焙陶壺、青瓷與舊皮革三種截然不同的材質在同一塊柔和陰影下各安其位，充分展現致遠在肌理觀察上的耐心。',
    image: stillLifeTea,
    aspect: 'landscape',
    featuredOnHome: false,
  },
  {
    id: 'rainy-alley-light',
    exhibitionId: 'spring-2026',
    title: '雨後巷口的微光',
    englishTitle: 'After Rain in the Old Alley',
    medium: '透明水彩、阿詩棉紙（Watercolor on Cotton Paper）',
    dimensions: '38 × 51 cm',
    year: '2026',
    studentName: '蘇映彤',
    studentContext: '臨床心理師 · 入室第 8 個月',
    statement:
      '台北老巷子總是雜亂卻溫暖。我想記下下過大雨後，騎樓盆栽、鐵窗跟咖啡店黃燈同時映在地面的那個瞬間。水彩無法完全控制的特性，反而提醒我接受一點意外的美好。',
    teacherNote:
      '映彤大膽保留了紙面呼吸感與前景濕潤的倒影筆觸，複雜的建築細節沒有顯得擁擠，整條巷子的空氣彷彿剛下過一場清爽的雨。',
    image: watercolorAlley,
    aspect: 'landscape',
    featuredOnHome: true,
  },
  {
    id: 'morning-window-cafe',
    exhibitionId: 'spring-2026',
    title: '晨光裡的鐵窗與咖啡',
    englishTitle: 'Morning Window & Coffee',
    medium: '軟粉彩、色粉紙（Soft Pastel on Toned Paper）',
    dimensions: '50 × 38 cm',
    year: '2026',
    studentName: '林書瑜',
    studentContext: '文字工作者 · 入室第 7 個月',
    statement:
      '比起調色盤，我更喜歡軟粉彩直接用指腹揉進紙紋的感覺。那天早上在老咖啡館看見陽光穿過紗簾斜切在報紙上，突然很想把那個安靜的十分鐘保存下來。',
    teacherNote:
      '善用暖灰底紙作為中間調，讓亮處的紗簾與木桌反光顯得格外溫柔，是一幅非常誠實而成熟的日常寫生。',
    image: pastelCafe,
    aspect: 'portrait',
    featuredOnHome: false,
  },
  {
    id: 'plaster-bust-study',
    exhibitionId: 'archive-2025',
    title: '石膏像光影練習',
    englishTitle: 'Classical Bust Study in Charcoal',
    medium: '炭筆、白粉筆、暖色素描紙（Charcoal & Chalk on Laid Paper）',
    dimensions: '65 × 50 cm',
    year: '2025',
    studentName: '匿名學員',
    studentContext: '軟體工程師 · 入室第 6 個月',
    isAnonymous: true,
    statement:
      '原本擔心零基礎畫石膏像會很枯燥，但當鼻樑與眼窩的體積第一次從平面紙張裡浮出來的時候，心裡非常震撼。我請老師幫我保留旁邊的測量線，當作這段學習最真實的紀錄。',
    teacherNote:
      '沒有急著抹去輔助線，反而誠實展現了學院派從大形體推敲到細節排線的思維過程，明暗交界線的轉折尤其穩定。',
    image: charcoalBust,
    aspect: 'portrait',
    featuredOnHome: true,
    detailPlate: {
      image: detailCharcoalHatching,
      caption: '局部細節放大｜眉骨轉折、交叉排線與原始輔助線（DETAIL PLATE）',
      note: '保留暖色紙底作為中間灰階，亮部以白粉筆輕提，暗部則以不同方向的炭筆排線建立石膏溫潤而有空氣感的質感。',
    },
  },
];

export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    id: 'line',
    labelZh: 'LINE 官方帳號',
    labelEn: 'LINE OFFICIAL',
    handle: '@jingyu.atelier',
    description: '最快速的洽詢方式，歡迎詢問近期成人小班空缺與預約參觀時段。',
    href: 'https://line.me/R/ti/p/@jingyu.atelier',
    actionLabel: '開啟 LINE',
  },
  {
    id: 'instagram',
    labelZh: 'Instagram',
    labelEn: 'INSTAGRAM',
    handle: '@jingyu_atelier',
    description: '定期記錄課堂日常、新完成的學員畫作與季度展覽資訊。',
    href: 'https://instagram.com/jingyu_atelier',
    actionLabel: '前往 IG',
  },
  {
    id: 'email',
    labelZh: '電子郵件',
    labelEn: 'EMAIL',
    handle: 'hello@jingyu-atelier.tw',
    description: '適合詳細說明你的繪畫經驗、偏好的媒材或合作展覽邀約。',
    href: 'mailto:hello@jingyu-atelier.tw?subject=靜隅畫室%20成人繪畫洽詢',
    actionLabel: '寄出信件',
  },
];
