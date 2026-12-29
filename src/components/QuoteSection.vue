<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  firstPage,
  extraPage,
  maxPages,
  featureGroups,
  recurring,
  packages,
  type PriceItem
} from '../data/quote'

const pages = ref(1)
const selectedIds = ref<string[]>([])

const allItems = featureGroups.flatMap((g) => g.items)

interface Line {
  label: string
  price: number
  original: number
  estimated: boolean
}

const toLine = (item: PriceItem, n = 1, label = item.name): Line => ({
  label,
  price: item.price * n,
  original: (item.original ?? item.price) * n,
  estimated: !!item.estimated
})

const lines = computed<Line[]>(() => {
  const result: Line[] = []
  if (pages.value >= 1) result.push(toLine(firstPage))
  if (pages.value > 1) {
    const n = pages.value - 1
    result.push(toLine(extraPage, n, `${extraPage.name} × ${n}`))
  }
  for (const item of allItems) {
    if (selectedIds.value.includes(item.id)) result.push(toLine(item))
  }
  return result
})

const total = computed(() => lines.value.reduce((s, l) => s + l.price, 0))
const originalTotal = computed(() => lines.value.reduce((s, l) => s + l.original, 0))
const saved = computed(() => originalTotal.value - total.value)
const hasEstimated = computed(() => lines.value.some((l) => l.estimated))

const fmt = (n: number) => n.toLocaleString('en-US')

const adjustPages = (delta: number) => {
  pages.value = Math.min(maxPages, Math.max(0, pages.value + delta))
}
</script>

<template>
  <section id="quote" class="quote-section">
    <div class="container">
      <p v-reveal class="section-label">05 / QUOTE</p>
      <h2 v-reveal="80" class="section-title">報價試算，特價中</h2>
      <p v-reveal="160" class="section-desc">
        選好頁數、勾選需要的功能，馬上算出總價。想一次到位，也可以直接選下方的整套方案。
      </p>

      <div class="quote-layout">
        <!-- 左：選項 -->
        <div class="quote-form">
          <fieldset class="q-group">
            <legend class="q-legend"><span class="q-step">1</span>網站頁數</legend>
            <div class="pages-row">
              <div class="stepper">
                <button type="button" class="stepper-btn" :disabled="pages <= 0" aria-label="減少頁數" @click="adjustPages(-1)">−</button>
                <output class="stepper-val" aria-live="polite">{{ pages }}</output>
                <button type="button" class="stepper-btn" :disabled="pages >= maxPages" aria-label="增加頁數" @click="adjustPages(1)">+</button>
              </div>
              <div class="pages-prices">
                <p>
                  {{ firstPage.name }}
                  <s v-if="firstPage.original" class="orig"><span class="sr-only">原價</span>{{ fmt(firstPage.original) }}</s>
                  <strong class="sale">{{ fmt(firstPage.price) }}</strong>
                </p>
                <p>
                  {{ extraPage.name }}
                  <s v-if="extraPage.original" class="orig"><span class="sr-only">原價</span>{{ fmt(extraPage.original) }}</s>
                  <strong class="sale">{{ fmt(extraPage.price) }}</strong>
                </p>
              </div>
            </div>
            <p v-if="pages === 0" class="pages-hint">不做新頁面，只加功能或修改既有網站</p>
          </fieldset>

          <fieldset class="q-group">
            <legend class="q-legend"><span class="q-step">2</span>需要的功能<span class="q-optional">（可複選）</span></legend>
            <div class="groups">
              <div v-for="g in featureGroups" :key="g.id" class="feature-group">
                <p class="group-name">{{ g.name }}</p>
                <div class="feature-grid">
                  <label
                    v-for="f in g.items"
                    :key="f.id"
                    class="feature-item"
                    :class="{ selected: selectedIds.includes(f.id) }"
                  >
                    <input v-model="selectedIds" type="checkbox" :value="f.id" class="sr-only">
                    <span class="check-box" aria-hidden="true">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                    </span>
                    <span class="feature-name">{{ f.name }}</span>
                    <span class="feature-price">
                      <s v-if="f.original" class="orig"><span class="sr-only">原價</span>{{ fmt(f.original) }}</s><span v-if="f.estimated" class="est-mark" title="依原計價標準估算">＊</span>
                      <strong class="sale">{{ fmt(f.price) }}</strong>
                    </span>
                  </label>
                </div>
              </div>
            </div>
            <p class="est-note">＊原價依我們原本的計價標準估算，供比較參考。</p>
          </fieldset>

          <div class="packages">
            <h3 class="packages-title">整套方案</h3>
            <div class="package-grid">
              <div v-for="p in packages" :key="p.id" class="package-card">
                <span class="package-name">{{ p.name }}</span>
                <span v-if="p.original" class="package-orig">
                  <s class="orig"><span class="sr-only">原價</span>NT$ {{ fmt(p.original) }}</s><span v-if="p.estimated" class="est-mark" title="依原計價標準估算">＊</span>
                </span>
                <span class="package-price">約 NT$ <strong>{{ fmt(p.price) }}</strong></span>
              </div>
            </div>
          </div>
        </div>

        <!-- 右：結果 -->
        <aside class="quote-result" aria-live="polite">
          <p class="result-label">
            特價總額
            <span class="sale-badge">特價中</span>
          </p>
          <s v-if="saved > 0" class="result-orig"><span class="sr-only">原價</span>NT$ {{ fmt(originalTotal) }}</s>
          <p class="result-total">
            <span class="result-currency">NT$</span>
            <span class="result-amount">{{ fmt(total) }}</span>
          </p>
          <p v-if="saved > 0" class="result-saved">現省 NT$ {{ fmt(saved) }}</p>

          <ul v-if="lines.length" class="result-lines">
            <li v-for="l in lines" :key="l.label">
              <span>{{ l.label }}</span>
              <span class="line-price">
                <s v-if="l.original > l.price" class="line-orig"><span class="sr-only">原價</span>{{ fmt(l.original) }}<template v-if="l.estimated">＊</template></s>
                {{ fmt(l.price) }}
              </span>
            </li>
          </ul>
          <p v-else class="result-empty">選擇頁數或功能，這裡會列出明細。</p>

          <ul class="result-recurring">
            <li v-for="r in recurring" :key="r.name">
              <span>{{ r.name }}<template v-if="r.note">（{{ r.note }}）</template></span>
              <span class="line-price">NT$ {{ r.price }}</span>
            </li>
          </ul>

          <p class="result-note">
            <template v-if="hasEstimated">＊原價依原計價標準估算。</template>週期性費用不計入總額。主機、第三方服務（如金流手續費）費用另計，會事先說明。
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

