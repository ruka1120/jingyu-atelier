// ── 《遠方之後》After the Journey — 許湘鈴 作品圖檔 ──────────────────
import atjShoreOfLight from '../assets/after-the-journey/shore_of_light.jpg';
import atjUnreachedHorizon from '../assets/after-the-journey/unreached_horizon.jpg';
import atjValleyWind from '../assets/after-the-journey/valley_wind.jpg';
import atjWalkingTogether from '../assets/after-the-journey/walking_together.jpg';
import atjTarokoGorge from '../assets/after-the-journey/taroko_gorge.jpg';
import atjTarokoComposition from '../assets/after-the-journey/taroko_composition.jpg';
import atjIndustrialCity from '../assets/after-the-journey/industrial_city.jpg';
import atjCityBecomingLight from '../assets/after-the-journey/city_becoming_light.jpg';
import atjImpressionParis from '../assets/after-the-journey/impression_paris.jpg';
import atjAuversChurch from '../assets/after-the-journey/auvers_church.jpg';
import atjWetlandReeds from '../assets/after-the-journey/wetland_reeds.jpg';
import atjBlueTerraces from '../assets/after-the-journey/blue_terraces.jpg';
import atjGlimmer from '../assets/after-the-journey/glimmer.jpg';

// ── 畫室常態示範展廳圖檔 ───────────────────────────────────────────
import stillLifeFigs from '../assets/still_life_figs.jpg';
import stillLifeGlass from '../assets/still_life_glass.jpg';
import stillLifeTea from '../assets/still_life_tea.jpg';
import charcoalBust from '../assets/charcoal_bust.jpg';
import watercolorAlley from '../assets/watercolor_alley.jpg';
import pastelCafe from '../assets/pastel_cafe.jpg';

import hostPortrait from '../assets/host_portrait.jpg';
import detailCharcoalHatching from '../assets/detail_charcoal_hatching.jpg';
import detailStillLifeGlaze from '../assets/detail_still_life_glaze.jpg';
import detailAlleyReflection from '../assets/detail_alley_reflection.jpg';

export type PageRoute = 'home' | 'exhibitions' | 'students' | 'atelier' | 'contact';

export interface Artwork {
  id: string;
  exhibitionId: string;
  seriesId?: string;
  title: string;
  subtitleZh?: string;
  englishTitle: string;
  medium?: string;
  dimensions?: string;
  year: string;
  studentName: string;
  studentContext: string;
  isAnonymous?: boolean;
  statement?: string;
  teacherNote?: string;
  image: string;
  aspect: 'landscape' | 'portrait' | 'square' | 'panoramic';
  featuredOnHome?: boolean;
  detailPlate?: {
    image: string;
    caption: string;
    note: string;
  };
}

export interface ExhibitionSeries {
  id: string;
  title: string;
  englishTitle: string;
  description: string;
}

export interface ExhibitionMeta {
  dates: string;
  venue: string;
  address: string;
  hours: string;
  artists: string;
  note?: string;
}

