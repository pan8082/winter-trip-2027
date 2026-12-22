// ---------------------------------------------------------------------------
// DATA — edit everything below this line as the trip gets planned.
// Rendering logic further down never needs to change for content updates.
// ---------------------------------------------------------------------------

const trip = {
  startDate: "2026-12-25",
  endDate: "2027-01-09",
};

const FUKUSHIMA_HORSE_MEAT_NOTE = { type: "note", text: "新潟朋友推薦：福島生馬肉也很有名" };

const NIIGATA_SIGHTSEEING_BACKUPS = [
  { name: "萬代橋（散步看橋景）", url: "https://maps.google.com/?q=萬代橋" },
  { name: "朱鷺メッセ展望室（免費，電梯直達，360度view，最省力）", url: "https://maps.google.com/?q=朱鷺メッセ展望室" },
  { name: "ぽんしゅ館 新潟驛店・唎酒番所（500円5杯試飲）", url: "https://maps.google.com/?q=唎酒番所 新潟駅" },
  { name: "ぽんしゅ館 新潟驛店・ぽんしゅ館コンプレックス角打ち（坐下小酌配菜）", url: "https://maps.google.com/?q=ぽんしゅ館コンプレックス" },
  { name: "寺泊魚市場（海景＋海鮮，行程有空檔時可排入）", url: "https://maps.google.com/?q=寺泊魚市場" },
];

// 新潟市區晚間彈性備案 — 套用在每一個「當晚住宿在新潟」的日子（除了day-3沼垂、day-4市區會合，那兩天已經是市區觀光正式行程）
function niigataEveningBackup() {
  return [{ type: "activity", name: "新潟市區觀光", backups: NIIGATA_SIGHTSEEING_BACKUPS }];
}

