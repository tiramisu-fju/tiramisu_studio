<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import {
  siteTypes,
  features,
  extraPagePrice,
  maxPages,
  type Feature,
  type PriceRange
} from '../data/quote'

const typeId = ref(siteTypes[1].id)
const pages = ref(siteTypes[1].includedPages)
const featureIds = ref<string[]>([])
// 有單位的功能（每家金流、每種語言）的數量
const qty = reactive<Record<string, number>>(
  Object.fromEntries(features.filter((f) => f.unit).map((f) => [f.id, 1]))
)

const siteType = computed(() => siteTypes.find((t) => t.id === typeId.value)!)

// 換類型時把頁數重設為該類型的內含頁數
watch(typeId, () => {
  pages.value = siteType.value.includedPages
})

const isIncluded = (id: string) => siteType.value.includes.includes(id)

const extraPages = computed(() => Math.max(0, pages.value - siteType.value.includedPages))

interface Line {
  label: string
  price: PriceRange
}

const lines = computed<Line[]>(() => {
  const result: Line[] = [{ label: siteType.value.name, price: siteType.value.price }]
  if (extraPages.value > 0) {
    result.push({
      label: `額外頁面 × ${extraPages.value}`,
      price: [extraPagePrice[0] * extraPages.value, extraPagePrice[1] * extraPages.value]
    })
  }
  for (const f of features) {
    if (featureIds.value.includes(f.id) && !isIncluded(f.id)) {
      const n = f.unit ? qty[f.id] : 1
      result.push({
        label: f.unit ? `${f.name} × ${n} ${f.unit}` : f.name,
        price: [f.price[0] * n, f.price[1] * n]
      })
    }
  }
  return result
})

const round100 = (n: number) => Math.round(n / 100) * 100

const total = computed<PriceRange>(() => {
  const [min, max] = lines.value.reduce<PriceRange>(
    ([a, b], l) => [a + l.price[0], b + l.price[1]],
    [0, 0]
  )
  return [round100(min), round100(max)]
})

const fmt = (n: number) => n.toLocaleString('en-US')

const adjustPages = (delta: number) => {
  pages.value = Math.min(maxPages, Math.max(1, pages.value + delta))
}

const adjustQty = (f: Feature, delta: number) => {
  qty[f.id] = Math.min(f.maxQty ?? 1, Math.max(1, qty[f.id] + delta))
}

const showQty = (f: Feature) => !!f.unit && featureIds.value.includes(f.id) && !isIncluded(f.id)
</script>

