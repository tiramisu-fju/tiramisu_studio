<script setup lang="ts">
const reasons = [
  {
    no: '01',
    icon: 'key',
    title: '網站和資料都是你的',
    body: '不像租用型平台（免費預約系統、架站平台），我們做的網站所有權完整移交給你。哪天想換廠商、搬主機，網站和顧客資料都帶得走，不會被平台綁住、被迫漲價。'
  },
  {
    no: '02',
    icon: 'brush',
    title: '照你的品牌設計，不是套版',
    body: '平台型工具每家店長得都一樣。我們照你的品牌風格設計，從版面、顏色到文案呈現，都是專屬於你的官網。'
  },
  {
    no: '03',
    icon: 'sliders',
    title: '照你的營運方式客製',
    body: '預約規則、計價方式、會員制度、後台流程，都可以照你店裡實際的做事方式設計，不用為了配合工具改掉你的流程。'
  },
  {
    no: '04',
    icon: 'users',
    title: '真人工程師，找得到人',
    body: '兩個人的小工作室，從報價、設計、開發到上線維護都是同一組人，不轉包、不換窗口。有問題直接找寫程式的人，不用等客服工單。'
  },
  {
    no: '05',
    icon: 'lock',
    title: '資安自己把關',
    body: '我們重視資料安全，登入、金流、顧客資料的處理都照正規做法，不會把金鑰或權杖暴露在網址上。你的顧客資料值得被認真對待。'
  },
  {
    no: '06',
    icon: 'layers',
    title: '一次整合到位',
    body: '官網、預約系統、金流串接、LINE 官方帳號、後台管理，可以一次規劃、一起完成，不用自己拼湊好幾個工具。'
  }
]
</script>

<template>
  <section id="why" class="why-section">
    <div class="container">
      <p v-reveal class="section-label">02 / WHY US</p>
      <h2 v-reveal="80" class="section-title">為什麼選我們</h2>
      <p v-reveal="160" class="section-desc">
        比起租用平台或套版架站，客製網站多的不只是好看，而是長期經營時真正用得上的彈性與安心。
      </p>

      <div class="why-grid">
        <article v-for="(r, i) in reasons" :key="r.no" v-reveal="(i % 3) * 100" class="why-card">
          <div class="why-head">
            <span class="why-icon" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <template v-if="r.icon === 'key'">
                  <circle cx="7.5" cy="15.5" r="5.5"></circle>
                  <path d="M11.4 11.6 21 2"></path>
                  <path d="m16 7 3 3"></path>
                  <path d="m18.5 4.5 2 2"></path>
                </template>
                <template v-else-if="r.icon === 'brush'">
                  <path d="M12 2a10 10 0 1 0 0 20c1.1 0 2-.9 2-2 0-.5-.2-1-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1.1.9-2 2-2h2.4A5.6 5.6 0 0 0 22 10c0-4.4-4.5-8-10-8z"></path>
                  <circle cx="7.5" cy="10.5" r="1"></circle>
                  <circle cx="12" cy="7.5" r="1"></circle>
                  <circle cx="16.5" cy="10.5" r="1"></circle>
                </template>
                <template v-else-if="r.icon === 'sliders'">
                  <line x1="4" y1="21" x2="4" y2="14"></line>
                  <line x1="4" y1="10" x2="4" y2="3"></line>
                  <line x1="12" y1="21" x2="12" y2="12"></line>
                  <line x1="12" y1="8" x2="12" y2="3"></line>
                  <line x1="20" y1="21" x2="20" y2="16"></line>
                  <line x1="20" y1="12" x2="20" y2="3"></line>
                  <line x1="1" y1="14" x2="7" y2="14"></line>
                  <line x1="9" y1="8" x2="15" y2="8"></line>
                  <line x1="17" y1="16" x2="23" y2="16"></line>
                </template>
                <template v-else-if="r.icon === 'users'">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </template>
                <template v-else-if="r.icon === 'lock'">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                </template>
                <template v-else>
                  <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
                  <polyline points="2 17 12 22 22 17"></polyline>
                  <polyline points="2 12 12 17 22 12"></polyline>
                </template>
              </svg>
            </span>
            <span class="why-no">{{ r.no }}</span>
          </div>
          <h3 class="why-title">{{ r.title }}</h3>
          <p class="why-body">{{ r.body }}</p>
        </article>
      </div>

      <div v-reveal class="why-footer">
        <p class="why-location">座標台北／新北，服務全台灣。</p>
        <p class="why-budget">
          <strong>預算有限？</strong>
          我們也可以協助設定現成的預約工具＋做一頁品牌官網，先上線、先接客，之後做大了再升級客製。
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.why-section {
  background: var(--bg-page);
  border-bottom: 1px solid var(--border-light);
}

.why-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));
  gap: 24px;
}

.why-card {
  background: var(--bg-card);
  border: 1px solid var(--border-light);
  border-radius: var(--radius-lg);
  padding: 28px;
  transition: var(--transition);
}

.why-card:hover {
  border-color: var(--border-medium);
  transform: translateY(-3px);
  box-shadow: var(--shadow-md);
}

.why-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 18px;
}

.why-icon {
  width: 44px;
  height: 44px;
  border-radius: var(--radius-md);
  background: var(--accent-light);
  color: var(--accent);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.why-no {
  font-family: var(--font-mono);
  font-size: 16px;
  font-weight: 700;
  color: var(--accent-border);
}

.why-title {
  margin: 0 0 10px;
  font-size: 20px;
  font-weight: 700;
  color: var(--text-main);
}

.why-body {
  margin: 0;
  font-size: 15px;
  line-height: 1.7;
  color: var(--text-body);
}

.why-footer {
  margin-top: 32px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px 32px;
  padding: 20px 24px;
  border-radius: var(--radius-lg);
  background: var(--bg-muted);
}

.why-footer p {
  margin: 0;
  font-size: 15px;
  line-height: 1.6;
  color: var(--text-body);
}

.why-location {
  font-weight: 600;
  color: var(--text-main);
}

.why-budget {
  flex: 1 1 420px;
}

.why-budget strong {
  color: var(--text-main);
}
</style>