const days = [
  {
    id: "day-1",
    date: "2026-12-25",
    weekday: "五",
    title: "從東京出發・新潟市區",
    timeline: [
      {
        type: "transport",
        summary: "入谷駅 → 上野駅（東京メトロ日比谷線）",
        duration: "約2分鐘",
        cost: "¥178／人（IC卡價）",
        boarding: "入谷駅 07:00發",
        alighting: "上野駅 07:02著",
      },
      { type: "hop", text: "於上野駅轉乘至新幹線月台" },
      {
        type: "transport",
        summary: "上野 → 新潟（新幹線とき313號）",
        duration: "1小時55分（330.3km，直達無需轉乘）",
        cost: "¥10,770／人（指定席，多、媽媽、阿姨）",
        boarding: "上野駅19番線 09:34發",
        alighting: "新潟駅13番線 11:29著",
      },
      { type: "hop", text: "步行約5分鐘內（駅前住宿）" },
      { type: "accommodation", id: "acc-niigata-1", name: "Comfort Hotel 新潟駅前" },
      {
        type: "transport",
        summary: "新潟駅 → 西大畑坂上（砂丘館入口）（新潟市観光循環バス）",
        duration: "約30分鐘",
        cost: "建議買1日乘車券¥500／人（大人），比單程¥260×2划算，且可享旧齋藤家別邸門票折扣",
        schedules: [
          "建議搭13:00發（→13:30著）",
          "冬季平日每日6班：新潟駅9:30/10:40/11:50/13:00/14:10/15:20發",
          "12/28–1/3冬期全停駛，不影響12/25",
        ],
      },
      {
        type: "activity",
        name: "砂丘館（旧日本銀行新潟支店長役宅）",
        openHours: "冬季（約12/9–3/22）9:00–19:00，週一休館，另有年末年始及不定期臨時休館（12/25應不受影響）",
        cost: "免費入館",
        note: "巴士站即達（砂丘館入口）",
        map: { name: "砂丘館", url: "https://maps.google.com/?q=砂丘館" },
      },
      { type: "hop", text: "步行約8分鐘（550m）" },
      {
        type: "activity",
        name: "新潟市旧齋藤家別邸",
        openHours: "冬季9:30–17:00（最終入館16:30）。查過2026年開館日曆，12/27–1/2為年末年始長休，12/25、26仍開館，需趁這天造訪",
        cost: "門票¥300（持觀光巴士1日券¥240）",
        map: { name: "新潟市旧齋藤家別邸", url: "https://maps.google.com/?q=新潟市旧齋藤家別邸" },
      },
      { type: "hop", text: "步行約10分鐘返回巴士站（西大畑坂上）" },
      {
        type: "transport",
        summary: "西大畑坂上 → 新潟駅（新潟市観光循環バス，續行同一巡迴路線）",
        duration: "約27分鐘",
        cost: "持剛買的1日乘車券免費搭乘",
        schedules: ["建議搭14:40發（→15:07著）", "每班車相隔約70分鐘，可視遊覽時間彈性搭乘"],
      },
      {
        type: "activity",
        name: "新潟駅周邊晚餐",
        backups: [
          { name: "串吉（焼き鳥，17:30–23:00，週日/假日休）", url: "https://maps.google.com/?q=串吉 新潟駅" },
          { name: "長岡小嶋屋 新潟駅前店（へぎそば，無公休日）", url: "https://maps.google.com/?q=長岡小嶋屋 新潟駅前店" },
          { name: "海鮮家 葱ぼうず（海鮮居酒屋，17:00–24:00，無公休日）", url: "https://maps.google.com/?q=海鮮家 葱ぼうず" },
          { name: "Restaurant Fiorita（義式，18:00–22:00，週日休）", url: "https://maps.google.com/?q=Restaurant Fiorita 新潟" },
        ],
      },
      ...niigataEveningBackup(),
    ],
  },
  {
    id: "day-2",
    date: "2026-12-26",
    weekday: "六",
    title: "燕三条職人工坊",
    timeline: [
      { type: "accommodation", id: "acc-niigata-1", name: "Comfort Hotel 新潟駅前" },
      { type: "hop", text: "步行約9分鐘（600m）" },
      {
        type: "activity",
        order: 1,
        name: "取車：ニッポンレンタカー 新潟駅北口店",
        cost: "2026/12/26 10:00・TEL 050-1712-2880・スタンダード（スタッドレス・禁煙車）",
        note: "JR新潟駅北口步行2分。預約18:00前還車（當日營業至18:00）",
        map: { name: "新潟駅北口店", url: "https://store.nipponrentacar.co.jp/b/nrs/info/650388" },
      },
      { type: "hop", text: "開車約42分鐘（41.6km，經北陸自動車道，含收費路段）" },
      {
        type: "activity",
        order: 2,
        name: "燕市産業史料館",
        openHours: "9:00–16:30，週一休館（遇假日順延）",
        cost: "門票¥400",
        map: { name: "燕市産業史料館", url: "https://maps.google.com/?q=燕市産業史料館" },
      },
      { type: "hop", text: "開車約6分鐘（2.7km，經県道68号）" },
      {
        type: "activity",
        order: 3,
        name: "ストックバスターズ 燕店",
        openHours: "10:00–18:00（無固定公休日，出發前查當月營業日曆）",
        map: { name: "ストックバスターズ 燕店", url: "https://maps.google.com/?q=ストックバスターズ 燕店" },
      },
      { type: "hop", text: "開車約9分鐘（4.8km，經県道68号）" },
      {
        type: "activity",
        order: 4,
        name: "燕三条地場産業振興センター",
        openHours: "物産館9:30–17:30，每月第一個週三休館",
        cost: "免費入館",
        map: { name: "燕三条地場産業振興センター", url: "https://maps.google.com/?q=燕三条地場産業振興センター" },
      },
      { type: "hop", text: "開車約40分鐘（38.0km，經北陸自動車道，含收費路段）" },
      {
        type: "activity",
        order: 5,
        name: "還車：ニッポンレンタカー 新潟駅北口店",
        cost: "2026/12/26 18:00 前",
        note: "當日營業至18:00，建議預留緩衝",
        map: { name: "新潟駅北口店", url: "https://store.nipponrentacar.co.jp/b/nrs/info/650388" },
      },
      ...niigataEveningBackup(),
    ],
  },
  {
    id: "day-3",
    date: "2026-12-27",
    weekday: "日",
    title: "逛沼垂一帶",
    timeline: [
      { type: "accommodation", id: "acc-niigata-1", name: "Comfort Hotel 新潟駅前" },
      { type: "hop", text: "步行約13分鐘（950m）" },
      {
        type: "activity",
        order: 1,
        name: "峰村醸造直売店",
        openHours: "10:00–17:00（無固定公休日，僅新年12/31–1/3休）",
        map: { name: "峰村醸造直売店", url: "https://maps.google.com/?q=峰村醸造直売店" },
      },
      { type: "hop", text: "步行約7分鐘（450m，幾乎相鄰）" },
      {
        type: "activity",
        order: 2,
        name: "沼垂テラス商店街周邊",
        map: { name: "沼垂テラス商店街", url: "https://maps.google.com/?q=沼垂テラス商店街" },
      },
      {
        type: "activity",
        order: 3,
        name: "午餐",
        backups: [
          { name: "せかい鮨（11:00–14:00 / 17:00–20:00，週一二休）", url: "https://maps.google.com/?q=せかい鮨 新潟" },
          { name: "栄華楼（11:00–14:30 / 17:30–21:00，週二三休）", url: "https://maps.google.com/?q=栄華楼 沼垂" },
        ],
      },
      {
        type: "activity",
        order: 4,
        name: "発酵の町 沼垂ビール ビアパブ",
        openHours: "週日12:00–17:00（提早結束，建議下午去，別排晚餐）",
        map: { name: "沼垂ビール", url: "https://maps.google.com/?q=沼垂ビール" },
      },
    ],
  },
  {
    id: "day-4",
    date: "2026-12-28",
    weekday: "一",
    title: "新潟市區觀光・與爸爸妹妹會合",
    timeline: [
      { type: "accommodation", id: "acc-niigata-1", name: "Comfort Hotel 新潟駅前", checkOut: "3晚已住完" },
      {
        type: "activity",
        order: 1,
        name: "田中屋本店 みなと工房",
        openHours: "9:00–18:00（年中無休，除元旦）",
        map: { name: "田中屋本店 みなと工房", url: "https://maps.google.com/?q=田中屋本店 みなと工房" },
      },
      { type: "hop", text: "開車/計程車約7分鐘（2.6km）" },
      {
        type: "activity",
        order: 2,
        name: "本町鈴木鮮魚",
        openHours: "9:00–17:00，週四・每月第3週三休",
        map: { name: "本町鈴木鮮魚", url: "https://maps.google.com/?q=本町鈴木鮮魚" },
      },
      { type: "hop", text: "開車/計程車約5分鐘（2.1km）" },
      {
        type: "activity",
        order: 3,
        name: "みなとのマルシェ ピアBandai",
        openHours: "9:00–19:00（各店略有不同，年中無休）",
        map: { name: "ピアBandai", url: "https://maps.google.com/?q=ピアBandai" },
      },
      {
        type: "activity",
        order: 4,
        name: "新潟市區觀光",
        backups: NIIGATA_SIGHTSEEING_BACKUPS,
      },
      { type: "hop", text: "開車/計程車約6分鐘（1.9km）" },
      {
        type: "activity",
        order: 5,
        name: "爸爸、妹妹抵達新潟，會合",
        note: "機場地酒水龍頭，搭巴士到車站",
        cost: "虎航 IT228・桃園13:55起飛・18:00抵達新潟",
      },
      { type: "accommodation", id: "acc-niigata-2", name: "Hotel Global View 新潟", note: "5人3間房，入住放行李" },
      {
        type: "activity",
        order: 6,
        name: "喜ぐち（晚餐，與爸爸妹妹會合後）",
        openHours: "17:30–翌2:00，週日休",
        map: { name: "喜ぐち", url: "https://maps.google.com/?q=喜ぐち 古町" },
      },
    ],
  },
  {
    id: "day-5",
    date: "2026-12-29",
    weekday: "二",
    title: "新潟取車 → 南魚沼・入住坂戸城",
    timeline: [
      { type: "accommodation", id: "acc-niigata-2", name: "Hotel Global View 新潟", checkOut: null },
      { type: "hop", text: "步行約3分鐘（250m）" },
      {
        type: "activity",
        order: 1,
        name: "取車：ニッポンレンタカー新潟新幹線口店",
        cost: "2026/12/29 09:00・TEL 050-1712-2869・ミニバン（スタッドレス・禁煙車）",
        map: { name: "新潟新幹線口店", url: "https://store.nipponrentacar.co.jp/b/nrs/info/650089" },
      },
      { type: "hop", text: "開車約1小時31分（124km，經北陸自動車道・関越自動車道）" },
      { type: "accommodation", id: "acc-rokkamachi", name: "坂戸城", note: "泡溫泉，晚餐南魚沼の和食会席", checkIn: "14:00（官網限定方案可提早入住）" },
    ],
  },
  {
    id: "day-6",
    date: "2026-12-30",
    weekday: "三",
    title: "南魚沼・魚沼之里",
    timeline: [
      { type: "accommodation", id: "acc-rokkamachi", name: "坂戸城", note: "吃早餐", checkOut: "11:00" },
      { type: "hop", text: "開車約12分鐘（9.1km，經国道291号）" },
      { type: "activity", order: 1, name: "魚沼之里", map: { name: "魚沼之里", url: "https://maps.google.com/?q=魚沼之里" } },
      { type: "hop", text: "開車約2–2.5小時（南魚沼 → 新潟）" },
      { type: "accommodation", id: "acc-niigata-suido", name: "Airbnb（水道町）" },
    ],
  },
  {
    id: "day-7",
    date: "2026-12-31",
    weekday: "四",
    title: "彌彥山・彌彥神社",
    timeline: [
      { type: "accommodation", id: "acc-niigata-suido", name: "Airbnb（水道町）" },
      { type: "hop", text: "開車 約52分鐘（35.3km，經国道402号・県道2号）" },
      {
        type: "activity",
        order: 1,
        name: "彌彥山纜車＋彌彥神社",
        openHours: "冬季9:00–16:00，每週二公休（12/31不受影響）",
        map: { name: "彌彥山纜車", url: "https://maps.google.com/?q=彌彥山纜車" },
      },
      { type: "note", text: "山頂到彌彥神社御神廟走路約15分鐘，媽媽體力不夠可留在山頂即可" },
      ...niigataEveningBackup(),
    ],
  },
  {
    id: "day-8",
    date: "2027-01-01",
    weekday: "五",
    title: "白山神社・白山公園（初詣）",
    timeline: [
      { type: "accommodation", id: "acc-niigata-suido", name: "Airbnb（水道町）" },
      { type: "hop", text: "步行約17分鐘（1.2km）" },
      { type: "activity", order: 1, name: "白山神社（初詣）", map: { name: "白山神社", url: "https://maps.google.com/?q=白山神社 新潟" } },
      { type: "hop", text: "步行約1分鐘（94m，幾乎相鄰）" },
      { type: "activity", order: 2, name: "白山公園", map: { name: "白山公園", url: "https://maps.google.com/?q=白山公園 新潟" } },
      { type: "hop", text: "步行約6分鐘（400m）" },
      {
        type: "activity",
        order: 3,
        name: "ヤスダヨーグルトベーカリーLECHE",
        openHours: "11:00–17:30，週三休",
        map: { name: "ヤスダヨーグルトベーカリーLECHE", url: "https://maps.google.com/?q=ヤスダヨーグルトベーカリーLECHE" },
      },
      ...niigataEveningBackup(),
    ],
  },
  {
    id: "day-9",
    date: "2027-01-02",
    weekday: "六",
    title: "只見線景觀 → 會津若松（移動日）",
    timeline: [
      { type: "accommodation", id: "acc-niigata-suido", name: "Airbnb（水道町）", checkOut: null },
      { type: "note", text: "備案：離開新潟前，可在新潟駅ぽんしゅ館做最後採購（新潟地酒/伴手禮，之後就進福島縣了）" },
      { type: "hop", text: "開車約1小時26分（101km，經磐越自動車道，之後就進福島縣了）" },
      {
        type: "activity",
        order: 1,
        name: "第一只見川橋梁（会津桧原–会津西方間）",
        map: { name: "第一只見川橋梁", url: "https://maps.google.com/?q=第一只見川橋梁" },
      },
      { type: "hop", text: "開車約4分鐘（2.2km，經国道252号・県道237号）" },
      {
        type: "activity",
        order: 2,
        name: "宮下アーチ三兄弟（会津宮下駅步行3分）",
        map: { name: "宮下アーチ三兄弟", url: "https://maps.google.com/?q=宮下アーチ三兄弟" },
      },
      { type: "hop", text: "開車約2分鐘（1.4km，經国道400号）" },
      {
        type: "activity",
        order: 3,
        name: "第二只見川橋梁（会津西方駅附近）",
        map: { name: "第二只見川橋梁", url: "https://maps.google.com/?q=第二只見川橋梁" },
      },
      { type: "hop", text: "開車約46分鐘（41.6km，經磐越自動車道・国道252号）" },
      { type: "accommodation", id: "acc-aizu-tsurugajo", name: "会津鶴ヶ城STAY" },
      FUKUSHIMA_HORSE_MEAT_NOTE,
    ],
  },
  {
    id: "day-10",
    date: "2027-01-03",
    weekday: "日",
    title: "飯盛山・会津さざえ堂",
    timeline: [
      { type: "accommodation", id: "acc-aizu-tsurugajo", name: "会津鶴ヶ城STAY" },
      { type: "hop", text: "開車約7分鐘（4.1km，經北出丸大通り）" },
      {
        type: "activity",
        order: 1,
        name: "会津さざえ堂（円通三匝堂）",
        openHours: "冬季9:00–日落",
        cost: "門票400円",
        map: { name: "会津さざえ堂", url: "https://maps.google.com/?q=会津さざえ堂" },
      },
      { type: "note", text: "山下有スロープコンベア電動步道代替爬階梯（冬季11/21–3/20，9:00–16:00，降雪時可能停駛）；山下觀光案內所12–3月休館" },
      FUKUSHIMA_HORSE_MEAT_NOTE,
    ],
  },
  {
    id: "day-11",
    date: "2027-01-04",
    weekday: "一",
    title: "五色沼（雪鞋）",
    timeline: [
      { type: "accommodation", id: "acc-aizu-tsurugajo", name: "会津鶴ヶ城STAY" },
      { type: "hop", text: "開車約43分鐘（41.1km，經磐越自動車道・県道2号）" },
      { type: "activity", order: 1, name: "五色沼", map: { name: "五色沼", url: "https://maps.google.com/?q=五色沼" } },
      { type: "note", text: "冬季要雪鞋才能走完整段，視媽媽體力調整強度，體力吃緊可考慮開車路過拍照即可" },
      FUKUSHIMA_HORSE_MEAT_NOTE,
    ],
  },
  {
    id: "day-12",
    date: "2027-01-05",
    weekday: "二",
    title: "會津若松 → 入住猪苗代 ヴィラ イナワシロ",
    timeline: [
      { type: "accommodation", id: "acc-aizu-tsurugajo", name: "会津鶴ヶ城STAY", checkOut: null },
      {
        type: "activity",
        order: 1,
        name: "還車：ニッポンレンタカー會津若松店",
        cost: "2027/01/05 14:00 前還車・TEL 050-1712-2894",
        map: { name: "會津若松店", url: "https://store.nipponrentacar.co.jp/b/nrs/info/710022" },
      },
      { type: "hop", text: "計程車約25–30分鐘（19.6km，起跳700円+每260m加100円，粗估車資7,000–8,000円）" },
      { type: "accommodation", id: "acc-inawashiro", name: "ヴィラ イナワシロ" },
      FUKUSHIMA_HORSE_MEAT_NOTE,
    ],
  },
  {
    id: "day-13",
    date: "2027-01-06",
    weekday: "三",
    title: "滑雪 Day 1",
    timeline: [
      { type: "accommodation", id: "acc-inawashiro", name: "ヴィラ イナワシロ" },
      { type: "activity", order: 1, name: "滑雪" },
      { type: "note", text: "不滑雪的人可在猪苗代湖、磐梯猪苗代溫泉、野口英世記念館周邊悠閒" },
    ],
  },
  {
    id: "day-14",
    date: "2027-01-07",
    weekday: "四",
    title: "滑雪 Day 2",
    timeline: [
      { type: "accommodation", id: "acc-inawashiro", name: "ヴィラ イナワシロ" },
      { type: "activity", order: 1, name: "滑雪" },
      { type: "note", text: "不滑雪的人可在猪苗代湖、磐梯猪苗代溫泉、野口英世記念館周邊悠閒" },
    ],
  },
  {
    id: "day-15",
    date: "2027-01-08",
    weekday: "五",
    title: "滑雪 Day 3",
    timeline: [
      { type: "accommodation", id: "acc-inawashiro", name: "ヴィラ イナワシロ" },
      { type: "activity", order: 1, name: "滑雪" },
      { type: "note", text: "不滑雪的人可在猪苗代湖、磐梯猪苗代溫泉、野口英世記念館周邊悠閒" },
    ],
  },
  {
    id: "day-16",
    date: "2027-01-09",
    weekday: "六",
    title: "回家賺錢下次再來",
    timeline: [
      { type: "accommodation", id: "acc-inawashiro", name: "ヴィラ イナワシロ", checkOut: "~10:00" },
      { type: "hop", text: "計程車約8–9分鐘（4.3km，經県道324号）。民宿無固定排班車行，建議請前台代叫" },
      {
        type: "transport",
        summary: "猪苗代駅 → 郡山駅（JR磐越西線）",
        duration: "44分鐘（¥720）",
        boarding: "猪苗代駅 12:52發",
        alighting: "郡山駅 13:36著",
      },
      {
        type: "transport",
        summary: "郡山駅 → 成田機場（新幹線やまびこ56號＋京成スカイライナー63號）",
        duration: "約2小時47分（¥10,277／人）",
        boarding: "郡山駅 14:06發",
        alighting: "成田空港第1ターミナル 16:53著",
        schedules: [
          "14:06 郡山發→15:18 上野著（やまびこ56號）",
          "15:18 上野著，步行約5分至京成上野駅",
          "16:00 京成上野發→16:53 成田空港著（スカイライナー63號）",
        ],
      },
      { type: "note", text: "搭乘 BR196・20:20起飛，16:53抵達成田後尚有約3.5小時可辦理登機、通關，緩衝充足" },
      { type: "note", text: "備選（更寬裕）：10:52猪苗代發→11:36郡山，轉12:06やまびこ52號往上野／東京，接スカイライナー或N'EX，14:53–15:06可抵達成田，多出約2.5小時緩衝，但退房需提早" },
      { type: "note", text: "備選（最省錢、單一交通工具）：提早退房搭09:59猪苗代發→10:36郡山，轉11:25郡山駅前4番ポール發車的郡山〜成田空港線高速巴士，¥4,800直達成田（15:40/15:45著），全程不需轉車" },
    ],
  },
];

