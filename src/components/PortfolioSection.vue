<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'

interface Screen {
  // 放大檢視用的原尺寸 WebP
  src: string
  // 作品集列表用的縮圖（手機截圖 480px 寬、電腦截圖 1040px 寬）
  thumb: string
  // 縮圖實際尺寸，給 <img> 的 width / height
  w: number
  h: number
  caption: string
}

interface Work {
  title: string
  category: string
  tagline: string
  desc: string
  features: string[]
  tags: string[]
  // 截圖放在 public/works/<作品>/ 底下
  screens: Screen[]
  // 截圖類型：手機直式（預設）或電腦橫式
  device?: 'mobile' | 'desktop'
  // 選填：網站或展示連結
  link?: string
  // 選填：示範影片連結
  video?: string
}

const works: Work[] = [
  {
    title: 'Zhizhang7 記帳',
    category: '個人產品 · 手機記帳 App',
    tagline: '跟包包一起，輕鬆記帳',
    desc: '從介面、角色到前後端都由我們獨立完成的手機記帳 App。以吉祥物「包包」陪伴使用者，把枯燥的記帳變成每天想打開的小習慣。',
    features: [
      '月收支總覽與快速搜尋，幾秒鐘記一筆',
      '分類預算進度條，快超支時包包會提醒你',
      '預購清單追蹤訂金、尾款與到貨月份',
      '現金、銀行、信用卡多帳戶整合管理'
    ],
    tags: ['PWA', 'Google 登入', '角色設計', 'RWD'],
    screens: [
      { src: '/works/zhizhang7/08-splash.webp', thumb: '/works/zhizhang7/08-splash-thumb.webp', w: 480, h: 1029, caption: '啟動畫面' },
      { src: '/works/zhizhang7/01-login.webp', thumb: '/works/zhizhang7/01-login-thumb.webp', w: 480, h: 1046, caption: '登入頁' },
      { src: '/works/zhizhang7/02-home.webp', thumb: '/works/zhizhang7/02-home-thumb.webp', w: 480, h: 1060, caption: '收支總覽' },
      { src: '/works/zhizhang7/03-budget.webp', thumb: '/works/zhizhang7/03-budget-thumb.webp', w: 480, h: 1039, caption: '每月預算' },
      { src: '/works/zhizhang7/04-budget-categories.webp', thumb: '/works/zhizhang7/04-budget-categories-thumb.webp', w: 480, h: 1056, caption: '分類預算' },
      { src: '/works/zhizhang7/05-preorder.webp', thumb: '/works/zhizhang7/05-preorder-thumb.webp', w: 480, h: 1058, caption: '預購清單' },
      { src: '/works/zhizhang7/06-accounts.webp', thumb: '/works/zhizhang7/06-accounts-thumb.webp', w: 480, h: 1050, caption: '帳戶管理' },
      { src: '/works/zhizhang7/07-payment.webp', thumb: '/works/zhizhang7/07-payment-thumb.webp', w: 480, h: 1057, caption: '收款單分享' }
    ]
  },
  {
    title: 'maomaoshu 寵物紀錄',
    category: '個人產品 · 寵物照護 App',
    tagline: '毛孩的大小事，一指記下',
    desc: '為飼主打造的寵物生活紀錄 App。餵食、如廁、體重、健康與保養一鍵快速記錄，再用時間軸、月曆與統計圖表看出毛孩的生活規律。',
    features: [
      '五大類快速記錄，常用份量一點就填好',
      '待辦提醒，完成時自動記一筆',
      '清單、月曆、統計三種檢視，一眼看出作息變化',
      '多隻寵物切換，邀請家人一起照顧'
    ],
    tags: ['PWA', '多人共享', '資料視覺化', '角色設計'],
    screens: [
      { src: '/works/maomaoshu8/01-home.webp', thumb: '/works/maomaoshu8/01-home-thumb.webp', w: 480, h: 1044, caption: '首頁' },
      { src: '/works/maomaoshu8/02-quick-record.webp', thumb: '/works/maomaoshu8/02-quick-record-thumb.webp', w: 480, h: 1044, caption: '快速記錄' },
      { src: '/works/maomaoshu8/03-pets.webp', thumb: '/works/maomaoshu8/03-pets-thumb.webp', w: 480, h: 1044, caption: '多寵物管理' },
      { src: '/works/maomaoshu8/04-tasks.webp', thumb: '/works/maomaoshu8/04-tasks-thumb.webp', w: 480, h: 1044, caption: '任務提醒' },
      { src: '/works/maomaoshu8/05-settings.webp', thumb: '/works/maomaoshu8/05-settings-thumb.webp', w: 480, h: 1044, caption: '家庭與設定' }
    ]
  },
  {
    title: '小資麥當當',
    category: '個人產品 · 點餐省錢工具',
    tagline: '幫你算出最便宜的點法',
    desc: '揪團買速食時，套餐、1+1、甜心卡、加購和會員點數怎麼搭最划算？只要選好大家要吃什麼，系統自動比對所有組合，算出付現最少的點法。',
    features: [
      '實測同一份餐點，亂點 $659，照著點只要 $410',
      '自動搭配套餐、優惠券與點數，算出最低付現金額',
      '依點餐時間與取餐方式（店內、得來速、外送）過濾可用優惠',
      '會員點數、點點卡餘額一起納入計算',
      '完整菜單與優惠列表，可搜尋、依分類瀏覽'
    ],
    tags: ['PWA', '最佳化演算法', '角色設計'],
    link: 'https://maidangdang.vercel.app/',
    video: 'https://www.threads.com/share/JhbIwXBr9',
    screens: [
      { src: '/works/madangdang/01-order.webp', thumb: '/works/madangdang/01-order-thumb.webp', w: 480, h: 1044, caption: '點餐設定' },
      { src: '/works/madangdang/02-best-plan.webp', thumb: '/works/madangdang/02-best-plan-thumb.webp', w: 480, h: 1044, caption: '最便宜的點法' },
      { src: '/works/madangdang/03-menu.webp', thumb: '/works/madangdang/03-menu-thumb.webp', w: 480, h: 1044, caption: '菜單' },
      { src: '/works/madangdang/04-deals.webp', thumb: '/works/madangdang/04-deals-thumb.webp', w: 480, h: 1044, caption: '優惠與點數' }
    ]
  },
  {
    title: 'ClassCue',
    category: '個人產品 · 課堂互動系統',
    tagline: 'Hey! Raise your Hand',
    desc: '專為電腦教室設計的線上舉手系統，已在多個班級實際使用。學生依座位登記後，一鍵就能排隊問問題或請老師驗收，老師不用再滿教室找舉手的人。',
    features: [
      '依教室版型呈現座位表，可切換不同教室',
      '問問題與驗收分開排隊，狀態用顏色即時標示',
      '學號綁定座位，排隊順序一目了然',
      '首次使用有步驟教學，學生上手不需說明'
    ],
    tags: ['Web App', '即時狀態', '教育'],
    device: 'desktop',
    screens: [
      { src: '/works/classcue/01-seatmap.webp', thumb: '/works/classcue/01-seatmap-thumb.webp', w: 1040, h: 499, caption: '教室座位表' },
      { src: '/works/classcue/02-queue.webp', thumb: '/works/classcue/02-queue-thumb.webp', w: 1040, h: 503, caption: '登記座位與排隊' },
      { src: '/works/classcue/03-onboarding.webp', thumb: '/works/classcue/03-onboarding-thumb.webp', w: 1040, h: 496, caption: '新手教學' }
    ]
  }
]

