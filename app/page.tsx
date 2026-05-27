'use client'

import { useState } from 'react'

type Grade = 'std' | 'mid' | 'high'
type EstType = 'kitchen' | 'bath' | 'exterior' | 'roof' | 'floor' | 'water'

const gradeMultiplier: Record<Grade, number> = { std: 1.0, mid: 1.35, high: 1.75 }
const baseUnit: Record<EstType, { mat: number; lab: number }> = {
  kitchen: { mat: 18000, lab: 28000 },
  bath: { mat: 22000, lab: 32000 },
  exterior: { mat: 3500, lab: 5500 },
  roof: { mat: 8000, lab: 12000 },
  floor: { mat: 9000, lab: 11000 },
  water: { mat: 25000, lab: 40000 },
}

const gradeOptions: { key: Grade; label: string; desc: string }[] = [
  { key: 'std', label: 'スタンダード', desc: 'コスパ重視' },
  { key: 'mid', label: 'ミドル', desc: 'バランス型' },
  { key: 'high', label: 'プレミアム', desc: 'こだわり派' },
]

const faqs = [
  { q: 'LINEを使っていない職人でも使えますか？', a: 'はい、LINEをお持ちでない方向けにWeb版の入力フォームもご用意しています。ただし、LINEからの入力が最もカンタンで、ほとんどの職人さんはそのまま使いはじめていただけます。' },
  { q: 'Stripe決済手数料は誰が負担するのですか？', a: 'Stripe手数料（3.6%）は工事代金に対してかかり、工務店様のご負担となります。見積書に決済手数料相当額を加算して施主に転嫁する方法、または銀行振込と選択制にする方法など、柔軟に対応できます。' },
  { q: 'IT導入補助金の対象になりますか？', a: 'はい、デジタル化・AI導入補助金2026の対象ツールとして登録申請中です。通常枠（最大補助額225万円・補助率1/2）、またはインボイス枠（受発注＋決済2機能、補助率最大2/3）での申請が可能です。申請サポートも承ります。' },
  { q: '電子契約は法的に有効ですか？', a: 'はい。タイムスタンプ付きの電子署名で締結し、電子帳簿保存法に準拠した保存を行います。建設業法に基づく工事請負契約書の電子化に対応しており、法的効力があります。' },
  { q: 'データのセキュリティは大丈夫ですか？', a: '通信はすべてSSL/TLS暗号化。写真・報告書・契約書はAWS上に暗号化保存されます。2段階認証にも対応しており、万一の紛失・盗難時もデータは保護されます。' },
]

function fmt(n: number): string {
  return '¥' + Math.round(n).toLocaleString('ja-JP')
}

