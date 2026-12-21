// 報價試算參考價：所有金額（新台幣、未稅）集中在此調整。
// 每個項目都是 [最低, 最高] 區間；試算結果會加總後四捨五入到百位。
// 最低價取自計價表的「起價」，最高價為試算用的參考上限。

export type PriceRange = [min: number, max: number]

export interface SiteType {
  id: string
  name: string
  desc: string
  price: PriceRange
  /** 此類型已內含的功能 id，勾選時顯示「方案已含」且不加價 */
  includes: string[]
  /** 方案已內含的頁數，超過才計入新增內頁費 */
  includedPages: number
  /** 上線後選購維護費（每月起價） */
  maintenance: number
}

export interface Feature {
  id: string
  name: string
  desc: string
  /** 有 unit 時為單價，可選數量（例如每家金流、每種語言） */
  price: PriceRange
  unit?: string
  maxQty?: number
}

export const siteTypes: SiteType[] = [
  {
    id: 'onepage',
    name: '一頁式網站',
    desc: '店家介紹／個人作品集／活動頁，手機版＋基本 SEO',
    price: [15000, 25000],
    includes: [],
    includedPages: 1,
    maintenance: 800
  },
  {
    id: 'brand',
    name: '形象官網',
    desc: '5–8 頁客製設計，含內容管理後台，可自己更新',
    price: [40000, 60000],
    includes: [],
    includedPages: 5,
    maintenance: 1200
  },
  {
    id: 'booking',
    name: '美業預約系統',
    desc: '線上預約頁＋後台管理，客人自選服務與時段',
    price: [50000, 80000],
    includes: [],
    includedPages: 1,
    maintenance: 2500
  },
  {
    id: 'commerce',
    name: '電商網站',
    desc: '商品、購物車、金物流串接、訂單後台',
    price: [100000, 150000],
    includes: ['payment', 'logistics'],
    includedPages: 5,
    maintenance: 2500
  }
]

/** 超過方案內含頁數時，每新增一頁的價格 */
export const extraPagePrice: PriceRange = [2000, 5000]
export const maxPages = 20

export const features: Feature[] = [
  { id: 'form', name: '聯絡／詢價表單', desc: '客人線上留資料、詢價', price: [2000, 5000] },
  { id: 'member', name: '會員系統', desc: '會員註冊登入與資料管理', price: [10000, 20000] },
  { id: 'social', name: 'LINE／Google 登入', desc: '一鍵用常用帳號登入', price: [3000, 6000] },
  { id: 'payment', name: '金流串接', desc: '綠界、藍新等，每家計價', price: [4000, 8000], unit: '家', maxQty: 3 },
  { id: 'logistics', name: '物流串接', desc: '超商取貨、宅配', price: [4000, 8000] },
  { id: 'invoice', name: '電子發票串接', desc: '結帳自動開立電子發票', price: [5000, 10000] },
  { id: 'i18n', name: '多語系', desc: '每增加一種語言（不含翻譯）', price: [5000, 10000], unit: '語', maxQty: 5 },
  { id: 'lineoa', name: 'LINE 官方帳號建置', desc: '帳號設定、圖文選單、自動回覆', price: [1800, 3500] }
]