// ── 吉祥物展示 ──
const mascots = [
  {
    name: '包包',
    app: 'Zhizhang7 記帳',
    desc: '愛存錢的錢包，快超支時會跳出來提醒你',
    src: '/works/mascots/baobao.png',
    srcset: undefined as string | undefined
  },
  {
    name: '阿多',
    app: 'maomaoshu 寵物紀錄',
    desc: '陪你記錄毛孩日常，照顧完成會開心揮手',
    src: '/works/mascots/poodle-320.webp',
    srcset: '/works/mascots/poodle-320.webp 1x, /works/mascots/poodle-640.webp 2x'
  },
  {
    name: '小薯',
    app: '小資麥當當',
    desc: '幫你精打細算，省到錢就開心跳起來',
    src: '/works/mascots/fries.png',
    srcset: undefined as string | undefined
  }
]

// ── 截圖放大檢視 ──
const viewer = ref<{ w: number; i: number } | null>(null)
const viewWork = computed(() => (viewer.value ? works[viewer.value.w] : null))
const viewScreen = computed(() =>
  viewer.value && viewWork.value ? viewWork.value.screens[viewer.value.i] : null
)
const closeBtn = ref<HTMLButtonElement | null>(null)
let lastFocus: HTMLElement | null = null
let touchX: number | null = null

