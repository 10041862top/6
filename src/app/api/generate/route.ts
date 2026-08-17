import { NextRequest, NextResponse } from 'next/server';

function parseBudget(budgetStr: string): number {
  if (!budgetStr) return 0;
  const numStr = budgetStr.replace(/[^0-9]/g, '');
  return parseInt(numStr, 10) || 0;
}

function generateQuotationTable(totalBudget: number): string {
  if (totalBudget <= 0) return '<p><i>(由於無預算資料，請自行填寫報價明細)</i></p>';
  
  const personnel = Math.floor(totalBudget * 0.45);
  const equipment = Math.floor(totalBudget * 0.20);
  const operation = Math.floor(totalBudget * 0.15);
  const management = Math.floor(totalBudget * 0.15238);
  const subtotal = personnel + equipment + operation + management;
  const tax = Math.floor(subtotal * 0.05);
  const total = subtotal + tax;
  
  return `
<table border="1" cellpadding="8" cellspacing="0" style="width: 100%; border-collapse: collapse; border-color: #000; margin-top: 15px;">
  <tr style="background-color: #f2f2f2; font-weight: bold; text-align: center;">
    <td style="width: 10%;">項次</td>
    <td style="width: 30%;">項目名稱</td>
    <td style="width: 15%;">單位</td>
    <td style="width: 15%;">數量</td>
    <td style="width: 15%;">單價(元)</td>
    <td style="width: 15%;">複價(元)</td>
  </tr>
  <tr>
    <td align="center">1</td>
    <td>人事費 (專案經理、系統架構師、資安工程師等)</td>
    <td align="center">式</td>
    <td align="center">1</td>
    <td align="right">${personnel.toLocaleString()}</td>
    <td align="right">${personnel.toLocaleString()}</td>
  </tr>
  <tr>
    <td align="center">2</td>
    <td>軟硬體設備費 (伺服器、防火牆、資料庫授權)</td>
    <td align="center">式</td>
    <td align="center">1</td>
    <td align="right">${equipment.toLocaleString()}</td>
    <td align="right">${equipment.toLocaleString()}</td>
  </tr>
  <tr>
    <td align="center">3</td>
    <td>業務費 (教育訓練、弱點掃描、測試、差旅郵遞)</td>
    <td align="center">式</td>
    <td align="center">1</td>
    <td align="right">${operation.toLocaleString()}</td>
    <td align="right">${operation.toLocaleString()}</td>
  </tr>
  <tr>
    <td align="center">4</td>
    <td>行政管理費與利潤</td>
    <td align="center">式</td>
    <td align="center">1</td>
    <td align="right">${management.toLocaleString()}</td>
    <td align="right">${management.toLocaleString()}</td>
  </tr>
  <tr style="font-weight: bold;">
    <td colspan="5" align="right">小計</td>
    <td align="right">${subtotal.toLocaleString()}</td>
  </tr>
  <tr style="font-weight: bold;">
    <td colspan="5" align="right">營業稅 (5%)</td>
    <td align="right">${tax.toLocaleString()}</td>
  </tr>
  <tr style="font-weight: bold; background-color: #e6e6e6;">
    <td colspan="5" align="right">總計 (新台幣)</td>
    <td align="right">${total.toLocaleString()}</td>
  </tr>
</table>
`;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { caseId, title, budget, type, template } = body;

    const parsedBudget = parseBudget(budget);
    const quotationHtml = generateQuotationTable(parsedBudget);

    // Simulate heavy AI reasoning
    await new Promise(resolve => setTimeout(resolve, 2500));

    let draft = "";

    if (template === 'software') {
      draft = `
<h1 style="text-align: center; font-size: 28pt; margin-bottom: 20px; font-weight: bold;">資訊服務建議書</h1>
<h2 style="text-align: center; font-size: 20pt; margin-bottom: 40px; color: #333;">專案名稱：${title}</h2>

<div style="border: 2px solid #000; padding: 20px; margin-bottom: 40px; background-color: #fcfcfc;">
  <p style="font-size: 14pt;"><strong>案號：</strong>${caseId}</p>
  <p style="font-size: 14pt;"><strong>採購類別：</strong>${type}</p>
  <p style="font-size: 14pt;"><strong>投標廠商：</strong>________________________</p>
  <p style="font-size: 14pt;"><strong>統一編號：</strong>________________________</p>
  <p style="font-size: 14pt;"><strong>計畫主持人：</strong>________________________</p>
  <p style="font-size: 14pt;"><strong>提交日期：</strong>${new Date().toLocaleDateString('zh-TW', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
</div>

<div style="page-break-before: always;"></div>

<h2 style="font-size: 18pt; border-bottom: 3px solid #000; padding-bottom: 8px; margin-top: 30px;">目錄</h2>
<p style="line-height: 2;">
  壹、 專案概述與標的理解<br/>
  貳、 專案執行方法論與軟體工程 (CMMI)<br/>
  參、 系統架構規劃與核心技術<br/>
  肆、 資訊安全防護與異地備援計畫 (ISO 27001)<br/>
  伍、 專案管理與風險控制 (PMBOK)<br/>
  陸、 系統測試與上線導入計畫<br/>
  柒、 教育訓練與技術移轉<br/>
  捌、 SLA 服務等級與保固維護計畫<br/>
  玖、 專案經費報價明細表<br/>
</p>

<div style="page-break-before: always;"></div>

<h2 style="font-size: 18pt; border-bottom: 3px solid #000; padding-bottom: 8px; margin-top: 30px;">壹、 專案概述與標的理解</h2>
<h3 style="font-size: 16pt; margin-top: 20px;">1.1 計畫緣起與背景分析</h3>
<p style="text-indent: 24pt;">因應數位國家及創新經濟發展方案，政府機關正積極推動核心業務數位轉型。本團隊深知機關辦理「<strong>${title}</strong>」之痛點在於既有系統效能瓶頸、資料孤島現象以及資安防護韌性不足。為此，本公司將投入具備豐富公部門專案實績之菁英團隊，透過先進的雲端原生 (Cloud-Native) 架構與微服務技術，重新打造符合機關未來五年發展需求之現代化資訊平台。</p>

<h3 style="font-size: 16pt; margin-top: 20px;">1.2 預期達成之關鍵績效指標 (KPI)</h3>
<table border="1" cellpadding="8" cellspacing="0" style="width: 100%; border-collapse: collapse; margin-top: 15px;">
  <tr style="background-color: #f2f2f2; font-weight: bold;">
    <td style="width: 20%;">構面</td>
    <td style="width: 40%;">現行痛點</td>
    <td style="width: 40%;">預期效益與承諾指標 (KPI)</td>
  </tr>
  <tr>
    <td>系統效能</td>
    <td>尖峰時段回應緩慢，影響民眾觀感</td>
    <td>導入 Redis 快取與負載平衡，承諾 95% 請求於 1 秒內回應。</td>
  </tr>
  <tr>
    <td>資訊安全</td>
    <td>缺乏縱深防禦，易受已知漏洞攻擊</td>
    <td>弱點掃描零高風險漏洞，達成 ISO 27001 ISMS 稽核標準。</td>
  </tr>
  <tr>
    <td>使用者體驗</td>
    <td>介面老舊，缺乏行動裝置支援</td>
    <td>RWD 響應式設計，通過無障礙網頁 AA 等級規範。</td>
  </tr>
</table>

<div style="page-break-before: always;"></div>

<h2 style="font-size: 18pt; border-bottom: 3px solid #000; padding-bottom: 8px; margin-top: 30px;">貳、 專案執行方法論與軟體工程</h2>
<p style="text-indent: 24pt;">本團隊導入符合 <strong>CMMI Maturity Level 3</strong> 等級之標準軟體發展生命週期 (SDLC) 流程，確保程式碼品質與專案透明度。</p>
<ol style="line-height: 2;">
  <li><strong>系統分析與設計 (SA/SD)：</strong>採用 UML 工具繪製 Use Case, Sequence Diagram 與 ER-Model，並交付機關審查。</li>
  <li><strong>敏捷式開發 (Agile/Scrum)：</strong>將開發期程拆分為 2-3 週之衝刺期 (Sprint)，定期辦理雛型展示，隨時依機關反饋收斂需求。</li>
  <li><strong>持續整合與部署 (CI/CD)：</strong>建置 GitLab CI/Jenkins 自動化流水線，落實靜態程式碼分析 (SonarQube) 與自動化單元測試。</li>
</ol>

<h2 style="font-size: 18pt; border-bottom: 3px solid #000; padding-bottom: 8px; margin-top: 30px;">參、 系統架構規劃與核心技術</h2>
<p style="text-indent: 24pt;">考量系統未來之擴充性與高可用性 (High Availability, HA)，本案規劃如下：</p>
<ul style="line-height: 2;">
  <li><strong>展示層 (Presentation Tier)：</strong>採用 React.js / Vue.js 搭配 Nginx 反向代理，實作前後端分離架構。</li>
  <li><strong>應用邏輯層 (Application Tier)：</strong>以 Spring Boot 或 .NET Core 實作 RESTful API，並於應用層建置 WAF Web 應用程式防火牆。</li>
  <li><strong>資料層 (Data Tier)：</strong>採用 PostgreSQL 主從架構 (Master-Slave) 進行讀寫分離，並搭配 Redis 作為熱點資料快取。</li>
</ul>

<div style="page-break-before: always;"></div>

<h2 style="font-size: 18pt; border-bottom: 3px solid #000; padding-bottom: 8px; margin-top: 30px;">肆、 資訊安全防護與異地備援計畫</h2>
<h3 style="font-size: 16pt; margin-top: 20px;">4.1 資通安全合規性 (遵循行政院規範)</h3>
<p style="text-indent: 24pt;">本系統開發與維運完全遵循《資通安全責任等級分級辦法》，具體防護作為包含：</p>
<table border="1" cellpadding="8" cellspacing="0" style="width: 100%; border-collapse: collapse; margin-top: 15px;">
  <tr style="background-color: #f2f2f2; font-weight: bold;">
    <td style="width: 25%;">資安構面</td>
    <td style="width: 75%;">防護措施與技術導入</td>
  </tr>
  <tr>
    <td>連線與傳輸安全</td>
    <td>全面強制使用 HTTPS (TLS 1.2 / 1.3)，關閉不安全之 Cipher Suites。</td>
  </tr>
  <tr>
    <td>身分驗證與授權</td>
    <td>密碼採用 Argon2id 單向雜湊加鹽；支援 OAuth 2.0 / SAML 整合機關單一登入 (SSO)；實作 RBAC 角色存取控制。</td>
  </tr>
  <tr>
    <td>系統漏洞防護</td>
    <td>防範 OWASP Top 10 (如 SQL Injection, XSS, CSRF)。上線前由第三方公正單位執行源碼檢測與動態弱點掃描。</td>
  </tr>
</table>

<h3 style="font-size: 16pt; margin-top: 20px;">4.2 備援與災難復原計畫 (DRP)</h3>
<ul style="line-height: 2;">
  <li><strong>備份策略：</strong>資料庫實施「每日完整備份、每小時差異備份」，並採用 3-2-1 備份原則 (3份資料、2種媒體、1份異地)。</li>
  <li><strong>復原目標：</strong>承諾 RPO (復原資料點目標) 小於 1 小時，RTO (復原時間目標) 小於 4 小時。</li>
</ul>

<div style="page-break-before: always;"></div>

<h2 style="font-size: 18pt; border-bottom: 3px solid #000; padding-bottom: 8px; margin-top: 30px;">伍、 專案管理與風險控制</h2>
<p style="text-indent: 24pt;">本專案導入 <strong>PMI PMBOK</strong> 專案管理知識體系，落實範圍、時間、成本與風險管理。</p>
<h3 style="font-size: 16pt; margin-top: 20px;">5.1 風險管理矩陣 (Risk Management Matrix)</h3>
<table border="1" cellpadding="8" cellspacing="0" style="width: 100%; border-collapse: collapse; margin-top: 15px;">
  <tr style="background-color: #f2f2f2; font-weight: bold;">
    <td>風險項目</td>
    <td>發生機率</td>
    <td>衝擊程度</td>
    <td>應變對策 (Mitigation Strategy)</td>
  </tr>
  <tr>
    <td>需求蔓延與規格變更</td>
    <td>高</td>
    <td>高</td>
    <td>嚴格執行變更管制委員會 (CCB) 審查，評估時程與成本影響後始得變更。</td>
  </tr>
  <tr>
    <td>關鍵人員異動</td>
    <td>低</td>
    <td>中</td>
    <td>落實職務代理人制度，所有程式碼與文件統一納入版控系統 (Git) 與知識庫 (Wiki)。</td>
  </tr>
  <tr>
    <td>第三方系統介接失敗</td>
    <td>中</td>
    <td>高</td>
    <td>專案初期優先執行 API 介接概念驗證 (POC)，確認連線與封包格式。</td>
  </tr>
</table>

<h2 style="font-size: 18pt; border-bottom: 3px solid #000; padding-bottom: 8px; margin-top: 30px;">陸、 系統測試與上線導入計畫</h2>
<ol style="line-height: 2;">
  <li><strong>單元測試 (Unit Test)：</strong>由開發人員針對核心模組撰寫自動化測試案例，覆蓋率要求達 70% 以上。</li>
  <li><strong>整合與壓力測試 (Integration & Load Test)：</strong>使用 JMeter 模擬 500 人同時上線之併發壓力，確保 CPU 與記憶體無溢位現象。</li>
  <li><strong>使用者驗收測試 (UAT)：</strong>提供測試機台與 UAT 測試劇本 (Test Cases)，由機關業務承辦人進行黑箱驗證。</li>
</ol>

<div style="page-break-before: always;"></div>

<h2 style="font-size: 18pt; border-bottom: 3px solid #000; padding-bottom: 8px; margin-top: 30px;">柒、 教育訓練與技術移轉</h2>
<p style="text-indent: 24pt;">為確保機關人員能無縫接軌新系統，本公司規劃完整之教育訓練課程：</p>
<table border="1" cellpadding="8" cellspacing="0" style="width: 100%; border-collapse: collapse; margin-top: 15px;">
  <tr style="background-color: #f2f2f2; font-weight: bold; text-align: center;">
    <td>課程名稱</td>
    <td>培訓對象</td>
    <td>時數</td>
    <td>課程大綱</td>
  </tr>
  <tr>
    <td>一般使用者操作訓練</td>
    <td>機關全體同仁</td>
    <td>4 小時</td>
    <td>系統登入、各項業務模組操作、報表產出、常見問題排除。</td>
  </tr>
  <tr>
    <td>種子教師與系統管理員</td>
    <td>資訊中心或系統承辦人</td>
    <td>6 小時</td>
    <td>帳號權限管理、後台參數設定、系統監控指標判讀。</td>
  </tr>
  <tr>
    <td>技術移轉與維運課程</td>
    <td>機關資訊人員</td>
    <td>8 小時</td>
    <td>系統架構剖析、資料庫備份還原實作、故障排除 SOP。</td>
  </tr>
</table>

<h2 style="font-size: 18pt; border-bottom: 3px solid #000; padding-bottom: 8px; margin-top: 30px;">捌、 SLA 服務等級與保固維護計畫</h2>
<p style="text-indent: 24pt;">本公司提供自正式驗收合格次日起算 <strong>一年期</strong> 之免費保固維護服務。服務等級協定 (SLA) 如下：</p>
<table border="1" cellpadding="8" cellspacing="0" style="width: 100%; border-collapse: collapse; margin-top: 15px;">
  <tr style="background-color: #f2f2f2; font-weight: bold;">
    <td>障礙等級</td>
    <td>定義</td>
    <td>回應時間</td>
    <td>修復目標時間</td>
  </tr>
  <tr>
    <td style="color: red;">一級 (危急)</td>
    <td>系統核心服務全面停擺，導致業務完全無法進行。</td>
    <td>30 分鐘內</td>
    <td>4 小時內提出替代方案或修復</td>
  </tr>
  <tr>
    <td style="color: orange;">二級 (嚴重)</td>
    <td>部分重要模組異常，影響主要業務流程但有暫時替代方案。</td>
    <td>2 小時內</td>
    <td>8 小時內修復</td>
  </tr>
  <tr>
    <td style="color: green;">三級 (一般)</td>
    <td>不影響主要業務之操作錯誤、報表格式調整等。</td>
    <td>4 小時內</td>
    <td>24 小時內或次一更新版本修復</td>
  </tr>
</table>

<div style="page-break-before: always;"></div>

<h2 style="font-size: 18pt; border-bottom: 3px solid #000; padding-bottom: 8px; margin-top: 30px;">玖、 專案經費報價明細表</h2>
<p style="text-indent: 24pt;">本團隊秉持永續經營與專案成功之最高指導原則，針對本專案之人力成本、軟硬體投資與各項間接費用進行嚴謹之成本估算。本專案總計報價為新台幣 <strong>${parsedBudget.toLocaleString()}</strong> 元整。詳細成本分析表如下：</p>

${quotationHtml}

<p style="margin-top: 60px; text-align: right; font-size: 16pt;"><strong>投標廠商印信：</strong>________________________</p>
<p style="margin-top: 20px; text-align: right; font-size: 16pt;"><strong>負責人印鑑：</strong>________________________</p>
<p style="margin-top: 20px; text-align: right; font-size: 14pt;">中 華 民 國 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 年 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 月 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 日</p>
`;
    } else {
      // Construction/General generic mega template fallback
      draft = `
<h1 style="text-align: center; font-size: 28pt; margin-bottom: 20px; font-weight: bold;">投標企劃暨服務建議書</h1>
<h2 style="text-align: center; font-size: 20pt; margin-bottom: 40px; color: #333;">專案名稱：${title}</h2>

<div style="border: 2px solid #000; padding: 20px; margin-bottom: 40px; background-color: #fcfcfc;">
  <p style="font-size: 14pt;"><strong>案號：</strong>${caseId}</p>
  <p style="font-size: 14pt;"><strong>採購類別：</strong>${type}</p>
  <p style="font-size: 14pt;"><strong>投標廠商：</strong>________________________</p>
  <p style="font-size: 14pt;"><strong>日期：</strong>${new Date().toLocaleDateString('zh-TW', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
</div>

<div style="page-break-before: always;"></div>

<h2 style="font-size: 18pt; border-bottom: 3px solid #000; padding-bottom: 8px; margin-top: 30px;">壹、 專案理解與背景分析</h2>
<p style="text-indent: 24pt;">本公司深知機關辦理「<strong>${title}</strong>」之核心價值與政策目的。本公司憑藉多年承攬政府機關相關業務之卓越實績與履約信譽，特籌組跨領域菁英專案團隊，針對採購需求說明書之各項規定，提出具備高度可行性、創新性與成本效益之全面性工作計畫。</p>

<h2 style="font-size: 18pt; border-bottom: 3px solid #000; padding-bottom: 8px; margin-top: 30px;">貳、 核心工作項目與執行策略 (PDCA 方法論)</h2>
<p style="text-indent: 24pt;">本團隊導入 ISO 9001 精神之 PDCA (Plan-Do-Check-Act) 管理循環，確保履約品質持續優化：</p>
<ul style="line-height: 2;">
  <li><strong>計畫 (Plan)：</strong>依據契約規範，提出詳實之工作執行計畫書與資源分配表。</li>
  <li><strong>執行 (Do)：</strong>建立標準化作業流程 (SOP)，確保前線執行人員作業一致性，降低人為疏漏。</li>
  <li><strong>查核 (Check)：</strong>設立獨立之內部稽核機制，每週產出績效追蹤報表，確保 KPI 達成率。</li>
  <li><strong>行動 (Act)：</strong>針對查核缺失，於 24 小時內提出矯正與預防措施 (CAPA)，避免問題重複發生。</li>
</ul>

<div style="page-break-before: always;"></div>

<h2 style="font-size: 18pt; border-bottom: 3px solid #000; padding-bottom: 8px; margin-top: 30px;">參、 履約團隊與專案組織架構</h2>
<p style="text-indent: 24pt;">本專案將動員本公司最具經驗之核心人員，所有進駐人員均簽署保密協定與廉政倫理規範聲明書：</p>
<table border="1" cellpadding="8" cellspacing="0" style="width: 100%; border-collapse: collapse; margin-top: 15px;">
  <tr style="background-color: #f2f2f2; font-weight: bold; text-align: center;">
    <td>職稱</td>
    <td>人數</td>
    <td>學經歷要求與專案職責</td>
  </tr>
  <tr>
    <td>專案計畫主持人</td>
    <td>1 名</td>
    <td>具備 10 年以上相關產業經驗。負責專案最高指導、資源調度與機關跨部門協調。</td>
  </tr>
  <tr>
    <td>專案經理 (PM)</td>
    <td>1 名</td>
    <td>具備 PMP 證照或 5 年管理經驗。駐點或全職掌握專案進度，擔任第一線聯絡窗口。</td>
  </tr>
  <tr>
    <td>專業執行專員</td>
    <td>數名</td>
    <td>依機關需求調派，負責第一線勤務執行、資料建檔與現場作業，具備相關專業證照。</td>
  </tr>
  <tr>
    <td>品質與工安衛督導</td>
    <td>1 名</td>
    <td>具備勞工安全衛生管理員資格，負責現場公安巡視與作業品質抽驗。</td>
  </tr>
</table>

<h2 style="font-size: 18pt; border-bottom: 3px solid #000; padding-bottom: 8px; margin-top: 30px;">肆、 緊急應變計畫與風險控管</h2>
<p style="text-indent: 24pt;">為防範不可抗力與突發事件影響履約，本公司制定嚴密之危機處理機制：</p>
<ol style="line-height: 2;">
  <li><strong>24小時緊急聯絡網：</strong>建立專案群組與免付費專線，確保 365 天 x 24 小時均能聯繫到決策層級。</li>
  <li><strong>人力備援機制：</strong>若發生人員離職或請長假，承諾於 3 個工作天內補足具備同等資格之人力。</li>
  <li><strong>天然災害應變：</strong>遇颱風、地震等天災，啟動業務連續性計畫 (BCP)，優先確保機關核心業務不中斷與人員安全。</li>
</ol>

<div style="page-break-before: always;"></div>

<h2 style="font-size: 18pt; border-bottom: 3px solid #000; padding-bottom: 8px; margin-top: 30px;">伍、 經費預算估算與報價明細</h2>
<p style="text-indent: 24pt;">本案報價總計新台幣 <strong>${parsedBudget.toLocaleString()}</strong> 元整。報價基礎係考量勞動基準法基本工資調漲、物價波動指數及專業服務之合理利潤。詳細明細如下表：</p>

${quotationHtml}

<p style="margin-top: 60px; text-align: right; font-size: 16pt;"><strong>投標廠商印信：</strong>________________________</p>
<p style="margin-top: 20px; text-align: right; font-size: 16pt;"><strong>負責人印鑑：</strong>________________________</p>
<p style="margin-top: 20px; text-align: right; font-size: 14pt;">中 華 民 國 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 年 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 月 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 日</p>
`;
    }

    const finalHtml = `
<div class="export-content-wrapper">
<style>
  .export-content-wrapper { font-family: 'Microsoft JhengHei', '微軟正黑體', '標楷體', Arial, sans-serif; line-height: 1.8; margin: 0; padding: 0; }
  .export-content-wrapper h1, .export-content-wrapper h2, .export-content-wrapper h3 { font-weight: bold; }
  .export-content-wrapper p { margin-bottom: 12px; }
  .export-content-wrapper table { break-inside: avoid; }
</style>
  ${draft}
</div>
`;

    return NextResponse.json({ content: finalHtml });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