const accommodations = [
  {
    id: "acc-niigata-1",
    name: "Comfort Hotel 新潟駅前",
    mapUrl: "https://maps.google.com/?q=Comfort Hotel 新潟駅前",
    voucher: "2026/12/25 入住 – 12/28 退房（3晚，2間房），總額¥25,927＋¥27,505（多、媽媽、阿姨3人住，由多先付款）。訂房明細於Agoda App內查看，此處不公開顯示。",
  },
  {
    id: "acc-niigata-2",
    name: "Hotel Global View 新潟",
    mapUrl: "https://maps.google.com/?q=Hotel Global View 新潟",
    voucher: "2026/12/28 入住 – 12/29 退房（1晚，3間房），總額¥10,379×2＋¥6,571（五人住，由多先付款）。訂房明細於Agoda App內查看，此處不公開顯示。",
  },
  {
    id: "acc-niigata-suido",
    name: "Airbnb（水道町）",
    address: "新潟県新潟市中央区水道町2-808-6",
    mapUrl: "https://maps.google.com/?q=新潟県新潟市中央区水道町2-808-6",
    voucher: "Airbnb訂房，2026/12/30 入住 – 2027/01/02 退房（3晚），總額¥119,840。",
  },
  {
    id: "acc-rokkamachi",
    name: "坂戸城",
    address: "〒949-6611 新潟県南魚沼市阪戸292-4",
    mapUrl: "https://maps.google.com/?q=坂戸城 南魚沼",
    websiteUrl: "https://sakadojo.com/",
    phone: "025-773-3333（訂房專線 0120-373-372）",
    voucher:
      "訂房確認：旬彩の庄 坂戸城，2026/12/29 入住 – 12/30 退房，東館和室（禁煙），5名1晚，官網限定「南魚沼の和食会席」方案，2食付（大人¥19,320 × 5名），合計¥86,940（已折抵¥9,660）。信用卡付款。取消政策：前日起100%取消費，需自行注意退款相關手續費規定。備註：當日將自駕前往，已告知飯店需使用停車場。\n\n（予約番號見訂房確認信，此處不公開顯示）",
  },
  {
    id: "acc-aizu-tsurugajo",
    name: "会津鶴ヶ城STAY",
    address: "〒965-0872 福島県会津若松市東栄町8-12",
    mapUrl: "https://maps.google.com/?q=会津鶴ヶ城STAY 会津若松",
    phone: "050-3645-1885",
    voucher: "会津鶴ヶ城STAY by 会津七日町INN，一棟貸し（2026年開業），2027/01/02 入住 – 01/05 退房（3晚），合計¥88,567（Agoda訂房）。步行約2分即達鶴ヶ城，離飯盛山約3.3km。訂房明細於Agoda App內查看，此處不公開顯示。",
  },
  {
    id: "acc-inawashiro",
    name: "ヴィラ イナワシロ",
    address: "〒969-3102 福島県耶麻郡猪苗代町字葉山7105",
    mapUrl: "https://maps.google.com/?q=ヴィラ イナワシロ 猪苗代",
    websiteUrl: "http://www.villa.co.jp/",
    phone: "0242-62-4111",
    voucher:
      "訂房確認：ヴィラ イナワシロ（会津・裏磐梯・猪苗代湖畔），分兩筆預訂共接續4晚：2027/01/05–01/08（3連泊）+ 2027/01/08–01/09（1晚），皆為東館和室【禁煙】、觀光拠点に最適プラン、朝夕食付，退房約10:00。房型分配：1號房2人（男1/女1），2號房3人（女3）。金額：3連泊小計198,000円+入湯税2,250円＝200,250円；1晚小計66,000円+入湯税750円＝66,750円，合計267,000円。信用卡付款（帳單顯示「タイムデザイン（旅行予約）」）。交通方式：自駕。取消政策：當日100%、前日50%、2–3日前30%。\n\n（予約番號見訂房確認信，此處不公開顯示）",
  },
];

