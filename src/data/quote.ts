// 報價試算價目表：所有金額（新台幣）集中在此調整。
// price 是目前的特價；original 是原本計價表上的價格，有填才會顯示劃線原價。
// 原價只能填實際報過的價格（公平交易法：不得虛構原價營造折扣）。

export interface PriceItem {
  id: string
  name: string
  price: number
  original?: number
}

export interface FeatureGroup {
  id: string
  name: string
  items: PriceItem[]
}

export interface Package {
  id: string
  name: string
  /** 整套方案為「左右」的參考價 */
  price: number
  original?: number
}

/** 頁數計價：第一頁＝一頁式網站，之後每多一頁另計 */
export const firstPage: PriceItem = { id: 'onepage', name: '一頁式網站', price: 99, original: 15000 }
export const extraPage: PriceItem = { id: 'page', name: '多一頁', price: 99, original: 2000 }
export const maxPages = 20

export const featureGroups: FeatureGroup[] = [
  {
    id: 'edit',
    name: '網站修改',
    items: [
      { id: 'edit-content', name: '改字改圖', price: 99 },
      { id: 'edit-layout', name: '改版面', price: 199 }
    ]
  },
  {
    id: 'member',
    name: '會員',
    items: [
      { id: 'member', name: '會員系統', price: 999, original: 10000 },
      { id: 'vip', name: 'VIP', price: 599 },
      { id: 'email-verify', name: 'Email 驗證', price: 299 },
      { id: 'social-login', name: 'LINE／Google 登入', price: 299, original: 3000 }
    ]
  },
  {
    id: 'marketing',
    name: '行銷',
    items: [
      { id: 'points', name: '集點', price: 599 },
      { id: 'coupon', name: '優惠券', price: 599 },
      { id: 'stored-value', name: '儲值金', price: 599 }
    ]
  },
  {
    id: 'commerce',
    name: '電商',
    items: [
      { id: 'cart', name: '購物車訂單', price: 1499 },
      { id: 'inventory', name: '庫存', price: 399 },
      { id: 'payment', name: '金流', price: 999, original: 4000 },
      { id: 'invoice', name: '電子發票', price: 799, original: 5000 },
      { id: 'digital-delivery', name: '虛擬商品自動交付', price: 599 }
    ]
  },
  {
    id: 'operation',
    name: '營運管理',
    items: [
      { id: 'admin', name: '管理後台', price: 999 },
      { id: 'booking', name: '線上預約', price: 1499 },
      { id: 'shift', name: '排班', price: 599 },
      { id: 'clock-in', name: '打卡', price: 599 },
      { id: 'report', name: '報表', price: 499 }
    ]
  },
  {
    id: 'line-ai',
    name: 'LINE 與 AI',
    items: [
      { id: 'line-push', name: 'LINE 推播', price: 599 },
      { id: 'line-bot', name: 'LINE 機器人', price: 999 },
      { id: 'line-setup', name: 'LINE 串接設定', price: 500 },
      { id: 'ai-support', name: 'AI 客服', price: 1499 }
    ]
  },
  {
    id: 'other',
    name: '其他',
    items: [{ id: 'domain', name: '代辦網域', price: 199 }]
  }
]

/** 週期性費用：不計入一次性總價，另外列出 */
export const recurring = [
  { name: '代管', price: '299／年' },
  { name: 'SEO／GEO／AEO', price: '400／月', note: '只限熟客' }
]

export const packages: Package[] = [
  { id: 'brand', name: '形象官網', price: 2980, original: 40000 },
  { id: 'booking', name: '預約系統', price: 5800, original: 50000 },
  { id: 'shop', name: '網路商店', price: 6800, original: 100000 },
  { id: 'member-shop', name: '會員商店', price: 9800 },
  { id: 'internal', name: '企業內部系統', price: 6800 }
]