function openViewer(w: number, i: number, e: Event) {
  lastFocus = e.currentTarget as HTMLElement
  viewer.value = { w, i }
}

function closeViewer() {
  viewer.value = null
  lastFocus?.focus()
}

function step(d: number) {
  if (!viewer.value || !viewWork.value) return
  const n = viewWork.value.screens.length
  viewer.value = { w: viewer.value.w, i: (viewer.value.i + d + n) % n }
}

function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') closeViewer()
  else if (e.key === 'ArrowLeft') step(-1)
  else if (e.key === 'ArrowRight') step(1)
}

function onTouchStart(e: TouchEvent) {
  touchX = e.touches[0]?.clientX ?? null
}

function onTouchEnd(e: TouchEvent) {
  const end = e.changedTouches[0]?.clientX
  if (touchX === null || end === undefined) return
  const dx = end - touchX
  touchX = null
  if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1)
}

watch(viewer, (v, old) => {
  if (v && !old) {
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    nextTick(() => closeBtn.value?.focus())
  } else if (!v) {
    document.body.style.overflow = ''
    window.removeEventListener('keydown', onKey)
  }
})

onBeforeUnmount(() => {
  document.body.style.overflow = ''
  window.removeEventListener('keydown', onKey)
})
</script>

<template>
  <section id="portfolio" class="portfolio-section">
    <div class="container">
      <p v-reveal class="section-label">04 / PORTFOLIO</p>
      <h2 v-reveal="80" class="section-title">作品集</h2>
      <p v-reveal="160" class="section-desc">
        從需求訪談到上線，每一個畫面都是我們親手規劃與開發的。
      </p>

      <article v-for="(w, wi) in works" :key="w.title" v-reveal="200" class="work-card">
        <div class="work-info">
          <p class="work-category">{{ w.category }}</p>
          <h3 class="work-title">{{ w.title }}</h3>
          <p class="work-tagline">{{ w.tagline }}</p>
          <p class="work-desc">{{ w.desc }}</p>
          <ul class="work-features">
            <li v-for="f in w.features" :key="f">{{ f }}</li>
          </ul>
          <ul class="work-tags">
            <li v-for="t in w.tags" :key="t">{{ t }}</li>
          </ul>
          <div v-if="w.link || w.video" class="work-links">
            <a v-if="w.link" :href="w.link" target="_blank" rel="noopener" class="work-link">
              查看作品 <span aria-hidden="true">→</span>
            </a>
            <a v-if="w.video" :href="w.video" target="_blank" rel="noopener" class="work-link">
              看示範影片 <span aria-hidden="true">▶</span>
            </a>
          </div>
        </div>

        <div class="work-gallery" tabindex="0" :aria-label="`${w.title} 畫面截圖，可左右滑動`">
          <figure v-for="(s, si) in w.screens" :key="s.src" :class="w.device === 'desktop' ? 'desktop' : 'phone'">
            <div v-if="w.device === 'desktop'" class="desktop-bar" aria-hidden="true">
              <span></span><span></span><span></span>
            </div>
            <button
              type="button"
              class="shot-btn"
              :class="w.device === 'desktop' ? 'desktop-frame' : 'phone-frame'"
              :aria-label="`放大檢視：${s.caption}`"
              @click="openViewer(wi, si, $event)"
            >
              <img :src="s.thumb" :width="s.w" :height="s.h" :alt="`${w.title}：${s.caption}`" loading="lazy" decoding="async" />
            </button>
            <figcaption>{{ s.caption }}</figcaption>
          </figure>
        </div>
      </article>

      <div v-reveal="120" class="mascot-band">
        <div class="mascot-intro">
          <p class="work-category">角色設計</p>
          <h3 class="mascot-heading">每個作品，都有自己的小夥伴</h3>
          <p class="mascot-lead">
            吉祥物不只是裝飾。它會在空白頁、完成任務、出錯時換上不同表情，讓工具多一點溫度，使用者也更願意每天打開。
          </p>
        </div>

        <ul class="mascot-list">
          <li v-for="m in mascots" :key="m.name" class="mascot-item">
            <div class="mascot-stage">
              <img :src="m.src" :srcset="m.srcset" :alt="`${m.app} 吉祥物 ${m.name}`" loading="lazy" decoding="async" />
            </div>
            <p class="mascot-name">{{ m.name }}</p>
            <p class="mascot-app">{{ m.app }}</p>
            <p class="mascot-desc">{{ m.desc }}</p>
          </li>
        </ul>
      </div>
    </div>

    <Teleport to="body">
      <Transition name="lightbox">
        <div
          v-if="viewer && viewWork && viewScreen"
          class="lightbox"
          role="dialog"
          aria-modal="true"
          :aria-label="`${viewWork.title} 截圖放大檢視`"
          @click.self="closeViewer"
          @touchstart.passive="onTouchStart"
          @touchend="onTouchEnd"
        >
          <button ref="closeBtn" type="button" class="lb-btn lb-close" aria-label="關閉" @click="closeViewer">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>

          <button
            v-if="viewWork.screens.length > 1"
            type="button"
            class="lb-btn lb-nav lb-prev"
            aria-label="上一張"
            @click="step(-1)"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
          </button>

          <figure class="lb-figure" :class="viewWork.device === 'desktop' ? 'is-desktop' : 'is-phone'">
            <img :key="viewScreen.src" :src="viewScreen.src" :alt="`${viewWork.title}：${viewScreen.caption}`" />
            <figcaption>
              <span class="lb-caption">{{ viewWork.title }}・{{ viewScreen.caption }}</span>
              <span class="lb-count">{{ viewer.i + 1 }} / {{ viewWork.screens.length }}</span>
            </figcaption>
          </figure>

          <button
            v-if="viewWork.screens.length > 1"
            type="button"
            class="lb-btn lb-nav lb-next"
            aria-label="下一張"
            @click="step(1)"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>

