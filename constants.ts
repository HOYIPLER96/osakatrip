
import { DayPlan, PhraseCategory } from './types';

export const ITINERARY_DATA: DayPlan[] = [
  {
    id: 1,
    title: "抵达京都",
    date: "03.04",
    dayOfWeek: "周三",
    isOpen: true,
    timeline: [
      {
        time: "11:30",
        activity: "🛬 关西机场抵达",
        description: "购买 ICOCA 卡 (充值 ¥2000) 与 JR Haruka 特急车票。",
        cost: "¥3,800 (Haruka+ICOCA)"
      },
      {
        time: "13:30",
        activity: "🚆 京都站 → 酒店",
        description: "搭乘地下铁乌丸线至“四条站”，步行至 Rakuten STAY URBAN。",
        cost: "¥220 (地铁)"
      },
      {
        time: "18:00",
        activity: "🏮 先斗町/木屋町 晚餐",
        description: "鸭川边著名的餐饮街，推荐：鸭川纳凉床料理或一兰拉面。",
        cost: "¥1,500 - ¥5,000",
        tags: ["必吃"]
      }
    ]
  },
  {
    id: 2,
    title: "东山散策 (深度游)",
    date: "03.05",
    dayOfWeek: "周四",
    isOpen: true,
    timeline: [
      {
        time: "09:00",
        activity: "⛩️ 清水寺 (Kiyomizu-dera)",
        description: "世界文化遗产，俯瞰京都全景。建议早起避开人流。",
        cost: "¥500 (门票)",
        links: [{ label: "景点位置", url: "https://maps.app.goo.gl/uX38X6V5Q8Z8V6F68", type: 'map' }]
      },
      {
        time: "10:30",
        activity: "🍡 三年坂/二年坂",
        description: "京都最有风情的石径步道。推荐尝试：藤菜美团子、星巴克百年民家店。",
        cost: "¥500 - ¥1,000"
      },
      {
        time: "12:00",
        activity: "📸 八坂塔 (法观寺)",
        description: "京都的地标性建筑，产宁坂中间最震撼的拍照点。",
        tags: ["打卡"]
      },
      {
        time: "13:30",
        activity: "🍱 祗园午餐",
        description: "在八坂神社附近寻找荞麦面或京料理。",
        cost: "¥2,000"
      },
      {
        time: "15:00",
        activity: "🏮 八坂神社 & 花见小路",
        description: "运气好可以偶遇真正的艺妓。随后步行回四条河原町购物。",
        tags: ["步行"]
      }
    ]
  },
  {
    id: 3,
    title: "岚山漫步",
    date: "03.06",
    dayOfWeek: "周五",
    timeline: [
      {
        time: "10:00",
        activity: "🎋 竹林小径 & 天龙寺",
        description: "搭乘 JR 嵯峨野线或阪急电铁抵达。",
        cost: "¥240 (JR) / ¥500 (天龙寺)",
        tags: ["禅意"]
      },
      {
        time: "12:30",
        activity: "🐻 轻松熊茶屋 (Rilakkuma)",
        description: "务必先取号！然后去周边店选购岚山限定款。",
        cost: "¥4,000 (午餐人均)",
        tags: ["粉丝向"]
      }
    ]
  },
  {
    id: 4,
    title: "宇治抹茶之旅",
    date: "03.07",
    dayOfWeek: "周六",
    timeline: [
      {
        time: "11:00",
        activity: "🍵 中村藤吉 本店",
        description: "百年抹茶老店。抹茶果冻是必点。",
        cost: "¥1,500",
        links: [{ label: "本店位置", url: "https://maps.app.goo.gl/9Z8H1Y8R2W3T4E5F6", type: 'map' }]
      }
    ]
  },
  {
    id: 5,
    title: "移师大阪",
    date: "03.08",
    dayOfWeek: "周日",
    isOpen: true,
    timeline: [
      {
        time: "11:00",
        activity: "🚆 京都 → 大阪",
        description: "搭乘 JR 新快速至新大阪站。",
        cost: "¥580"
      },
      {
        time: "14:00",
        activity: "🏨 入住民宿 (东三国)",
        description: "地址：淀川区東三国5丁目1番8号, 大阪市, 大阪府 532-0002, 日本",
        links: [{ label: "Google Maps 导航", url: "https://www.google.com/maps/search/?api=1&query=淀川区東三国5丁目1番8号", type: 'map' }],
        alert: {
          type: 'info',
          title: "🔑 入住提醒",
          content: "请提前确认自助入住代码。"
        }
      },
      {
        time: "18:00",
        activity: "🔥 鹤一烧肉",
        description: "搭乘地下铁御堂筋线至动物园前站。",
        cost: "¥5,000 (Cash Only)",
        tags: ["只收现金"]
      }
    ]
  },
  {
    id: 6,
    title: "神户日归",
    date: "03.09",
    dayOfWeek: "周一",
    timeline: [
      {
        time: "10:00",
        activity: "🛳️ 神户港 & Mosaic",
        description: "感受港口城市的浪漫。午餐推荐 Steakland 神户牛。",
        cost: "¥3,000 (午餐) / ¥410 (电车)"
      }
    ]
  },
  {
    id: 7,
    title: "大阪购物季",
    date: "03.10",
    dayOfWeek: "周二",
    timeline: [
      {
        time: "10:30",
        activity: "🛍️ 心斋桥 & 道顿堀",
        description: "最后的药妆与手信大采购。",
        tags: ["免税"]
      }
    ]
  },
  {
    id: 8,
    title: "顺利归国",
    date: "03.11",
    dayOfWeek: "周三",
    isOpen: true,
    timeline: [
      {
        time: "09:00",
        activity: "🚆 新大阪 → 关西机场",
        description: "搭乘 Haruka 最后一班前往机场。请务必在 11:00 前到达值机柜台。",
        cost: "¥2,710 (Haruka 自由席)"
      }
    ]
  }
];

export const PHRASE_CATEGORIES: PhraseCategory[] = [
  {
    category: "车站/列车",
    icon: "🚆",
    phrases: [
      { jp: "切符売り場はどこですか？", romaji: "Kippu uriba wa doko desu ka?", cn: "请问售票处在哪里？" },
      { jp: "この電車は京都へ行きますか？", romaji: "Kono densha wa Kyoto e ikimasu ka?", cn: "这趟电车去京都吗？" }
    ]
  },
  {
    category: "餐厅 & 支付",
    icon: "🍜",
    phrases: [
      { jp: "すみません、注文をお願いします。", romaji: "Sumimasen, chuumon o onegaishimasu", cn: "不好意思，我们要点餐。" },
      { jp: "お会計をお願いします。", romaji: "Okaikei o onegaishimasu", cn: "请买单。" },
      { jp: "現金のみですか？", romaji: "Genkin nomi desu ka?", cn: "只能用现金吗？" }
    ]
  }
];