export interface Exhibition {
  id: string;
  category: 'exhibition' | 'student';
  termCode: string;
  periodZh: string;
  periodEn: string;
  title: string;
  englishTitle: string;
  mediumSummary: string;
  shortDesc: string;
  curatorialStatement: string;
  coverImage: string;
  meta?: ExhibitionMeta;
  series?: ExhibitionSeries[];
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
  nameZh: '三木目畫室',
  nameEn: 'Hsiang Atelier',
  tagline: '成人古典與日常繪畫工作室 · 台北',
  heroKicker: 'FEATURED EXHIBITION · AFTER THE JOURNEY',
  heroHeadlineLine1: '讓成熟的目光，',
  heroHeadlineLine2: '在畫布上慢慢安頓。',
  heroDescription:
    '三木目畫室專為成人學員設立，從古典寫實的光影觀察到旅行與日常的內在風景，以沉靜的小班節奏，陪伴每一位學員找回專注觀看與表達的可能。',
  quote:
    '「畫畫從來不是天賦的競賽，而是成年人在繁忙生活之外，重新學會安靜觀看、與時間同處的一種方式。」',
  quoteAuthor: '許湘鈴｜三木目畫室主持人',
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
  name: '許湘鈴',
  englishName: 'Hsu Hsiang Ling',
  role: '主持人／繪畫指導',
  portraitImage: hostPortrait,
  portraitCaption: '許湘鈴 Hsu Hsiang Ling｜三木目畫室主持人',
  paragraphs: [
    '自國立清華大學工程與系統科學系跨足藝術創作，並於國立台灣藝術大學美術系研究所深造，現亦擔任臺大綠野社社團指導老師，長期專注於油畫與繪畫創作及教學。',
    '在三木目畫室，課堂不追求速成模板或討喜的可愛構圖，而是回歸最根本的「觀察」——將日常、光影與旅途記憶沉澱在畫布上，陪每位成人學員以安靜而誠實的節奏建立屬於自己的觀看方式。',
  ],
  education: [
    '國立台灣藝術大學美術系研究所',
    '國立清華大學工程與系統科學系',
    '臺大綠野社 社團指導老師',
  ],
  exhibitions: [
    { year: '2026', event: '交匯之際－台灣及國際藝術家聯展，外琨塔藝術中心' },
    { year: '2026', event: '《遠方之後》繪畫創作聯展，外琨塔藝術中心' },
    { year: '2025', event: '《隱域－風景之外》油畫聯展，中正紀念堂' },
    { year: '2025', event: '《大稻埕之星》油畫聯展，頃刻咖啡' },
    { year: '2025', event: '《一沙一世界》個展，露特西亞咖啡傳藝店' },
    { year: '2024', event: '《繪畫作為我與世界的距離》個展，元山美學' },
    { year: '2024', event: '台大醫學院藝術季《韶光》，台大醫學院' },
    { year: '2023', event: '春展、夏展《身體》，元山美學' },
    { year: '2020–2023', event: '油畫個展，高雄市，烘豆房民族中正店' },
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
    id: 'after-the-journey-2026',
    category: 'exhibition',
    termCode: 'FEATURED EXHIBITION',
    periodZh: '2026 繪畫創作聯展',
    periodEn: 'AFTER THE JOURNEY · 2026',
    title: '《遠方之後》',
    englishTitle: 'After the Journey',
    mediumSummary: '許湘鈴 × 高國誌 繪畫創作聯展 · 許湘鈴作品選輯',
    shortDesc:
      '「遠方」對兩位創作者而言，既是踏上的旅途，也是心底的回聲。收錄許湘鈴「路&燈」、「城市」與「旅行經驗」三大系列共 13 件作品。',
    curatorialStatement:
      '「遠方之後」以旅行與日常為出發點，將過去的移動經驗與生活片段，經過時間的沉澱，轉化為可被停留與凝視的存在，呈現在繪畫創作中。此次許湘鈴作品分為三個部分：路&燈系列、時空與建築交織的城市系列，以及旅行經驗。',
    coverImage: atjShoreOfLight,
    meta: {
      dates: '2026年 4月17日（五）至 5月9日（六）',
      venue: '外琨塔 Vaikuntha 藝術中心',
      address: '台北市龍江路 71 巷 14 號',
      hours: '11:00 – 18:00（週一、二公休，週日至 17:00）',
      artists: '許湘鈴、高國誌 繪畫創作聯展',
      note: '目前線上展廳收錄雲端資料夾提供之許湘鈴 13 件高解析作品圖檔；另 PDF 導覽中收錄之《自由球前的對峙》、《光的方向》與《太魯閣系列》夜色幅，待補齊獨立圖檔後上架。',
    },
    series: [
      {
        id: 'road-and-light',
        title: '路&燈系列',
        englishTitle: 'ROAD & LIGHT',
        description:
          '在作品中，「路」不一定是指真實的道路，它更像是一種媒介——一種存在於「我」與「所凝視的對象」之間的心靈路徑：從光之彼岸中遠方的孤島，風從山谷來中：山谷與我之間的道路連結，太魯閣峽谷中切割岩石的河流……它們都像是一條無形的路。讓我得以在距離中靠近，也能在靠近中遠望。',
      },
      {
        id: 'city-architecture',
        title: '時空與建築交織的城市系列',
        englishTitle: 'CITY: SPACE & ARCHITECTURE',
        description:
          '城市系列的創作源起於創作者以家鄉高雄為發想題材，並延伸至所經歷過的城市。離開高雄、來到台北之後，與家鄉拉開的距離反而讓人更看見工業遺構與生活交織的日常景象——煙囪、管線與廠房結構成為時間停留的痕跡，與個人經驗在畫面中彼此交織。',
      },
      {
        id: 'travel-experience',
        title: '旅行經驗',
        englishTitle: 'TRAVEL REFLECTIONS',
        description:
          '回歸本次展覽的主題「遠方之後」，「遠方」既是踏上的旅途，也是心底的回聲。當走入陌生的城市與風景，在觀察與行走之間，悄然與世界展開對話。這些經驗沉澱於作品之中——既是對內在的探尋，也是對記憶的翻閱；在層層堆疊之中，梳理情感，並重塑心中的風景。',
      },
    ],
  },
  {
    id: 'autumn-2026',
    category: 'student',
    termCode: 'STUDENT SHOWCASE 01',
    periodZh: '2026 秋季期展（示範）',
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
    category: 'student',
    termCode: 'STUDENT SHOWCASE 02',
    periodZh: '2026 春季期展（示範）',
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
    category: 'student',
    termCode: 'STUDENT SHOWCASE 03',
    periodZh: '2025 基礎研究特展（示範）',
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
  // ── 《遠方之後》：路&燈系列 ────────────────────────────────────────
  {
    id: 'atj-shore-of-light',
    exhibitionId: 'after-the-journey-2026',
    seriesId: 'road-and-light',
    title: '光之彼岸',
    englishTitle: 'Shore of Light',
    year: '2026',
    studentName: '許湘鈴',
    studentContext: '《遠方之後》聯展 · 路&燈系列',
    statement:
      '聖米歇爾山靜立於潮間帶，第一次看見它時，我心想——這是多麼夢幻而崇高的一座孤島。那種崇高而夢幻的孤絕感，喚起了我腦海中卡夫卡筆下的《城堡》。\n「橋」、「孤島」、「城堡」交織成畫面的意象，而我將倒影化作一座無形的橋，那是存在「此岸」與「彼岸」之間——既虛幻又真實的距離。\n這件作品雖然我放在「路&燈系列」，但同時也存在著我對古老城堡的想像。透過倒影的延伸，我試著捕捉旅客（我）與歷史交會時產生的共鳴，呈現出一個在現實之外，更屬於內心深處的夢幻空間。',
    image: atjShoreOfLight,
    aspect: 'square',
  },
  {
    id: 'atj-unreached-horizon',
    exhibitionId: 'after-the-journey-2026',
    seriesId: 'road-and-light',
    title: '未至之境',
    englishTitle: 'Unreached Horizon',
    year: '2026',
    studentName: '許湘鈴',
    studentContext: '《遠方之後》聯展 · 路&燈系列',
    statement:
      '靈感來自一段在勻淨湖的旅行，在苗栗三義的道路上，反覆繞行於相同道路，視覺在腦海中不斷回放，回來後發展成此系列。透過畫面強烈對比，前方籠罩幽暗薄霧，天空卻明亮泛白，形成光影衝突。我試著表現一種不安與孤寂的狀態，如置身未知之地。光線被置於畫面下方，既貼近觀者又指向遠方；遠處一盞未點亮的路燈靜默存在，引導觀者走入孤寂的畫面之中。',
    image: atjUnreachedHorizon,
    aspect: 'landscape',
    featuredOnHome: true,
  },
  {
    id: 'atj-valley-wind',
    exhibitionId: 'after-the-journey-2026',
    seriesId: 'road-and-light',
    title: '風從山谷吹來',
    englishTitle: 'Wind from the Valley',
    year: '2026',
    studentName: '許湘鈴',
    studentContext: '《遠方之後》聯展 · 路&燈系列',
    statement:
      '定山溪大橋是連結札幌與山谷溫泉區的通道。我站在北海道定山溪大橋上，冷冽的寒風從山谷吹來，秋天將盡、冬天欲來，眼前的山，被午後的光染成赭紅與灰藍，一切彷彿靜止，卻又在流動。',
    image: atjValleyWind,
    aspect: 'landscape',
  },
  {
    id: 'atj-walking-together',
    exhibitionId: 'after-the-journey-2026',
    seriesId: 'road-and-light',
    title: '一起散步',
    englishTitle: 'Walking Together',
    year: '2026',
    studentName: '許湘鈴',
    studentContext: '《遠方之後》聯展 · 路&燈系列',
    statement:
      '畫面來自於騎行河堤時的觀察經驗。牽著寵物散步的人們，如同一幀幀閃過的畫面，雖然轉瞬即逝，卻在記憶中反覆浮現，構成日常的流動片段。\n日落餘暉與路燈初亮交替的時刻，天空瀰漫著柔和的紫粉色調；當路燈逐漸取代自然的餘光，世界的輪廓也隨之變得模糊而柔軟。這種介於明與暗之間的狀態，是我眼中河濱最具詩意的片刻，而這些瞬間的切片，也在腦海中慢慢沉澱，成為留存於記憶裡的影像。',
    image: atjWalkingTogether,
    aspect: 'landscape',
    featuredOnHome: true,
  },
  {
    id: 'atj-taroko-gorge',
    exhibitionId: 'after-the-journey-2026',
    seriesId: 'road-and-light',
    title: '太魯閣系列（峽谷）',
    englishTitle: 'Taroko Series — Gorge',
    year: '2026',
    studentName: '許湘鈴',
    studentContext: '《遠方之後》聯展 · 路&燈系列',
    statement:
      '這組作品源於太魯閣國家公園的景象記憶。地震與封閉之後，曾經可抵達的風景逐漸成為無法回返的存在。過去行走其間的經驗——岩壁與溪流的變化、耳邊偶爾傳來的落石聲、夜晚將車停在山谷中步行前行的片刻、空谷回音與滿天星光——都沉澱為記憶的一部分，成為創作的起點。\n在畫面中，我不再追求具體再現，而是透過簡化的結構與色塊，重新組織對空間的感受。三件作品分別在媒材、肌理與形式上進行不同的嘗試，使風景從外在景觀轉化為內在經驗。對我而言，這組作品既是對消逝景觀的回望，也是與過去重新連結的一種方式。',
    image: atjTarokoGorge,
    aspect: 'portrait',
  },
  {
    id: 'atj-taroko-composition',
    exhibitionId: 'after-the-journey-2026',
    seriesId: 'road-and-light',
    title: '太魯閣系列（構成）',
    englishTitle: 'Taroko Series — Composition',
    year: '2026',
    studentName: '許湘鈴',
    studentContext: '《遠方之後》聯展 · 路&燈系列',
    statement:
      '這組作品源於太魯閣國家公園的景象記憶。地震與封閉之後，曾經可抵達的風景逐漸成為無法回返的存在。過去行走其間的經驗——岩壁與溪流的變化、耳邊偶爾傳來的落石聲、夜晚將車停在山谷中步行前行的片刻、空谷回音與滿天星光——都沉澱為記憶的一部分，成為創作的起點。\n在畫面中，我不再追求具體再現，而是透過簡化的結構與色塊，重新組織對空間的感受。三件作品分別在媒材、肌理與形式上進行不同的嘗試，使風景從外在景觀轉化為內在經驗。',
    image: atjTarokoComposition,
    aspect: 'portrait',
  },

  // ── 《遠方之後》：時空與建築交織的城市系列 ─────────────────────────
  {
    id: 'atj-industrial-city',
    exhibitionId: 'after-the-journey-2026',
    seriesId: 'city-architecture',
    title: '工業城市',
    englishTitle: 'Industrial City',
    year: '2026',
    studentName: '許湘鈴',
    studentContext: '《遠方之後》聯展 · 城市系列',
    statement:
      '過去曾有一年的時間，我每週數天搭捷運往返楠梓。這是一個工廠密佈的區域，窗外除了無數煙囪與石化槽，工業區中同時也存在著居民的生活空間，兩者在同一場域中並置。在一次又一次的往返中，這樣的景象逐漸在腦海中重疊累積。隨著石化產業遷移，部分廠區留下了未被完全清除的結構與遺跡。這些失去功能的工業構件，成為時間停留的痕跡，也轉化為畫面中的物件，當代城市的樣貌。\n創作上，我以層層堆疊的方式，將記憶中的視覺影像反覆疊加於畫面之中。煙囪與工業建築被簡化為幾何造型，透過重複與排列，將鋼筋水泥的結構抽象化，強調線條與體塊之間的碰撞與對比，並營造出粗糙且帶有顆粒感的質地。在這樣的畫面中，工業的運作、遺留下的結構，以及居住的氣息彼此交織。',
    image: atjIndustrialCity,
    aspect: 'square',
    featuredOnHome: true,
  },
  {
    id: 'atj-city-becoming-light',
    exhibitionId: 'after-the-journey-2026',
    seriesId: 'city-architecture',
    title: '城市逐漸變成光',
    subtitleZh: '記憶的工業視窗',
    englishTitle: 'The City Gradually Turns into Light',
    year: '2026',
    studentName: '許湘鈴',
    studentContext: '《遠方之後》聯展 · 城市系列',
    statement:
      '作品中的白色框架在畫面中佔據了視覺的核心，源自我在高雄居住時所見的中石化廠房遺址。這些曾支撐城市工業發展的結構，在功能消失之後，轉化為承載時間與記憶的殘影，如同一扇被留下的「視窗」。城市不止被工業區圍繞，住宅區也充滿了工業遺留的痕跡。\n我以白色、藍與灰作為主要色調，在層層堆疊的住宅區建築之中開出一條通往天空的視徑。視線穿越舊有結構，延伸至遠方的藍天。在幾何化的都市空間裡，尋找一種片刻的安靜，也是一種對自由與開闊的想像。',
    image: atjCityBecomingLight,
    aspect: 'portrait',
  },
  {
    id: 'atj-impression-paris',
    exhibitionId: 'after-the-journey-2026',
    seriesId: 'city-architecture',
    title: '印象巴黎',
    englishTitle: 'Impression of Paris',
    year: '2026',
    studentName: '許湘鈴',
    studentContext: '《遠方之後》聯展 · 城市系列',
    statement:
      '在巴黎旅遊的三週裡，藍色屋頂與暖黃牆面交織的景象在視線中反覆出現。除了鮮明的建築語彙，那些出現於屋頂的大大小小煙囪更令我著迷。它們曾是日常生活中溫度的象徵，如今靜默佇立於屋脊之上，成為見證城市變遷的老物件。\n在創作中，我將複雜的建築解構成簡潔的幾何色塊，使煙囪的輪廓化為牆面與屋簷間律動的節奏。遠方隱約浮現的艾菲爾鐵塔，與這些失能的煙囪遙相對望，構築出一種既熟悉卻又帶有距離的空間感。這些隨著時間推移遺留下的結構，不止是城市的歷史刻痕，也是個人情感的承載點，使畫面呈現一場介於現實與記憶之間的回憶……',
    image: atjImpressionParis,
    aspect: 'portrait',
    featuredOnHome: true,
  },
  {
    id: 'atj-auvers-church',
    exhibitionId: 'after-the-journey-2026',
    seriesId: 'city-architecture',
    title: '奧維教堂',
    englishTitle: 'The Church at Auvers',
    year: '2026',
    studentName: '許湘鈴',
    studentContext: '《遠方之後》聯展 · 城市系列',
    statement:
      '奧維小鎮——梵谷生命最後的地方。沿著梵谷曾走過的小路慢慢尋訪，找尋那些曾出現在畫作裡的場景，最終我在奧維教堂前駐足。眼前的景象，正是幾天前在奧塞美術館看到的，梵谷筆下的那個角度：一百多年前的梵谷就站在此處……',
    image: atjAuversChurch,
    aspect: 'portrait',
  },

  // ── 《遠方之後》：旅行經驗 ─────────────────────────────────────────
  {
    id: 'atj-wetland-reeds',
    exhibitionId: 'after-the-journey-2026',
    seriesId: 'travel-experience',
    title: '溼地上的蘆葦',
    englishTitle: 'Reeds on the Wetland',
    year: '2026',
    studentName: '許湘鈴',
    studentContext: '《遠方之後》聯展 · 旅行經驗',
    statement: '收錄於《遠方之後》展覽「旅行經驗」單元。',
    image: atjWetlandReeds,
    aspect: 'landscape',
  },
  {
    id: 'atj-blue-terraces',
    exhibitionId: 'after-the-journey-2026',
    seriesId: 'travel-experience',
    title: '藍色梯田',
    englishTitle: 'Blue Terraces',
    year: '2026',
    studentName: '許湘鈴',
    studentContext: '《遠方之後》聯展 · 旅行經驗',
    statement: '收錄於《遠方之後》展覽「旅行經驗」單元。',
    image: atjBlueTerraces,
    aspect: 'landscape',
  },
  {
    id: 'atj-glimmer',
    exhibitionId: 'after-the-journey-2026',
    seriesId: 'travel-experience',
    title: '微光',
    englishTitle: 'Glimmer',
    year: '2026',
    studentName: '許湘鈴',
    studentContext: '《遠方之後》聯展 · 旅行經驗',
    statement: '收錄於《遠方之後》展覽「旅行經驗」單元。',
    image: atjGlimmer,
    aspect: 'panoramic',
  },

  // ── 畫室示範展廳作品 ───────────────────────────────────────────────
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
    handle: '@Hsiang.atelier',
    description: '最快速的洽詢方式，歡迎詢問近期成人小班空缺與預約參觀時段。',
    href: 'https://line.me/R/ti/p/@Hsiang.atelier',
    actionLabel: '開啟 LINE',
  },
  {
    id: 'instagram',
    labelZh: 'Instagram',
    labelEn: 'INSTAGRAM',
    handle: '@hsiang_artspace',
    description: '定期記錄課堂日常、新完成的學員畫作與季度展覽資訊。',
    href: 'https://www.instagram.com/hsiang_artspace',
    actionLabel: '前往 IG',
  },
  {
    id: 'email',
    labelZh: '電子郵件',
    labelEn: 'EMAIL',
    handle: 'hello@Hsiang-atelier.tw',
    description: '適合詳細說明你的繪畫經驗、偏好的媒材或合作展覽邀約。',
    href: 'mailto:hello@Hsiang-atelier.tw?subject=三木目畫室%20成人繪畫洽詢',
    actionLabel: '寄出信件',
  },
];