<template>
  <section id="quote" class="quote-section">
    <div class="container">
      <p v-reveal class="section-label">05 / QUOTE</p>
      <h2 v-reveal="80" class="section-title">報價試算，先知道大概的預算</h2>
      <p v-reveal="160" class="section-desc">
        勾選你需要的網站類型與功能，馬上看到參考價格區間。正式報價會在了解需求後逐項列出，沒有隱藏費用。
      </p>

      <div class="quote-layout">
        <!-- 左：選項 -->
        <div class="quote-form">
          <fieldset class="q-group">
            <legend class="q-legend"><span class="q-step">1</span>網站類型</legend>
            <div class="option-grid">
              <label
                v-for="t in siteTypes"
                :key="t.id"
                class="option-card"
                :class="{ selected: typeId === t.id }"
              >
                <input v-model="typeId" type="radio" name="site-type" :value="t.id" class="sr-only">
                <span class="option-name">{{ t.name }}</span>
                <span class="option-desc">{{ t.desc }}</span>
                <span class="option-price">NT$ {{ fmt(t.price[0]) }} 起</span>
              </label>
            </div>
            <p class="custom-note">
              需要會員、後台、API 串接或流程自動化等<strong>客製化系統</strong>？依需求報價，歡迎直接聊聊。
            </p>
          </fieldset>

          <fieldset class="q-group">
            <legend class="q-legend"><span class="q-step">2</span>頁面數量</legend>
            <div class="pages-row">
              <div class="stepper">
                <button type="button" class="stepper-btn" :disabled="pages <= 1" aria-label="減少頁數" @click="adjustPages(-1)">−</button>
                <output class="stepper-val" aria-live="polite">{{ pages }}</output>
                <button type="button" class="stepper-btn" :disabled="pages >= maxPages" aria-label="增加頁數" @click="adjustPages(1)">+</button>
              </div>
              <p class="pages-hint">
                方案內含 {{ siteType.includedPages }} 頁，超過每頁 NT$ {{ fmt(extraPagePrice[0]) }}～{{ fmt(extraPagePrice[1]) }}
              </p>
            </div>
          </fieldset>

          <fieldset class="q-group">
            <legend class="q-legend"><span class="q-step">3</span>需要的功能<span class="q-optional">（可複選）</span></legend>
            <div class="feature-grid">
              <div
                v-for="f in features"
                :key="f.id"
                class="feature-item"
                :class="{ selected: featureIds.includes(f.id) || isIncluded(f.id), included: isIncluded(f.id) }"
              >
                <label class="feature-label">
                  <input
                    v-model="featureIds"
                    type="checkbox"
                    :value="f.id"
                    :disabled="isIncluded(f.id)"
                    class="sr-only"
                  >
                  <span class="check-box" aria-hidden="true">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span class="feature-text">
                    <span class="feature-name">
                      {{ f.name }}
                      <span v-if="isIncluded(f.id)" class="included-tag">方案已含</span>
                    </span>
                    <span class="feature-desc">{{ f.desc }}</span>
                    <span class="feature-price">
                      NT$ {{ fmt(f.price[0]) }} 起<template v-if="f.unit">／{{ f.unit }}</template>
                    </span>
                  </span>
                </label>
                <div v-if="showQty(f)" class="qty-row">
                  <span class="qty-label">數量</span>
                  <div class="stepper stepper-sm">
                    <button type="button" class="stepper-btn" :disabled="qty[f.id] <= 1" :aria-label="`減少${f.name}數量`" @click="adjustQty(f, -1)">−</button>
                    <output class="stepper-val" aria-live="polite">{{ qty[f.id] }}</output>
                    <button type="button" class="stepper-btn" :disabled="qty[f.id] >= (f.maxQty ?? 1)" :aria-label="`增加${f.name}數量`" @click="adjustQty(f, 1)">+</button>
                  </div>
                  <span class="qty-label">{{ f.unit }}</span>
                </div>
              </div>
            </div>
          </fieldset>
        </div>

        <!-- 右：結果 -->
        <aside class="quote-result" aria-live="polite">
          <p class="result-label">預估費用</p>
          <p class="result-total">
            <span class="result-currency">NT$</span>
            <span class="result-amount">{{ fmt(total[0]) }}</span>
            <span class="result-dash">–</span>
            <span class="result-amount">{{ fmt(total[1]) }}</span>
          </p>

          <ul class="result-lines">
            <li v-for="l in lines" :key="l.label">
              <span>{{ l.label }}</span>
              <span class="line-price">{{ fmt(l.price[0]) }}～{{ fmt(l.price[1]) }}</span>
            </li>
          </ul>

          <div class="result-maint">
            <span>上線後維護（選購）</span>
            <span class="line-price">NT$ {{ fmt(siteType.maintenance) }}／月起</span>
          </div>

          <p class="result-note">
            一次性建置費，未稅參考區間。網域、主機、第三方服務（如金流手續費）費用另計，會事先說明。正式報價前都可以免費諮詢。
          </p>

          <div class="result-actions">
            <a href="https://lin.ee/wAmRdNX" target="_blank" rel="noopener noreferrer" class="btn btn-line">
              LINE 聊聊我的需求
            </a>
            <a href="#contact" class="btn btn-secondary">其他聯絡方式</a>
          </div>
        </aside>
      </div>
    </div>
  </section>
</template>

<style scoped>
.quote-section {
  background: var(--bg-page);
}

.quote-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 360px;
  gap: 32px;
  align-items: start;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