<style scoped>
.portfolio-section {
  background: var(--bg-page);
}

.work-card {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: 40px;
  align-items: center;
  background: var(--bg-card);
  border: 1px solid var(--border-light);
  border-radius: var(--radius-xl);
  padding: 40px;
  box-shadow: var(--shadow-sm);
}

.work-card + .work-card {
  margin-top: 28px;
}

/* Alternate sides so stacked cards don't look repetitive */
.work-card:nth-of-type(even) {
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
}

.work-card:nth-of-type(even) .work-info {
  order: 2;
}

@media (max-width: 900px) {
  .work-card,
  .work-card:nth-of-type(even) {
    grid-template-columns: 1fr;
  }

  .work-card:nth-of-type(even) .work-info {
    order: 0;
  }

  .work-card {
    gap: 28px;
    padding: 28px 20px;
  }
}

.work-category {
  margin: 0 0 8px;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.08em;
  color: var(--accent);
}

.work-title {
  margin: 0 0 6px;
  font-size: 26px;
  font-weight: 700;
  color: var(--text-main);
}

.work-tagline {
  margin: 0 0 16px;
  font-size: 16px;
  font-weight: 600;
  color: var(--text-muted);
}

.work-desc {
  margin: 0 0 18px;
  font-size: 15px;
  line-height: 1.8;
  color: var(--text-body);
}

