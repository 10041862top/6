"use client";

import { useState } from "react";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("crawler");
  const [keyword, setKeyword] = useState("");
  const [isCrawling, setIsCrawling] = useState(false);
  const [crawlerResults, setCrawlerResults] = useState<any[]>([]);
  const [crawlerError, setCrawlerError] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  // Generator State
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedDraft, setGeneratedDraft] = useState("");
  const [selectedTender, setSelectedTender] = useState<any>(null);
  const [selectedTemplate, setSelectedTemplate] = useState("general");

  const handleCrawl = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!keyword.trim()) return;

    setIsCrawling(true);
    setCrawlerError("");
    setCrawlerResults([]);
    setHasSearched(true);

    try {
      const response = await fetch(`/api/crawl?keyword=${encodeURIComponent(keyword)}`);
      const data = await response.json();

      if (response.ok) {
        setCrawlerResults(data.results || []);
      } else {
        setCrawlerError(data.error || "爬取失敗");
      }
    } catch (err: any) {
      setCrawlerError("網路連線錯誤：" + err.message);
    } finally {
      setIsCrawling(false);
    }
  };

  const handleGenerateClick = async (tender: any) => {
    setActiveTab("generator");
    setSelectedTender(tender);
    setGeneratedDraft("");
    setIsGenerating(true);

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...tender, template: selectedTemplate })
      });
      const data = await res.json();
      if (res.ok) {
        setGeneratedDraft(data.content);
      } else {
        setGeneratedDraft("生成失敗：" + data.error);
      }
    } catch (err: any) {
      setGeneratedDraft("網路連線錯誤：" + err.message);
    } finally {
      setIsGenerating(false);
    }
  };

  const exportToWord = () => {
    if (!generatedDraft) return;
    
    // Add Microsoft Word metadata so it opens correctly as a Word document
    const header = "<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'><head><meta charset='utf-8'><title>Export HTML to Word</title></head><body>";
    const footer = "</body></html>";
    const sourceHTML = header + generatedDraft + footer;
    
    const source = 'data:application/vnd.ms-word;charset=utf-8,' + encodeURIComponent(sourceHTML);
    const fileDownload = document.createElement("a");
    document.body.appendChild(fileDownload);
    fileDownload.href = source;
    fileDownload.download = `${selectedTender?.title || '標案服務建議書'}.doc`;
    fileDownload.click();
    document.body.removeChild(fileDownload);
  };

  return (
    <div className="app-container">
      {/* Sidebar Navigation */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="sidebar-title">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent-gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
            政府採購整合中心
          </div>
        </div>
        <nav className="sidebar-nav">
          <div 
            className={`nav-item ${activeTab === "crawler" ? "active" : ""}`}
            onClick={() => setActiveTab("crawler")}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            即時標案爬蟲
          </div>
          <div 
            className={`nav-item ${activeTab === "viewer" ? "active" : ""}`}
            onClick={() => setActiveTab("viewer")}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
            </svg>
            歷年標案查詢
          </div>
          <div 
            className={`nav-item ${activeTab === "graph" ? "active" : ""}`}
            onClick={() => setActiveTab("graph")}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
            </svg>
            台灣公司關係圖
          </div>
          <div 
            className={`nav-item ${activeTab === "generator" ? "active" : ""}`}
            onClick={() => setActiveTab("generator")}
            style={{ marginTop: 'auto', marginBottom: '2rem' }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline>
            </svg>
            智能提案生成機
          </div>
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="main-content">
        <header className="page-header">
          {activeTab === "crawler" && (
            <>
              <h1 className="page-title">即時標案爬蟲</h1>
              <p className="page-description">直接從政府電子採購網抓取最新可投標案件</p>
            </>
          )}
          {activeTab === "viewer" && (
            <>
              <h1 className="page-title">歷年標案查詢</h1>
              <p className="page-description">透過公開資料 API 查詢過去的標案紀錄</p>
            </>
          )}
          {activeTab === "graph" && (
            <>
              <h1 className="page-title">台灣公司關係圖</h1>
              <p className="page-description">探索全台公司與董監事背後的關聯網絡</p>
            </>
          )}
          {activeTab === "generator" && (
            <>
              <h1 className="page-title">智能提案生成機</h1>
              <p className="page-description">利用您的專屬知識庫，結合 AI 自動草擬標案服務建議書</p>
            </>
          )}
        </header>

        <div className="content-area">
          {activeTab === "crawler" && (
            <div className="glass-card">
              <form onSubmit={handleCrawl} className="input-group">
                <label className="input-label">請輸入關鍵字 (例如: 室內裝修、新建工程)</label>
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <input 
                    type="text" 
                    className="text-input" 
                    style={{ flex: 1 }}
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    placeholder="輸入關鍵字..."
                    required
                  />
                  <button type="submit" className="btn btn-primary" disabled={isCrawling}>
                    {isCrawling ? <span className="loader"></span> : '即時搜尋'}
                  </button>
                </div>
              </form>

              {crawlerError && (
                <div className="badge badge-red" style={{ marginTop: '1rem' }}>
                  {crawlerError}
                </div>
              )}

              {hasSearched && !isCrawling && !crawlerError && crawlerResults.length === 0 && (
                <p style={{ color: 'var(--text-secondary)', marginTop: '2rem', textAlign: 'center' }}>
                  找不到與「{keyword}」相關且可投標的案件。
                </p>
              )}

              {crawlerResults.length > 0 && (
                <div style={{ overflowX: 'auto', marginTop: '2rem' }}>
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>案號</th>
                        <th>標案名稱</th>
                        <th>預算金額</th>
                        <th>截止投標</th>
                        <th>剩餘天數</th>
                      </tr>
                    </thead>
                    <tbody>
                      {crawlerResults.map((item, index) => (
                        <tr 
                          key={index} 
                          onClick={() => handleGenerateClick(item)}
                          style={{ cursor: 'pointer' }}
                          title="點擊以使用 AI 產生提案草稿"
                        >
                          <td style={{ fontWeight: '500', color: 'var(--accent-gold)' }}>{item.caseId}</td>
                          <td style={{ maxWidth: '350px' }}>
                            <div style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', fontSize: '1.1rem', marginBottom: '0.25rem' }}>
                              {item.title}
                            </div>
                            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                              <span className="badge badge-blue">{item.type}</span>
                              <a 
                                href={item.viewLink} 
                                target="_blank" 
                                rel="noreferrer" 
                                onClick={(e) => e.stopPropagation()} 
                                style={{ color: 'var(--accent-gold)', fontSize: '0.85rem', textDecoration: 'underline' }}
                              >
                                開啟官網 ↗
                              </a>
                            </div>
                          </td>
                          <td style={{ fontWeight: 'bold' }}>{item.budget}</td>
                          <td>{item.deadline}</td>
                          <td>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                              <span className={`badge ${Number(item.remainingDays) < 3 ? 'badge-red' : Number(item.remainingDays) < 7 ? 'badge-orange' : 'badge-green'}`}>
                                {item.remainingDays} 天
                              </span>
                              <span style={{ color: 'var(--accent-gold)', fontSize: '0.9rem', opacity: 0.8 }}>✨ 點擊產草稿</span>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {activeTab === "viewer" && (
            <div className="glass-card" style={{ padding: 0, height: 'calc(100vh - 180px)', overflow: 'hidden' }}>
              <iframe 
                src="https://openfunltd.github.io/pcc-viewer/" 
                style={{ width: '100%', height: '100%', border: 'none', borderRadius: '1.5rem' }}
                title="歷年標案查詢"
              />
            </div>
          )}

          {activeTab === "graph" && (
            <div className="glass-card" style={{ padding: 0, height: 'calc(100vh - 180px)', overflow: 'hidden' }}>
              <iframe 
                src="https://company-graph.g0v.ronny.tw/" 
                style={{ width: '100%', height: '100%', border: 'none', borderRadius: '1.5rem' }}
                title="台灣公司關係圖"
              />
            </div>
          )}

          {activeTab === "generator" && (
            <div style={{ display: 'flex', gap: '1.5rem', height: 'calc(100vh - 180px)' }}>
              
              {/* 左側：標案詳細規格 (Iframe Proxy) */}
              <div className="glass-card" style={{ flex: 1, padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                <div style={{ padding: '1rem 1.5rem', borderBottom: '1px solid rgba(255,255,255,0.05)', backgroundColor: 'rgba(0,0,0,0.2)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h2 style={{ fontSize: '1.1rem', color: 'var(--text-primary)', margin: 0 }}>📋 標案詳細規格</h2>
                  {selectedTender && (
                    <a href={selectedTender.viewLink} target="_blank" rel="noreferrer" style={{ color: 'var(--accent-gold)', fontSize: '0.85rem', textDecoration: 'underline' }}>
                      另開視窗 ↗
                    </a>
                  )}
                </div>
                {selectedTender ? (
                  <iframe 
                    src={`/api/proxy-tender?url=${encodeURIComponent(selectedTender.viewLink)}`} 
                    style={{ flex: 1, width: '100%', border: 'none', backgroundColor: '#fff' }}
                    title="標案詳細網頁"
                  />
                ) : (
                  <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)' }}>
                    請先從「即時標案爬蟲」挑選標案
                  </div>
                )}
              </div>

              {/* 右側：模板與 AI 生成 */}
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1.5rem', overflowY: 'auto', paddingRight: '0.5rem' }}>
                
                {/* 1. 選擇範本庫 */}
                <div className="glass-card" style={{ padding: '1.5rem', flexShrink: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <h2 style={{ fontSize: '1.1rem', color: 'var(--accent-gold)', margin: 0 }}>1. 選擇提案範本</h2>
                    <button onClick={() => selectedTender && handleGenerateClick(selectedTender)} className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }} disabled={!selectedTender || isGenerating}>
                      重新套用生成器
                    </button>
                  </div>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.5rem' }}>
                    <div 
                      onClick={() => setSelectedTemplate("general")}
                      style={{ padding: '0.75rem', backgroundColor: selectedTemplate === "general" ? 'rgba(212, 175, 55, 0.15)' : 'rgba(255,255,255,0.02)', border: `1px solid ${selectedTemplate === "general" ? 'var(--accent-gold)' : 'rgba(255,255,255,0.05)'}`, borderRadius: '0.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', transition: 'all 0.2s' }}
                    >
                      <span style={{ fontSize: '0.9rem' }}>🏢 一般勞務採購</span>
                      {selectedTemplate === "general" && <span className="badge badge-orange" style={{ padding: '0.2rem 0.5rem', fontSize: '0.7rem', backgroundColor: 'var(--accent-gold)', color: '#000', border: 'none' }}>使用中</span>}
                    </div>
                    <div 
                      onClick={() => setSelectedTemplate("software")}
                      style={{ padding: '0.75rem', backgroundColor: selectedTemplate === "software" ? 'rgba(212, 175, 55, 0.15)' : 'rgba(255,255,255,0.02)', border: `1px solid ${selectedTemplate === "software" ? 'var(--accent-gold)' : 'rgba(255,255,255,0.05)'}`, borderRadius: '0.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', transition: 'all 0.2s' }}
                    >
                      <span style={{ fontSize: '0.9rem' }}>💻 資訊軟體服務</span>
                      {selectedTemplate === "software" && <span className="badge badge-orange" style={{ padding: '0.2rem 0.5rem', fontSize: '0.7rem', backgroundColor: 'var(--accent-gold)', color: '#000', border: 'none' }}>使用中</span>}
                    </div>
                    <div 
                      onClick={() => setSelectedTemplate("construction")}
                      style={{ padding: '0.75rem', backgroundColor: selectedTemplate === "construction" ? 'rgba(212, 175, 55, 0.15)' : 'rgba(255,255,255,0.02)', border: `1px solid ${selectedTemplate === "construction" ? 'var(--accent-gold)' : 'rgba(255,255,255,0.05)'}`, borderRadius: '0.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', transition: 'all 0.2s', gridColumn: 'span 2' }}
                    >
                      <span style={{ fontSize: '0.9rem' }}>🏗️ 工程與室內裝修建議書</span>
                      {selectedTemplate === "construction" && <span className="badge badge-orange" style={{ padding: '0.2rem 0.5rem', fontSize: '0.7rem', backgroundColor: 'var(--accent-gold)', color: '#000', border: 'none' }}>使用中</span>}
                    </div>
                  </div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.75rem', margin: '0.75rem 0 0 0' }}>
                    或是 <span style={{ color: 'var(--accent-blue)', cursor: 'pointer', textDecoration: 'underline' }}>上傳自訂範本...</span>
                  </p>
                </div>

                {/* 2. AI 草稿預覽 */}
                <div className="glass-card" style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '1.5rem', minHeight: '400px' }}>
                  <h2 style={{ fontSize: '1.1rem', color: 'var(--accent-gold)', marginBottom: '1rem', margin: 0 }}>
                    2. AI 草稿預覽 {selectedTender ? `(${selectedTender.title.substring(0, 15)}...)` : ''}
                  </h2>
                  
                  <div style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', borderRadius: '0.75rem', padding: '1.25rem', border: '1px solid rgba(255,255,255,0.05)', overflowY: 'auto', whiteSpace: 'pre-wrap', lineHeight: '1.8' }}>
                    {isGenerating ? (
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--text-secondary)' }}>
                        <div className="loader" style={{ width: '36px', height: '36px', marginBottom: '1rem', borderColor: 'rgba(212, 175, 55, 0.2)', borderTopColor: 'var(--accent-gold)' }}></div>
                        <p style={{ fontSize: '0.9rem' }}>正在讀取左側條件並為您產生草稿...</p>
                      </div>
                    ) : generatedDraft ? (
                      <div style={{ fontSize: '0.95rem', color: '#ccc' }} dangerouslySetInnerHTML={{ __html: generatedDraft }} />
                    ) : (
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                        請先挑選標案，並點擊上方重新套用生成器。
                      </div>
                    )}
                  </div>

                  {generatedDraft && !isGenerating && (
                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1rem' }}>
                      <button 
                        onClick={() => { navigator.clipboard.writeText(generatedDraft.replace(/<[^>]*>?/gm, '')); alert('已複製純文字大綱！'); }}
                        className="btn" 
                        style={{ padding: '0.5rem 1rem', fontSize: '0.9rem', backgroundColor: 'transparent', border: '1px solid var(--text-secondary)', color: 'var(--text-primary)' }}
                      >
                        複製
                      </button>
                      <button 
                        onClick={exportToWord}
                        className="btn btn-primary" 
                        style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}
                      >
                        匯出 Word
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