// 交通總覽 — 租車/巴士/新幹線等已預訂的交通服務明細（非每日移動時間，那部分在行程本身呈現）
const transportServices = [
  {
    id: "flights",
    name: "大家的航班",
    category: "機票",
    table: [
      { date: "12/16", who: "媽媽", flight: "長榮 BR184", time: "TPE 07:55 → NRT 12:00" },
      { date: "12/16", who: "阿姨", flight: "星宇 JX802", time: "TPE 10:10 → NRT 14:20" },
      { date: "12/21", who: "多", flight: "長榮 BR198", time: "TPE 08:50 → NRT 12:55" },
      { date: "12/28", who: "爸爸、妹妹", flight: "虎航 IT228", time: "TPE 13:55 → KIJ 18:00" },
    ],
  },
  {
    id: "rental-car-day2",
    name: "ニッポンレンタカー（12/26 一日）",
    category: "租車",
    detail:
      "取車、還車：新潟駅北口店（TEL 050-1712-2880，JR新潟駅北口步行2分）\n取車：2026/12/26 10:00\n還車：2026/12/26 18:00（當日營業至18:00）\n車型：スタンダード（スタッドレス・禁煙車）\n對象：多、媽媽、阿姨\n費用明細：基本料金（安心コース）¥7,100＋冬期シーズン料金 ¥300＋CDW ¥1,000＋ECO ¥400＋消費稅 ¥880\n總額 ¥9,680，現場付款\n（預約番號見預約確認信，此處不公開顯示）",
    links: [{ label: "取車・還車店資訊", url: "https://store.nipponrentacar.co.jp/b/nrs/info/650388" }],
  },
  {
    id: "rental-car",
    name: "ニッポンレンタカー（12/29–1/5）",
    category: "租車",
    detail:
      "取車：新潟新幹線口店（TEL 050-1712-2869），2026/12/29 09:00\n還車：會津若松店（TEL 050-1712-2894），2027/01/05 14:00 前\n車型：ミニバン（スタッドレス・禁煙車）\n總額 ¥185,570，取車當日才會扣款",
    links: [
      { label: "取車店資訊", url: "https://store.nipponrentacar.co.jp/b/nrs/info/650089" },
      { label: "還車店資訊", url: "https://store.nipponrentacar.co.jp/b/nrs/info/710022" },
    ],
  },
];