/* ---- 選項區 ---- */
.quote-form {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.q-group {
  border: none;
  margin: 0;
  padding: 0;
  min-width: 0;
}

.q-legend {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0;
  margin-bottom: 14px;
  font-size: 17px;
  font-weight: 700;
  color: var(--text-main);
}

.q-step {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: var(--accent);
  color: #FFFFFF;
  font-size: 13.5px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.q-optional {
  font-weight: 400;
  font-size: 14px;
  color: var(--text-muted);
  margin-left: -6px;
}

.option-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
  gap: 12px;
}

.option-card,
.feature-item {
  position: relative;
  cursor: pointer;
  background: var(--bg-card);
  border: 1.5px solid var(--border-light);
  border-radius: var(--radius-md);
  transition: var(--transition);
}

.option-card:hover,
.feature-item:hover {
  border-color: var(--border-medium);
}

.option-card.selected,
.feature-item.selected {
  border-color: var(--accent);
  background: var(--accent-light);
}

.option-card:has(:focus-visible),
.feature-label:has(:focus-visible) {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.option-card {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 16px 18px;
}

.option-name {
  font-weight: 700;
  font-size: 16px;
  color: var(--text-main);
}

.option-desc {
  font-size: 13.5px;
  color: var(--text-muted);
  line-height: 1.5;
}

.option-price {
  margin-top: 6px;
  font-size: 14px;
  font-weight: 600;
  color: var(--accent);
}

.custom-note {
  margin: 12px 0 0;
  font-size: 14px;
  color: var(--text-muted);
}

.custom-note strong {
  color: var(--text-main);
}

.pages-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
}

.stepper {
  display: inline-flex;
  align-items: center;
  background: var(--bg-card);
  border: 1.5px solid var(--border-light);
  border-radius: var(--radius-md);
  overflow: hidden;
}

.stepper-btn {
  width: 44px;
  height: 44px;
  border: none;
  background: transparent;
  font-size: 20px;
  color: var(--text-main);
  cursor: pointer;
  transition: var(--transition);
}

.stepper-btn:hover:not(:disabled) {
  background: var(--accent-light);
}

.stepper-btn:disabled {
  color: var(--border-medium);
  cursor: not-allowed;
}

.stepper-val {
  min-width: 48px;
  text-align: center;
  font-weight: 700;
  font-size: 18px;
  color: var(--text-main);
}

.pages-hint {
  margin: 0;
  font-size: 14px;
  color: var(--text-muted);
}

.feature-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 10px;
}

.feature-item {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px 16px;
  cursor: default;
}

.feature-label {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  cursor: pointer;
  border-radius: var(--radius-sm);
}

.feature-item.included .feature-label {
  cursor: default;
}

.feature-price {
  margin-top: 2px;
  font-size: 13px;
  font-weight: 600;
  color: var(--accent);
}

.qty-row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding-left: 32px;
  font-size: 13.5px;
  color: var(--text-body);
}

.stepper-sm .stepper-btn {
  width: 32px;
  height: 32px;
  font-size: 17px;
}

.stepper-sm .stepper-val {
  min-width: 32px;
  font-size: 15px;
}

.check-box {
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  margin-top: 2px;
  border-radius: 5px;
  border: 1.5px solid var(--border-medium);
  background: var(--bg-card);
  color: transparent;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: var(--transition);
}

.feature-item.selected .check-box {
  background: var(--accent);
  border-color: var(--accent);
  color: #FFFFFF;
}

.feature-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.feature-name {
  font-weight: 600;
  font-size: 15px;
  color: var(--text-main);
}

.included-tag {
  margin-left: 6px;
  font-size: 12px;
  font-weight: 600;
  padding: 1px 8px;
  border-radius: var(--radius-pill);
  background: var(--accent);
  color: #FFFFFF;
  vertical-align: 1px;
}

.feature-desc {
  font-size: 13.5px;
  color: var(--text-muted);
  line-height: 1.5;
}


/* ---- 結果區 ---- */
.quote-result {
  position: sticky;
  top: 96px;
  background: var(--bg-dark);
  color: var(--text-light);
  border-radius: var(--radius-xl);
  padding: 32px 28px;
  box-shadow: var(--shadow-lg);
}

.result-label {
  margin: 0 0 6px;
  font-size: 14px;
  letter-spacing: 3px;
  color: var(--leaf-bright);
  font-weight: 600;
}

.result-total {
  margin: 0 0 24px;
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 6px;
  color: var(--ladyfinger);
  line-height: 1.1;
}

.result-currency {
  font-size: 18px;
  font-weight: 700;
}

.result-amount {
  font-size: 34px;
  font-weight: 700;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
}

.result-dash {
  font-size: 24px;
}

.result-lines {
  list-style: none;
  margin: 0 0 20px;
  padding: 18px 0 0;
  border-top: 1px solid rgba(var(--ladyfinger-rgb), 0.18);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.result-lines li {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  font-size: 14px;
  line-height: 1.5;
}

.line-price {
  flex-shrink: 0;
  color: var(--text-white);
  font-variant-numeric: tabular-nums;
}

.result-maint {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  margin: 0 0 20px;
  padding: 12px 14px;
  border-radius: var(--radius-md);
  background: rgba(var(--ladyfinger-rgb), 0.08);
  font-size: 14px;
}

.result-note {
  margin: 0 0 24px;
  font-size: 13px;
  line-height: 1.6;
  color: var(--text-light);
  opacity: 0.85;
}

.result-actions {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.result-actions .btn {
  width: 100%;
  padding: 13px 20px;
}

@media (max-width: 960px) {
  .quote-layout {
    grid-template-columns: minmax(0, 1fr);
  }

  .quote-result {
    position: static;
  }
}
</style>