.work-features {
  margin: 0 0 20px;
  padding: 0;
  list-style: none;
  display: grid;
  gap: 8px;
}

.work-features li {
  position: relative;
  padding-left: 20px;
  font-size: 14.5px;
  line-height: 1.6;
  color: var(--text-body);
}

.work-features li::before {
  content: '';
  position: absolute;
  left: 2px;
  top: 0.6em;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--accent);
}

.work-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.work-tags li {
  font-size: 12.5px;
  padding: 3px 10px;
  border-radius: var(--radius-pill);
  background: var(--accent-light);
  color: var(--accent-deep);
}

.work-links {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 24px;
  margin-top: 20px;
}

.work-link {
  display: inline-block;
  font-weight: 600;
  font-size: 15px;
  color: var(--accent);
  text-decoration: none;
}

.work-link:hover {
  color: var(--text-main);
}

/* Horizontally scrolling phone gallery */
.work-gallery {
  display: flex;
  gap: 18px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  padding: 8px 4px 16px;
  scrollbar-width: thin;
  scrollbar-color: var(--border-medium) transparent;
}

.work-gallery:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 4px;
  border-radius: var(--radius-md);
}

.phone {
  flex: 0 0 auto;
  width: 190px;
  margin: 0;
  scroll-snap-align: start;
}

@media (max-width: 640px) {
  .phone {
    width: 62vw;
    max-width: 220px;
  }
}

.phone-frame {
  aspect-ratio: 576 / 1260;
  border: 6px solid var(--bg-dark);
  border-radius: 26px;
  overflow: hidden;
  background: var(--bg-card-warm);
  box-shadow: var(--shadow-md);
  transition: var(--transition);
}

.phone:hover .phone-frame {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
}

.phone-frame img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top;
  display: block;
}

/* Desktop screenshots: browser-style frame */
.desktop {
  flex: 0 0 auto;
  width: min(520px, 82vw);
  margin: 0;
  scroll-snap-align: start;
}

.desktop-bar {
  display: flex;
  gap: 6px;
  padding: 9px 12px;
  background: var(--bg-dark);
  border-radius: var(--radius-md) var(--radius-md) 0 0;
}

.desktop-bar span {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.3);
}

.desktop-frame {
  aspect-ratio: 3794 / 1811;
  border: 4px solid var(--bg-dark);
  border-top: 0;
  border-radius: 0 0 var(--radius-md) var(--radius-md);
  overflow: hidden;
  background: var(--bg-card-warm);
  box-shadow: var(--shadow-md);
}

.desktop-frame img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top;
  display: block;
}

/* ── Mascot band ── */
.mascot-band {
  display: grid;
  grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);
  gap: 40px;
  align-items: center;
  margin-top: 28px;
  padding: 40px;
  border-radius: var(--radius-xl);
  background: var(--bg-card-warm);
  border: 1px dashed var(--border-medium);
}

@media (max-width: 900px) {
  .mascot-band {
    grid-template-columns: 1fr;
    gap: 28px;
    padding: 28px 20px;
  }
}

.mascot-heading {
  margin: 0 0 12px;
  font-size: 24px;
  font-weight: 700;
  color: var(--text-main);
}

.mascot-lead {
  margin: 0;
  font-size: 15px;
  line-height: 1.8;
  color: var(--text-body);
}

.mascot-list {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
  margin: 0;
  padding: 0;
  list-style: none;
}

@media (max-width: 560px) {
  .mascot-list {
    grid-template-columns: 1fr;
  }
}