// paid: null (未定) | "prepaid" (已先付) | "onsite" (現場付)
// paidBy: 只在 paid === "prepaid" 時才有意義
const budget = {
  items: [
    {
      name: "交通・新幹線（上野→新潟，とき313）",
      total: 32310,
      perPerson: 10770,
      people: ["多", "媽媽", "阿姨"],
      paid: null,
      paidBy: null,
    },
    {
      name: "交通・新潟觀光循環バス1日券（12/25）",
      total: 1500,
      perPerson: 500,
      people: ["多", "媽媽", "阿姨"],
      paid: null,
      paidBy: null,
    },
    {
      name: "交通・租車（ニッポンレンタカー）",
      total: 185570,
      perPerson: 37114,
      perPersonNote: "取車當日（12/29）才會扣款，尚未收費",
      paid: "onsite",
      paidBy: null,
    },
    {
      name: "交通・租車 12/26 一日（ニッポンレンタカー）",
      total: 9680,
      perPerson: 3227,
      perPersonNote: "現場付款，不含油費與高速費",
      people: ["多", "媽媽", "阿姨"],
      paid: "onsite",
      paidBy: null,
    },
    {
      name: "交通・機場巴士 新潟空港→新潟駅（12/28）",
      total: 940,
      perPerson: 470,
      people: ["爸爸", "妹妹"],
      paid: null,
      paidBy: null,
    },
    { name: "交通・租車油費", estimate: true, total: 12500, perPerson: 2500, perPersonNote: "全程約600km", paid: null, paidBy: null },
    {
      name: "交通・高速公路費",
      estimate: true,
      total: 10000,
      perPerson: 2000,
      perPersonNote: "新潟↔南魚沼來回、新潟→會津若松",
      paid: null,
      paidBy: null,
    },
    {
      name: "交通・計程車 會津若松→猪苗代（1/5）",
      estimate: true,
      total: 7500,
      perPerson: 1500,
      perPersonNote: "若需2台車，費用加倍",
      paid: null,
      paidBy: null,
    },
    {
      name: "交通・市區計程車（12/28新潟）",
      estimate: true,
      total: 3000,
      perPerson: 1000,
      people: ["多", "媽媽", "阿姨"],
      paid: null,
      paidBy: null,
    },
    {
      name: "交通・回程 猪苗代→成田（1/9）",
      estimate: true,
      total: 45988,
      perPerson: 11497,
      perPersonNote: "計程車＋JR＋新幹線＋Skyliner",
      people: ["多", "媽媽", "阿姨", "爸爸"],
      paid: null,
      paidBy: null,
    },
    {
      name: "住宿・坂戸城",
      total: 86940,
      perPerson: 19320,
      perPersonNote: "拔麻的是多贊助",
      sponsorship: { by: "多", covers: ["爸爸", "媽媽"] },
      paid: "prepaid",
      paidBy: "多",
    },
    { name: "住宿・猪苗代 ヴィラ イナワシロ", total: 267000, perPerson: 53400, paid: "prepaid", paidBy: "多" },
    { name: "住宿・新潟 Airbnb（水道町）", total: 119840, perPerson: 23968, paid: "prepaid", paidBy: "多" },
    {
      name: "住宿・新潟 Comfort Hotel 新潟駅前",
      total: 53432,
      perPerson: 17811,
      perPersonNote: "僅多/媽媽/阿姨3人分攤（爸爸妹妹12/28才抵達）",
      people: ["多", "媽媽", "阿姨"],
      paid: "prepaid",
      paidBy: "多",
    },
    { name: "住宿・新潟 Hotel Global View", total: 27329, perPerson: 5466, paid: "prepaid", paidBy: "多" },
    { name: "住宿・會津若松 会津鶴ヶ城STAY", total: 88567, perPerson: 17713, paid: "prepaid", paidBy: "多" },
    { name: "活動・雪中貯蔵庫見學ツアー", total: 2500, perPerson: 500, paid: null, paidBy: null },
    {
      name: "活動・滑雪三日券",
      estimate: true,
      total: 51000,
      perPerson: 17000,
      people: ["多", "爸爸", "妹妹"],
      paid: null,
      paidBy: null,
    },
    {
      name: "活動・滑雪租借（3日）",
      estimate: true,
      total: 36900,
      perPersonLabel: "妹妹 ¥24,600／多 ¥12,300",
      perPersonNote: "妹妹含爸爸的一套（生日禮物）",
      shares: { 妹妹: 24600, 多: 12300 },
      paid: null,
      paidBy: null,
    },
    { name: "餐飲", total: null, perPerson: null, paid: null, paidBy: null },
  ],
};