export default function Home() {
  const [grade, setGrade] = useState<Grade>('std')
  const [area, setArea] = useState(15)
  const [estType, setEstType] = useState<EstType>('kitchen')
  const [estAge, setEstAge] = useState(1.1)
  const [openFaqs, setOpenFaqs] = useState<Set<number>>(new Set([0]))
  const [company, setCompany] = useState('')
  const [personName, setPersonName] = useState('')
  const [email, setEmail] = useState('')
  const [formError, setFormError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const b = baseUnit[estType]
  const gm = gradeMultiplier[grade]
  const mat = b.mat * area * gm * estAge
  const lab = b.lab * area * gm * estAge
  const misc = (mat + lab) * 0.15
  const sub = mat + lab + misc
  const tax = sub * 0.1
  const total = sub + tax
  const totalMax = total * 1.33

  const toggleFaq = (index: number) => {
    setOpenFaqs(prev => {
      const next = new Set(prev)
      if (next.has(index)) next.delete(index)
      else next.add(index)
      return next
    })
  }

  const submitDemo = () => {
    if (!company || !personName || !email) {
      setFormError('会社名・担当者名・メールアドレスはすべて必須です。')
      return
    }
    const emailReg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailReg.test(email)) {
      setFormError('メールアドレスの形式が正しくありません。')
      return
    }
    setFormError('')
    setSubmitting(true)
    setTimeout(() => {
      setSubmitting(false)
      setSubmitted(true)
    }, 1200)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') submitDemo()
  }

  return (
    <>
      {/* NAV */}
      <nav>
        <div className="logo en">現場<em>クラウド</em></div>
        <div className="nav-r">
          <a href="#how">使い方</a>
          <a href="#features">機能</a>
          <a href="#estimate">見積もり</a>
          <a href="#pricing">料金</a>
          <a href="#faq">よくある質問</a>
          <a href="#cta" className="nav-cta">無料デモを申し込む →</a>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-inner">
          <div>
            <div className="hero-kicker"><span className="blink"></span>建設・工務店・リフォーム業向け</div>
            <h1>職人がLINEで<br />送るだけ。<br /><span className="accent">AIが全部やる。</span></h1>
            <p className="hero-lead">報告書・請求・契約・入金管理まで、現場業務をまるごとデジタル化。ITが苦手な職人でも、LINEだけで完結します。</p>
            <div className="hero-btns">
              <a href="#cta" className="btn btn-main">無料デモを申し込む →</a>
              <a href="#how" className="btn btn-sub">使い方を見る</a>
            </div>
            <div className="hero-trust">
              <span>初期費用ゼロ</span>
              <span>スマホだけで完結</span>
              <span>インボイス対応</span>
              <span>電子契約対応</span>
              <span>自動見積もり</span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="phone-wrap">
              <div className="phone-screen">
                <div className="phone-header">
                  <div className="phone-header-icon">🏗</div>
                  <div className="phone-header-text">
                    <div className="phone-header-title">現場クラウド 公式</div>
                    <div className="phone-header-sub">● オンライン</div>
                  </div>
                </div>
                <div className="chat-area">
                  <div className="msg-wrap">
                    <div className="msg-avatar avatar-user">山</div>
                    <div className="bubble bubble-user">田中様邸のキッチン解体完了しました。水道管の腐食あったので交換も実施。写真3枚送ります📸</div>
                  </div>
                  <div className="bubble-system">🤖 AI解析中... 報告書を生成しています</div>
                  <div className="msg-wrap right">
                    <div className="msg-avatar avatar-ai">AI</div>
                    <div className="bubble bubble-ai">
                      ✅ 施工報告書を自動生成しました！
                      <div className="pdf-card">
                        <div className="pdf-card-title">📄 施工日報 #047</div>
                        <div className="pdf-row"><span>案件</span><span>田中様邸</span></div>
                        <div className="pdf-row"><span>施工箇所</span><span>キッチン</span></div>
                        <div className="pdf-row"><span>作業内容</span><span>解体・水道管交換</span></div>
                        <div className="pdf-row"><span>写真</span><span>3枚添付</span></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PAIN */}
      <section className="pain">
        <div className="pain-inner">
          <div className="section-label">こんな悩みありませんか？</div>
          <h2 className="section-title" style={{ color: '#fff' }}>現場の&quot;紙・電話・Excel地獄&quot;<br />もう終わりにしませんか</h2>
          <div className="pain-grid">
            <div className="pain-card">
              <div className="pain-icon">📝</div>
              <div className="pain-title">報告書の手書きが毎日大変</div>
              <div className="pain-desc">現場から帰ってから手書き・Excel入力。残業が増え、記入漏れやミスも多発。写真の整理だけで1時間。</div>
            </div>
            <div className="pain-card">
              <div className="pain-icon">💸</div>
              <div className="pain-title">請求書の発行・回収が面倒</div>
              <div className="pain-desc">Excelで請求書を作成→郵送→入金確認を電話で催促。未回収のまま次の案件に進んでしまう。</div>
            </div>
            <div className="pain-card">
              <div className="pain-icon">📋</div>
              <div className="pain-title">契約書が紙でバラバラ</div>
              <div className="pain-desc">工事請負契約書を郵送でやり取り。紛失リスク・押印の手間・原本管理の煩雑さが悩みの種。</div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW */}
      <section className="how" id="how">
        <div className="how-inner">
          <div className="section-label">使い方</div>
          <h2 className="section-title">受注から入金まで、全部つながる</h2>
          <p className="section-sub" style={{ color: 'var(--ink2)' }}>問い合わせ受付から施工完了・入金確認まで、1つのシステムで完結します。</p>
          <div className="steps">
            <div className="step">
              <div className="step-num">1</div>
              <div className="step-body">
                <div className="step-title">お客さまの情報を登録（CRM）</div>
                <div className="step-desc">施主の名前・住所・要望・商談経緯を登録。過去の工事履歴・対応記録もまとめて管理できます。リフォームの追加受注にもすぐ活かせます。</div>
                <span className="step-tag">顧客管理・販売支援</span>
              </div>
            </div>
            <div className="step">
              <div className="step-num">2</div>
              <div className="step-body">
                <div className="step-title">AI自動見積 → 電子契約でその場で締結</div>
                <div className="step-desc">工事種別・面積を入力するとAIが見積書を自動生成。そのまま工事請負契約書をLINE・メールで送付し、施主がスマホでサイン → 即締結。郵送・押印が一切不要になります。</div>
                <span className="step-tag">見積・受発注管理</span>
                <span className="step-tag p" style={{ marginLeft: '6px' }}>電子契約</span>
              </div>
            </div>
            <div className="step">
              <div className="step-num">3</div>
              <div className="step-body">
                <div className="step-title">着手金の請求 → スマホで支払い完了</div>
                <div className="step-desc">適格請求書（インボイス）を発行し、決済リンクをLINEで送付。施主がクレジットカードで支払うと自動で入金確認・消込まで完了します。</div>
                <span className="step-tag b">受発注・決済（インボイス対応）</span>
              </div>
            </div>
            <div className="step">
              <div className="step-num">4</div>
              <div className="step-body">
                <div className="step-title">職人がLINEで報告 → AIが報告書を自動作成</div>
                <div className="step-desc">「田中様邸 キッチン解体完了」とテキスト＋写真をLINEに送るだけ。生成AIが内容を解析し、施工報告書PDFを数秒で自動生成。職人の入力作業はゼロです。</div>
                <span className="step-tag">AI施工管理（生成AI搭載）</span>
              </div>
            </div>
            <div className="step">
              <div className="step-num">5</div>
              <div className="step-body">
                <div className="step-title">完工後の最終請求 → 即入金</div>
                <div className="step-desc">施工完了後、最終請求書を発行して決済リンクを送付。売掛の管理・未収金の催促通知も自動化。入金確認の電話連絡が不要になります。</div>
                <span className="step-tag b">売掛・資金回収管理</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features" id="features">
        <div className="features-inner">
          <div className="section-label">機能一覧</div>
          <h2 className="section-title">現場DXに必要な機能が全部入り</h2>
          <p className="section-sub" style={{ color: 'var(--ink2)' }}>4つの業務プロセスをカバー。バラバラなツールを使い分ける必要がなくなります。</p>
          <div className="feat-grid">
            <div className="feat-card">
              <div className="feat-ic">🤖</div>
              <div className="feat-title">AI報告書自動生成</div>
              <div className="feat-desc">LINEに送ったテキスト・写真を生成AIが解析し、施工報告書PDFを自動作成。職人の事務作業を90%削減します。</div>
              <span className="ai-tag">生成AI搭載</span>
            </div>
            <div className="feat-card">
              <div className="feat-ic">🧮</div>
              <div className="feat-title">自動見積もり生成</div>
              <div className="feat-desc">工事種別・施工面積・材料グレードを入力するだけでAIが見積書を自動生成。過去の工事実績データをもとに精度の高い金額を提案します。</div>
              <span className="ai-tag">生成AI搭載</span>
            </div>
            <div className="feat-card">
              <div className="feat-ic">📸</div>
              <div className="feat-title">写真・工事台帳管理</div>
              <div className="feat-desc">現場写真を案件・工程別に自動整理・保存。出来形管理記録として電子保存でき、紙ファイルが不要になります。</div>
            </div>
            <div className="feat-card">
              <div className="feat-ic">👥</div>
              <div className="feat-title">顧客管理（CRM）</div>
              <div className="feat-desc">施主情報・商談履歴・対応記録を一元管理。リピート顧客の傾向分析やアフターフォローを自動化します。</div>
            </div>
            <div className="feat-card">
              <div className="feat-ic">📄</div>
              <div className="feat-title">見積・請求書作成</div>
              <div className="feat-desc">テンプレートから数分で見積書・適格請求書（インボイス）を作成。登録番号・税率も自動で記載されます。</div>
              <span className="inv-tag">インボイス対応</span>
            </div>
            <div className="feat-card">
              <div className="feat-ic">💳</div>
              <div className="feat-title">オンライン決済（Stripe）</div>
              <div className="feat-desc">請求書に決済リンクを添付し、施主がスマホで支払い完了。クレジットカード・銀行振込に対応します。</div>
              <span className="inv-tag">インボイス対応</span>
            </div>
            <div className="feat-card">
              <div className="feat-ic">✍️</div>
              <div className="feat-title">電子契約</div>
              <div className="feat-desc">工事請負契約書の作成・送付・電子署名をシステム上で完結。タイムスタンプ付きで法的効力があります。</div>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="pricing" id="pricing">
        <div className="pricing-inner">
          <div className="section-label">料金プラン</div>
          <h2 className="section-title">シンプルな月額制</h2>
          <p className="section-sub" style={{ color: 'var(--ink2)' }}>全プラン税抜表示。</p>
          <div className="plan-grid">
            <div className="plan featured" style={{ maxWidth: '560px', margin: '0 auto' }}>
              <div className="plan-badge">現場クラウド プロプラン</div>
              <div className="plan-name">プロ</div>
              <div><span className="plan-price en">49,800</span><span className="plan-unit">円/月（税抜）</span></div>
              <div className="plan-annual">年額 597,600円（税抜）</div>
              <div className="plan-target">〜5名・案件数無制限・全機能利用</div>
              <hr className="plan-divider" />
              <div className="plan-features">
                {['AI報告書自動生成','AI自動見積もり生成','施工管理・日報・写真管理','顧客管理（CRM）','請求書・受発注管理','Stripe決済・インボイス対応','電子契約','ダッシュボード・進捗管理','クラウドストレージ（写真・PDF）'].map(f => (
                  <div key={f} className="plan-feat"><span className="ck">✓</span><span>{f}</span></div>
                ))}
              </div>
              <a href="#cta" className="plan-cta">無料デモを申し込む →</a>
            </div>
          </div>
        </div>
      </section>

      {/* ESTIMATE SIMULATOR */}
      <section style={{ padding: '80px 32px', background: 'var(--bg)' }} id="estimate">
        <div style={{ maxWidth: '1080px', margin: '0 auto' }}>
          <div className="section-label">自動見積もりシミュレーター</div>
          <h2 className="section-title">工事の概算金額をAIが即算出</h2>
          <p className="section-sub" style={{ color: 'var(--ink2)' }}>工種・面積・グレードを選ぶだけで見積書を自動生成。実際の導入後はLINEからも起動できます。</p>

          <div className="est-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px', marginTop: '48px', alignItems: 'start' }}>
            {/* 入力パネル */}
            <div style={{ background: '#fff', borderRadius: '20px', border: '1.5px solid #e0e7ef', padding: '32px' }}>
              <div style={{ fontSize: '15px', fontWeight: 700, marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ width: '28px', height: '28px', background: 'var(--g)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '13px', fontWeight: 900 }}>1</span>
                工事情報を入力
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: 700, color: 'var(--ink2)', display: 'block', marginBottom: '6px' }}>工事種別</label>
                  <select
                    value={estType}
                    onChange={e => setEstType(e.target.value as EstType)}
                    style={{ width: '100%', padding: '10px 14px', borderRadius: '10px', border: '1.5px solid #d0d8e0', fontSize: '14px', background: '#fff', color: 'var(--ink)' }}
                  >
                    <option value="kitchen">キッチンリフォーム</option>
                    <option value="bath">浴室リノベーション</option>
                    <option value="exterior">外壁塗装</option>
                    <option value="roof">屋根修繕</option>
                    <option value="floor">フローリング張替え</option>
                    <option value="water">水回り一括</option>
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: 700, color: 'var(--ink2)', display: 'block', marginBottom: '6px' }}>施工面積（㎡）</label>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <input
                      type="range" min={5} max={100} value={area} step={5}
                      style={{ flex: 1 }}
                      onChange={e => setArea(parseInt(e.target.value))}
                    />
                    <span style={{ fontSize: '15px', fontWeight: 700, minWidth: '50px', color: 'var(--g)' }}>{area}㎡</span>
                  </div>
                </div>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: 700, color: 'var(--ink2)', display: 'block', marginBottom: '6px' }}>グレード</label>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '8px' }}>
                    {gradeOptions.map(({ key, label, desc }) => (
                      <div
                        key={key}
                        onClick={() => setGrade(key)}
                        style={{
                          padding: '10px', borderRadius: '10px', textAlign: 'center', cursor: 'pointer',
                          border: grade === key ? '1.5px solid var(--g)' : '1.5px solid #d0d8e0',
                          background: grade === key ? 'var(--gl)' : 'transparent',
                        }}
                      >
                        <div style={{ fontSize: '12px', fontWeight: 700, color: grade === key ? 'var(--gd)' : 'var(--ink2)' }}>{label}</div>
                        <div style={{ fontSize: '10px', color: 'var(--ink3)', marginTop: '2px' }}>{desc}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: 700, color: 'var(--ink2)', display: 'block', marginBottom: '6px' }}>築年数</label>
                  <select
                    value={estAge}
                    onChange={e => setEstAge(parseFloat(e.target.value))}
                    style={{ width: '100%', padding: '10px 14px', borderRadius: '10px', border: '1.5px solid #d0d8e0', fontSize: '14px', background: '#fff', color: 'var(--ink)' }}
                  >
                    <option value={1}>〜10年（新しめ）</option>
                    <option value={1.1}>10〜20年</option>
                    <option value={1.2}>20〜30年</option>
                    <option value={1.35}>30年以上（追加工事の可能性あり）</option>
                  </select>
                </div>
              </div>
            </div>

            {/* 結果パネル */}
            <div>
              <div style={{ background: '#fff', borderRadius: '20px', border: '1.5px solid #e0e7ef', padding: '32px', marginBottom: '16px' }}>
                <div style={{ fontSize: '15px', fontWeight: 700, marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ width: '28px', height: '28px', background: 'var(--g)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '13px', fontWeight: 900 }}>2</span>
                  AI概算見積もり結果
                </div>
                <div style={{ background: 'var(--bg)', borderRadius: '14px', padding: '20px', marginBottom: '16px' }}>
                  <div style={{ fontSize: '12px', color: 'var(--ink3)', marginBottom: '8px' }}>概算金額（税込）</div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                    <span style={{ fontSize: '36px', fontWeight: 900, color: 'var(--g)', fontFamily: 'Inter,sans-serif' }}>{fmt(total)}</span>
                    <span style={{ fontSize: '13px', color: 'var(--ink3)' }}>〜</span>
                    <span style={{ fontSize: '24px', fontWeight: 700, color: 'var(--ink2)', fontFamily: 'Inter,sans-serif' }}>{fmt(totalMax)}</span>
                  </div>
                  <div style={{ fontSize: '11px', color: 'var(--ink3)', marginTop: '6px' }}>※ 現地確認後に正式見積もりをご提示します</div>
                </div>
                {[
                  { label: '材料費', value: mat },
                  { label: '施工費・人件費', value: lab },
                  { label: '諸経費（現場管理費等）', value: misc },
                  { label: '消費税（10%）', value: tax },
                ].map((row, i, arr) => (
                  <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '9px 0', borderBottom: i < arr.length - 1 ? '1px solid var(--bg)' : 'none', fontSize: '13px' }}>
                    <span style={{ color: 'var(--ink2)' }}>{row.label}</span>
                    <span style={{ fontWeight: 700, fontFamily: 'Inter,sans-serif' }}>{fmt(row.value)}</span>
                  </div>
                ))}
                {estAge >= 1.2 && (
                  <div style={{ marginTop: '12px', padding: '10px 14px', background: '#fff9ed', border: '1px solid #fde68a', borderRadius: '10px', fontSize: '12px', color: '#78350f' }}>
                    ⚠️ 築20年以上のため、給排水管・下地補修等の追加工事が発生する可能性があります。
                  </div>
                )}
              </div>
              <button
                onClick={() => alert('デモ環境のため、実際の見積書PDF生成は本システム導入後にご利用いただけます。')}
                style={{ width: '100%', padding: '14px', background: 'var(--g)', color: '#fff', border: 'none', borderRadius: '12px', fontSize: '15px', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
              >
                📄 見積書PDFを生成する
              </button>
              <div style={{ textAlign: 'center', fontSize: '11px', color: 'var(--ink3)', marginTop: '8px' }}>導入後はLINEからワンタップで起動できます</div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="faq" id="faq">
        <div className="faq-inner">
          <div className="section-label">よくある質問</div>
          <h2 className="section-title" style={{ fontSize: '30px' }}>FAQ</h2>
          <div className="faq-list">
            {faqs.map((faq, index) => (
              <div key={index} className={`faq-item${openFaqs.has(index) ? ' open' : ''}`}>
                <div className="faq-q" onClick={() => toggleFaq(index)}>
                  <span>{faq.q}</span>
                  <span className="faq-icon">+</span>
                </div>
                <div className="faq-a">{faq.a}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-sec" id="cta">
        <h2>無料デモを<br />申し込む</h2>
        <p>フォームを送信するとデモ画面のURLをメールでお送りします。担当者から1営業日以内にご連絡します。</p>
        <div style={{ maxWidth: '480px', margin: '0 auto' }}>
          {!submitted ? (
            <div style={{ background: 'rgba(255,255,255,.1)', border: '1px solid rgba(255,255,255,.2)', borderRadius: '20px', padding: '32px', textAlign: 'left' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: 700, color: 'rgba(255,255,255,.7)', display: 'block', marginBottom: '6px' }}>
                    会社名 <span style={{ color: '#fca5a5' }}>*</span>
                  </label>
                  <input className="cta-input" type="text" placeholder="例：田中建設株式会社"
                    value={company} onChange={e => setCompany(e.target.value)} onKeyDown={handleKeyDown} />
                </div>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: 700, color: 'rgba(255,255,255,.7)', display: 'block', marginBottom: '6px' }}>
                    担当者名 <span style={{ color: '#fca5a5' }}>*</span>
                  </label>
                  <input className="cta-input" type="text" placeholder="例：山田 太郎"
                    value={personName} onChange={e => setPersonName(e.target.value)} onKeyDown={handleKeyDown} />
                </div>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: 700, color: 'rgba(255,255,255,.7)', display: 'block', marginBottom: '6px' }}>
                    メールアドレス <span style={{ color: '#fca5a5' }}>*</span>
                  </label>
                  <input className="cta-input" type="email" placeholder="例：yamada@tanaka-kensetsu.co.jp"
                    value={email} onChange={e => setEmail(e.target.value)} onKeyDown={handleKeyDown} />
                </div>
                {formError && (
                  <div style={{ padding: '10px 14px', background: 'rgba(239,68,68,.2)', border: '1px solid rgba(239,68,68,.4)', borderRadius: '8px', fontSize: '12px', color: '#fca5a5' }}>
                    {formError}
                  </div>
                )}
                <button
                  onClick={submitDemo}
                  disabled={submitting}
                  style={{ width: '100%', padding: '14px', background: '#fff', color: 'var(--gd)', border: 'none', borderRadius: '12px', fontSize: '15px', fontWeight: 700, cursor: submitting ? 'not-allowed' : 'pointer', opacity: submitting ? 0.7 : 1, transition: 'all .2s', marginTop: '4px' }}
                >
                  {submitting ? '送信中...' : 'デモ画面のURLを受け取る →'}
                </button>
                <div style={{ fontSize: '11px', color: 'rgba(255,255,255,.4)', textAlign: 'center', lineHeight: 1.6 }}>
                  送信後、入力いただいたメールアドレスにデモURLをお送りします。<br />スパムメールではありませんのでご確認ください。
                </div>
              </div>
            </div>
          ) : (
            <div style={{ background: 'rgba(255,255,255,.1)', border: '1px solid rgba(255,255,255,.25)', borderRadius: '20px', padding: '40px 32px', textAlign: 'center' }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>✅</div>
              <div style={{ fontSize: '20px', fontWeight: 700, marginBottom: '10px' }}>申し込みを受け付けました！</div>
              <div style={{ fontSize: '14px', opacity: 0.75, lineHeight: 1.8 }}>
                <strong style={{ fontSize: '15px' }}>{email}</strong> 宛に<br />
                デモ画面のURLをお送りしました。<br /><br />
                {personName} 様、ありがとうございます。<br />
                担当者より1営業日以内にご連絡いたします。
              </div>
              <div style={{ marginTop: '24px', padding: '16px', background: 'rgba(255,255,255,.08)', borderRadius: '12px', fontSize: '13px', opacity: 0.7, lineHeight: 1.7 }}>
                ご確認いただけない場合は、迷惑メールフォルダもご確認ください。<br />
                ご不明な点はお気軽にお問い合わせください。
              </div>
            </div>
          )}
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div style={{ marginBottom: '10px' }}><strong>現場クラウド</strong> ｜ 建設・リフォーム業向け AI統合施工管理システム</div>
        <div>開発・提供：合同会社UMA　｜　IT導入補助金2026 登録申請中</div>
        <div style={{ marginTop: '12px', fontSize: '11px' }}>© 2026 現場クラウド. All rights reserved.</div>
      </footer>
    </>
  )
}