/* 劃線原價／特價 */
.orig {
  color: var(--text-muted);
  font-weight: 400;
  opacity: 0.75;
  text-decoration-thickness: 1.5px;
}

.est-mark {
  margin-left: -4px;
  font-size: 12px;
  color: var(--text-muted);
}

.est-note {
  margin: 14px 0 0;
  font-size: 13px;
  color: var(--text-muted);
}

.sale {
  color: #C0392B;
  font-weight: 700;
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

.pages-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px 24px;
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

.pages-prices {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 20px;
}

.pages-prices p {
  margin: 0;
  display: flex;
  align-items: baseline;
  gap: 8px;
  font-size: 15px;
  color: var(--text-body);
}

.pages-hint {
  margin: 10px 0 0;
  font-size: 14px;
  color: var(--text-muted);
}

.groups {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.group-name {
  margin: 0 0 8px;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0.08em;
  color: var(--text-muted);
}

.feature-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 230px), 1fr));
  gap: 8px;
}

.feature-item,
.package-card {
  background: var(--bg-card);
  border: 1.5px solid var(--border-light);
  border-radius: var(--radius-md);
  transition: var(--transition);
}

.feature-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 11px 14px;
  cursor: pointer;
}

.feature-item:hover {
  border-color: var(--border-medium);
}

.feature-item.selected {
  border-color: var(--accent);
  background: var(--accent-light);
}

.feature-item:has(:focus-visible) {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.check-box {
  flex-shrink: 0;
  width: 20px;
  height: 20px;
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

.feature-name {
  flex: 1;
  font-weight: 600;
  font-size: 15px;
  color: var(--text-main);
}

.feature-price {
  display: flex;
  align-items: baseline;
  gap: 6px;
  font-size: 14px;
  font-variant-numeric: tabular-nums;
}

.packages-title {
  margin: 0 0 14px;
  font-size: 17px;
  font-weight: 700;
  color: var(--text-main);
}

.package-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 170px), 1fr));
  gap: 10px;
}

.package-card {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 16px;
}

.package-name {
  font-weight: 700;
  font-size: 16px;
  color: var(--text-main);
  margin-bottom: 4px;
}

.package-orig {
  font-size: 13.5px;
}

.package-price {
  font-size: 14px;
  color: #C0392B;
}

.package-price strong {
  font-size: 22px;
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
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0 0 10px;
  font-size: 14px;
  letter-spacing: 3px;
  color: var(--leaf-bright);
  font-weight: 600;
}

.sale-badge {
  letter-spacing: 1px;
  font-size: 12px;
  padding: 2px 10px;
  border-radius: var(--radius-pill);
  background: #C0392B;
  color: #FFFFFF;
}

.result-orig {
  display: block;
  font-size: 16px;
  color: var(--text-light);
  opacity: 0.7;
}

.result-total {
  margin: 0;
  display: flex;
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
  font-size: 40px;
  font-weight: 700;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
}

.result-saved {
  margin: 8px 0 0;
  display: inline-block;
  padding: 2px 10px;
  border-radius: var(--radius-sm);
  background: rgba(var(--ladyfinger-rgb), 0.14);
  color: var(--ladyfinger);
  font-size: 14px;
  font-weight: 600;
}

.result-lines,
.result-recurring {
  list-style: none;
  margin: 20px 0 0;
  padding: 18px 0 0;
  border-top: 1px solid rgba(var(--ladyfinger-rgb), 0.18);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.result-lines li,
.result-recurring li {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  font-size: 14px;
  line-height: 1.5;
}

.result-empty {
  margin: 20px 0 0;
  padding-top: 18px;
  border-top: 1px solid rgba(var(--ladyfinger-rgb), 0.18);
  font-size: 14px;
}

.line-price {
  flex-shrink: 0;
  color: var(--text-white);
  font-variant-numeric: tabular-nums;
}

.line-orig {
  margin-right: 6px;
  color: var(--text-light);
  opacity: 0.6;
}

.result-note {
  margin: 20px 0 24px;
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