const packing = {
  general: [
    "襪子",
    "手套",
    "圍脖",
    "毛毛帽",
    "發熱衣褲",
    "背心",
    "大衣",
    "雪靴",
    "運動內衣",
    "平日衣服*3套",
    "內衣",
    "內褲",
    "睡衣*2",
    "化妝品",
    "保養品",
    "牙刷",
    "暖暖包",
    "手機手錶充電線",
    "電腦充電線",
    "綁頭髮",
    "電腦",
    "行動電源",
    "goretex",
    "頸枕",
    "靴子",
    "日幣台幣",
    "日文譯本",
    "護唇膏",
    "護照",
    "悠遊卡",
    "駕照（國際駕照）",
    "現金 / 交通卡",
    "常備藥品",
  ],
  ski: ["安全帽", "雪鏡", "外套", "雪褲", "手套", "護屁", "護面", "防水登山鞋"],
};

const todos = [
  {
    name: "多",
    items: [
      "訂新幹線 上野 09:34 とき313（11/20開放訂票）",
      "查買二手滑雪裝備的地方",
      '<a href="https://www.uonuma-no-sato.jp/cyozouko-kengaku/" target="_blank" rel="noopener">雪中貯蔵庫見学ツアー（11/30後可訂）</a>',
      '<a href="https://www.inawashiro-ski.com/lift/rental/" target="_blank" rel="noopener">訂滑雪裝備</a>',
      "討論回程交通方式跟訂票",
      "訂位餐廳",
    ],
  },
  {
    name: "實用連結",
    items: [
      '<a href="https://www.city.niigata.lg.jp/kanko/kanko/kankobus/pamphletdownload.files/20260901_ja_map.pdf" target="_blank" rel="noopener">新潟觀光巴士地圖</a>',
      '<a href="https://www.saketime.jp/ranking/niigata/" target="_blank" rel="noopener">新潟日本酒排行榜</a>',
      '<a href="https://www.city.niigata.lg.jp/kanko/kanko/kankobus/pamphletdownload.files/20260331_ja_timetable.pdf" target="_blank" rel="noopener">新潟觀光巴士時刻表（含冬期班次）</a>',
    ],
  },
];

// ---------------------------------------------------------------------------
// RENDER
// ---------------------------------------------------------------------------

function el(tag, className, html) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (html !== undefined) node.innerHTML = html;
  return node;
}

// 純粹只有備選、沒有自己確定資訊（map/openHours/cost/reservation）的活動 —
// 視覺上降級成跟彈性備案筆記一樣的斜體小字，而不是粗體編號活動
function isBackupOnlyActivity(item) {
  return (
    item.type === "activity" &&
    item.backups &&
    item.backups.length > 0 &&
    !item.map &&
    !item.openHours &&
    !item.cost &&
    !item.reservation
  );
}

function groupKey(item) {
  if (item.type === "transport" || item.type === "accommodation" || item.type === "hop") return "steps";
  if (item.type === "activity") return isBackupOnlyActivity(item) ? "note" : "steps";
  return item.type;
}

function groupConsecutive(timeline) {
  const groups = [];
  timeline.forEach((item) => {
    const key = groupKey(item);
    const last = groups[groups.length - 1];
    if (last && last.key === key) {
      last.items.push(item);
    } else {
      groups.push({ key, items: [item] });
    }
  });
  return groups;
}

function renderMapPins(map, backups) {
  if (!map && !(backups && backups.length)) return "";
  const pin = (p, isBackup) =>
    `<li class="map-pin${isBackup ? " map-pin--backup" : ""}"><a href="${p.url}" target="_blank" rel="noopener">📍 ${isBackup ? p.name : "Google Map"}</a>${
      isBackup ? '<span class="map-pin__badge">備選</span>' : ""
    }</li>`;
  const items = [map ? pin(map, false) : "", ...(backups || []).map((b) => pin(b, true))].join("");
  return `<ul class="map-pins map-pins--inline">${items}</ul>`;
}

function transportIcon(summary) {
  if (/自駕|開車|租車/.test(summary)) return "🚗";
  if (/新幹線/.test(summary)) return "🚄";
  if (/計程車/.test(summary)) return "🚕";
  if (/取車|還車/.test(summary)) return "🔑";
  return "🚃";
}

function renderTransportStep(t) {
  const tags = [
    t.duration ? `<span class="tag tag--cost">${t.duration}</span>` : "",
    t.cost ? `<span class="tag tag--cost">${t.cost}</span>` : "",
  ].join("");
  const tagsRow = tags ? `<div class="activity__meta">${tags}</div>` : "";
  const stations = t.boarding ? `<div class="activity__meta schedules">上車：${t.boarding} ・ 下車：${t.alighting}</div>` : "";
  const schedules = t.schedules ? `<div class="activity__meta schedules">${t.schedules.join(" · ")}</div>` : "";
  return `
    <div class="activity__name">${transportIcon(t.summary)} ${t.summary}</div>
    ${tagsRow}
    ${stations}
    ${schedules}
    ${renderMapPins(t.map, t.backups)}
  `;
}