.mascot-item {
  text-align: center;
  padding: 20px 14px 18px;
  border-radius: var(--radius-lg);
  background: var(--bg-card);
  border: 1px solid var(--border-light);
  box-shadow: var(--shadow-sm);
}

.mascot-stage {
  height: 140px;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  margin-bottom: 12px;
}

.mascot-stage img {
  max-height: 100%;
  max-width: 140px;
  object-fit: contain;
  transform-origin: 50% 100%;
}

.mascot-item:hover .mascot-stage img {
  animation: mascot-hop 0.6s cubic-bezier(0.3, 1.6, 0.5, 1);
}

@keyframes mascot-hop {
  0% { transform: translateY(0) scale(1, 1); }
  30% { transform: translateY(0) scale(1.06, 0.92); }
  60% { transform: translateY(-12px) scale(0.96, 1.05); }
  100% { transform: translateY(0) scale(1, 1); }
}

@media (prefers-reduced-motion: reduce) {
  .mascot-item:hover .mascot-stage img {
    animation: none;
  }
}

.mascot-name {
  margin: 0;
  font-size: 18px;
  font-weight: 700;
  color: var(--text-main);
}

.mascot-app {
  margin: 2px 0 8px;
  font-size: 12.5px;
  color: var(--accent);
}

.mascot-desc {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.6;
  color: var(--text-muted);
}

/* Screenshot frames are buttons that open the viewer */
.shot-btn {
  display: block;
  width: 100%;
  padding: 0;
  font: inherit;
  cursor: zoom-in;
  appearance: none;
  -webkit-appearance: none;
}

.shot-btn:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}

.desktop:hover .desktop-frame {
  box-shadow: var(--shadow-lg);
}

/* ── Lightbox ── */
.lightbox {
  position: fixed;
  inset: 0;
  z-index: 1100;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  padding: 64px 20px 24px;
  background: rgba(var(--espresso-rgb), 0.88);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
}

.lb-figure {
  margin: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 0;
  max-width: 100%;
}

.lb-figure img {
  display: block;
  max-width: 100%;
  object-fit: contain;
  border-radius: var(--radius-lg);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);
  background: var(--bg-card-warm);
}

.lb-figure.is-phone img {
  max-height: calc(100vh - 140px);
  max-height: calc(100dvh - 140px);
}

.lb-figure.is-desktop img {
  max-width: min(1200px, 100%);
  max-height: calc(100vh - 140px);
  max-height: calc(100dvh - 140px);
}

.lb-figure figcaption {
  display: flex;
  gap: 12px;
  align-items: baseline;
  margin-top: 14px;
  color: var(--text-white);
  font-size: 15px;
}

.lb-count {
  font-size: 13px;
  color: var(--text-light);
}

.lb-btn {
  flex: 0 0 auto;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.14);
  color: var(--text-white);
  cursor: pointer;
  transition: var(--transition);
}

.lb-btn:hover {
  background: rgba(255, 255, 255, 0.26);
}

.lb-btn:focus-visible {
  outline: 2px solid var(--ladyfinger);
  outline-offset: 2px;
}

.lb-btn svg {
  width: 22px;
  height: 22px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.lb-close {
  position: absolute;
  top: 14px;
  right: 14px;
}

/* 手機：左右按鈕疊在圖片兩側，也可以滑動切換 */
@media (max-width: 640px) {
  .lightbox {
    padding: 64px 12px 20px;
  }

  .lb-nav {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    background: rgba(var(--espresso-rgb), 0.55);
  }

  .lb-prev {
    left: 8px;
  }

  .lb-next {
    right: 8px;
  }
}

.lightbox-enter-active,
.lightbox-leave-active {
  transition: opacity 0.2s ease;
}

.lightbox-enter-from,
.lightbox-leave-to {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .lightbox-enter-active,
  .lightbox-leave-active {
    transition: none;
  }
}

.phone figcaption,
.desktop figcaption {
  margin-top: 10px;
  text-align: center;
  font-size: 13.5px;
  font-weight: 600;
  color: var(--text-muted);
}
</style>