function renderActivityStep(a) {
  const tags = [
    a.reservation ? `<span class="tag tag--reserve">需預約 ${a.fixedTime || ""}</span>` : "",
    a.cost ? `<span class="tag tag--cost">${a.cost}</span>` : "",
  ].join("");
  const note = a.note ? `<div class="activity__meta">${a.note}</div>` : "";
  const openHours = a.openHours ? `<div class="activity__meta">營業時間 ${a.openHours}</div>` : "";
  const tagsRow = tags ? `<div class="activity__meta">${tags}</div>` : "";
  return `
    <div class="activity__name">${a.name}</div>
    ${note}
    ${openHours}
    ${tagsRow}
    ${renderMapPins(a.map, a.backups)}
  `;
}

function renderAccommodationStep(a) {
  const checkIn = a.checkIn ? `<span class="tag tag--cost">入住 ${a.checkIn}</span>` : "";
  const checkOut = a.checkOut ? `<span class="tag tag--cost">退房 ${a.checkOut}</span>` : "";
  const tagsRow = checkIn || checkOut ? `<div class="activity__meta">${checkIn}${checkOut}</div>` : "";
  const note = a.note ? `<div class="activity__meta">${a.note}</div>` : "";
  const nameHtml = a.id ? `<a href="#${a.id}">${a.name} →</a>` : a.name;
  return `
    <div class="activity__name">🏨 ${nameHtml}</div>
    ${note}
    ${tagsRow}
  `;
}

function renderStepsGroup(items) {
  const rows = items
    .map((item) => {
      if (item.type === "hop") {
        return `<li class="activity activity--hop">
          <div class="activity__order activity__order--hop">・</div>
          <div class="activity__hop-text">${item.text}</div>
        </li>`;
      }
      const inner =
        item.type === "transport"
          ? renderTransportStep(item)
          : item.type === "accommodation"
            ? renderAccommodationStep(item)
            : renderActivityStep(item);
      return `<li class="activity">
        <div class="activity__order">${item._stepNumber}</div>
        <div>${inner}</div>
      </li>`;
    })
    .join("");
  return `<div class="day-block"><div class="day-block__heading">行程</div><ul class="activity-list">${rows}</ul></div>`;
}

function renderParkingGroup(items) {
  const rows = items.map((p) => `<div class="transport-row">${p.detail}</div>`).join("");
  return `<div class="day-block"><div class="day-block__heading">停車資訊</div>${rows}</div>`;
}

function renderNoteGroup(items) {
  const rows = items
    .map((item) =>
      item.type === "note"
        ? `<div class="day-block__notes">📝 ${item.text}</div>`
        : `<details class="day-block__notes day-block__fold"><summary>📝 ${item.name}<span class="day-block__count">${item.backups.length} 個選項</span></summary>${renderMapPins(null, item.backups)}</details>`
    )
    .join("");
  return `<div class="day-block">${rows}</div>`;
}

const GROUP_RENDERERS = {
  steps: renderStepsGroup,
  parking: renderParkingGroup,
  note: renderNoteGroup,
};

function renderDayTimeline(timeline) {
  let stepCounter = 0;
  timeline.forEach((item) => {
    if (groupKey(item) === "steps" && item.type !== "hop") {
      stepCounter += 1;
      item._stepNumber = stepCounter;
    }
  });
  return groupConsecutive(timeline)
    .map((group) => GROUP_RENDERERS[group.key](group.items))
    .join("");
}

function renderItinerary() {
  const container = document.getElementById("itinerary-list");
  const todayStr = getTodayStr();
  days.forEach((day, index) => {
    const isToday = day.date === todayStr;
    const card = el(
      "article",
      `day-card${isToday ? " day-card--today" : ""}`,
      `
      <div class="day-card__meta">DAY ${String(index + 1).padStart(2, "0")} · <span class="day-card__date">${day.date.replace(/-/g, ".")}</span>（${day.weekday}）</div>
      <h3 class="day-card__title">${day.title}</h3>
      ${renderDayTimeline(day.timeline)}
    `
    );
    card.id = day.id;
    container.appendChild(card);
  });
  return days.find((d) => d.date === todayStr) || null;
}

function renderAccommodationSection() {
  const container = document.getElementById("accommodation-list");
  accommodations.forEach((acc) => {
    const card = el(
      "article",
      "accommodation-card",
      `
      <div class="accommodation-card__name">${acc.name}</div>
      ${acc.address ? `<div class="accommodation-card__address">${acc.address}</div>` : ""}
      <div class="accommodation-card__links">
        ${acc.mapUrl ? `<a class="accommodation-card__link" href="${acc.mapUrl}" target="_blank" rel="noopener">📍 Google Map</a>` : ""}
        ${acc.websiteUrl ? `<a class="accommodation-card__link" href="${acc.websiteUrl}" target="_blank" rel="noopener">官方網站 →</a>` : ""}
      </div>
      ${acc.phone ? `<div class="accommodation-card__address">電話：${acc.phone}</div>` : ""}
      ${acc.voucher ? `<div class="accommodation-card__voucher">${acc.voucher}</div>` : ""}
    `
    );
    card.id = acc.id;
    container.appendChild(card);
  });
}

function renderInfoTable(rows) {
  const body = rows
    .map(
      (r) =>
        `<tr><td class="info-table__date">${r.date}</td><td class="info-table__who">${r.who}</td><td>${r.flight}${
          r.time ? `<div class="info-table__sub">${r.time}</div>` : ""
        }</td></tr>`
    )
    .join("");
  return `<table class="info-table"><tbody>${body}</tbody></table>`;
}

function renderTransportSection() {
  const container = document.getElementById("transport-list");
  transportServices.forEach((service) => {
    const links = (service.links || [])
      .map((l) => `<a class="accommodation-card__link" href="${l.url}" target="_blank" rel="noopener">${l.label} →</a>`)
      .join("");
    container.appendChild(
      el(
        "article",
        "accommodation-card",
        `
        <div class="accommodation-card__name">${service.category}・${service.name}</div>
        ${links ? `<div class="accommodation-card__links">${links}</div>` : ""}
        ${service.detail ? `<div class="accommodation-card__voucher">${service.detail}</div>` : ""}
        ${service.table ? `<div class="accommodation-card__voucher">${renderInfoTable(service.table)}</div>` : ""}
      `
      )
    );
  });
}

function formatMoney(n) {
  return typeof n === "number" ? `¥${n.toLocaleString()}` : null;
}

const ALL_TRAVELERS = ["多", "媽媽", "阿姨", "爸爸", "妹妹"];

function personShares(item) {
  if (typeof item.total !== "number") return null;
  if (item.shares) return ALL_TRAVELERS.map((name) => ({ name, amount: item.shares[name] ?? null }));
  const people = item.people || ALL_TRAVELERS;
  const baseShare = item.total / people.length;
  const covers = (item.sponsorship && item.sponsorship.covers) || [];
  const sponsor = item.sponsorship && item.sponsorship.by;
  return ALL_TRAVELERS.map((name) => {
    if (!people.includes(name)) return { name, amount: null };
    if (covers.includes(name)) return { name, amount: 0, sponsored: true };
    if (name === sponsor) return { name, amount: baseShare * (1 + covers.length) };
    return { name, amount: baseShare };
  });
}

function renderShareBreakdownRow(shares, colspan) {
  if (!shares) return "";
  const chips = shares
    .map((s) => {
      const label = s.amount == null ? "不分攤" : s.sponsored ? "多贊助" : formatMoney(Math.round(s.amount));
      return `<span class="tag tag--cost">${s.name} ${label}</span>`;
    })
    .join("");
  return `<tr class="budget-breakdown-row" hidden><td colspan="${colspan}"><div class="budget-breakdown">${chips}</div></td></tr>`;
}

function renderBudgetSection() {
  const container = document.getElementById("budget-list");
  const paidLabels = { prepaid: "已先付", onsite: "現場付" };

  const rows = budget.items
    .map((item) => {
      const total = formatMoney(item.total);
      const perPerson = item.perPersonLabel || formatMoney(item.perPerson);
      const perPersonNote = item.perPersonNote ? `<div class="budget-table__note">${item.perPersonNote}</div>` : "";
      const paidLabel = paidLabels[item.paid] || "待定";
      const paidByLabel = item.paid === "prepaid" && item.paidBy ? item.paidBy : "—";
      const shares = personShares(item);
      const toggle = shares ? `<button class="budget-toggle" type="button" aria-label="展開每人金額">▸</button>` : "";
      return (
        `<tr>
        <td>${item.name}${item.estimate ? ' <span class="tag tag--estimate">預估</span>' : ""}</td>
        <td class="${total ? "" : "cell--missing"}">${total || "待補"}</td>
        <td class="${perPerson ? "" : "cell--missing"}">${perPerson || "待補"}${perPersonNote}${toggle}</td>
        <td>${paidLabel}</td>
        <td>${paidByLabel}</td>
      </tr>` + renderShareBreakdownRow(shares, 5)
      );
    })
    .join("");

  const sumFor = (items) => {
    const byPerson = Object.fromEntries(ALL_TRAVELERS.map((name) => [name, 0]));
    let total = 0;
    items.forEach((item) => {
      if (typeof item.total === "number") total += item.total;
      const shares = personShares(item);
      if (shares) shares.forEach((s) => s.amount != null && (byPerson[s.name] += s.amount));
    });
    return { total, shares: ALL_TRAVELERS.map((name) => ({ name, amount: byPerson[name] })) };
  };
  const known = sumFor(budget.items.filter((i) => !i.estimate));
  const withEstimate = sumFor(budget.items);
  const hasMissing = budget.items.some((i) => typeof i.total !== "number");
  const totalRow = (label, sum) => `<tr class="budget-table__total">
          <td>${label}</td>
          <td>¥${Math.round(sum.total).toLocaleString()}</td>
          <td>各不相同<button class="budget-toggle" type="button" aria-label="展開每人金額">▸</button></td>
          <td></td>
          <td></td>
        </tr>
        ${renderShareBreakdownRow(sum.shares, 5)}`;

  const wrapper = el(
    "div",
    "budget-table-wrap",
    `<table class="budget-table">
      <thead>
        <tr><th>項目</th><th>總額</th><th>每人</th><th>付款</th><th>先付人</th></tr>
      </thead>
      <tbody>
        ${rows}
        ${totalRow(`合計・已知金額${hasMissing ? "（不含待補）" : ""}`, known)}
        ${totalRow(`合計・含預估${hasMissing ? "（不含待補）" : ""}`, withEstimate)}
      </tbody>
    </table>`
  );
  container.appendChild(wrapper);

  wrapper.querySelectorAll(".budget-toggle").forEach((btn) => {
    btn.addEventListener("click", () => {
      const itemRow = btn.closest("tr");
      const row = itemRow.nextElementSibling;
      if (!row) return;
      const willShow = row.hidden;
      row.hidden = !willShow;
      btn.textContent = willShow ? "▾" : "▸";
      itemRow.classList.toggle("row--expanded", willShow);
    });
  });
}

function checklistKey(group, item) {
  return `winter-trip-2027:${group}:${item}`;
}

function renderChecklistGroup(container, title, items, groupKey) {
  const group = el("div", "checklist-group");
  group.appendChild(el("div", "checklist-group__title", title));
  const list = el("ul", "checklist");
  items.forEach((item) => {
    const key = checklistKey(groupKey, item);
    const checked = localStorage.getItem(key) === "1";
    const li = el("li");
    const label = el("label", checked ? "checked" : "", `<input type="checkbox" ${checked ? "checked" : ""}/> ${item}`);
    label.querySelector("input").addEventListener("change", (e) => {
      localStorage.setItem(key, e.target.checked ? "1" : "0");
      label.classList.toggle("checked", e.target.checked);
    });
    li.appendChild(label);
    list.appendChild(li);
  });
  group.appendChild(list);
  container.appendChild(group);
}

function renderPackingSection() {
  const container = document.getElementById("packing-list");
  renderChecklistGroup(container, "一般清單", packing.general, "packing-general");
  renderChecklistGroup(container, "雪具清單", packing.ski, "packing-ski");
}

function renderTodosSection() {
  const container = document.getElementById("todos-list");
  todos.forEach((person) => {
    renderChecklistGroup(container, person.name, person.items, `todo-${person.name}`);
  });
}

function getTodayStr() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function setupTodayPill(todayDay) {
  const pill = document.getElementById("today-pill");
  if (!todayDay) return;
  pill.href = `#${todayDay.id}`;
  pill.hidden = false;
  document.getElementById(todayDay.id).scrollIntoView({ behavior: "smooth", block: "start" });
}

function setupStickyShadow() {
  const sentinel = document.getElementById("nav-sentinel");
  const nav = document.getElementById("jump-nav");
  const update = () => {
    nav.classList.toggle("is-stuck", sentinel.getBoundingClientRect().top < 0);
  };
  window.addEventListener("scroll", update, { passive: true });
  update();
}

renderAccommodationSection();
const todayDay = renderItinerary();
renderTransportSection();
renderBudgetSection();
renderPackingSection();
renderTodosSection();
setupTodayPill(todayDay);
setupStickyShadow();
