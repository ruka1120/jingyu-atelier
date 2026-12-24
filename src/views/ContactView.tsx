import { useState } from 'react';
import { Check, Copy, ExternalLink, MapPin } from 'lucide-react';
import { CONTACT_CHANNELS, STUDIO_INFO } from '../data/atelierData';

export function ContactView() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 2200);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <main>
      {/* Page Hero — Pure Contact Edition */}
      <section className="page-hero">
        <div className="container page-hero-inner reveal">
          <span className="en-kicker">CONTACT &amp; INQUIRIES</span>
          <h1 className="heading-xl">聯繫與招生洽詢</h1>
          <p className="body-lead" style={{ margin: 0 }}>
            {STUDIO_INFO.enrollmentInvite}
          </p>
        </div>
      </section>

      <section className="section-block">
        <div className="container contact-layout">
          {/* Contact Channels */}
          <div className="reveal">
            <span className="en-kicker">CHANNELS</span>
            <h2 className="heading-lg" style={{ margin: '0.45rem 0 1.6rem' }}>
              社群與聯絡方式
            </h2>

            <div className="contact-channels">
              {CONTACT_CHANNELS.map((channel) => {
                const isCopied = copiedId === channel.id;
                return (
                  <div key={channel.id} className="contact-channel-card">
                    <div className="contact-channel-info">
                      <span className="en-label" style={{ fontSize: '0.72rem' }}>
                        {channel.labelEn}
                      </span>
                      <div className="contact-channel-label">
                        <span className="contact-channel-name">{channel.labelZh}</span>
                      </div>
                      <span className="contact-channel-handle">{channel.handle}</span>
                      <p className="contact-channel-desc">{channel.description}</p>
                    </div>

                    <div className="contact-action-group">
                      <button
                        id={`copy-${channel.id}-btn`}
                        type="button"
                        className={`channel-btn ${isCopied ? 'is-copied' : ''}`}
                        onClick={() => handleCopy(channel.id, channel.handle)}
                        aria-label={`複製 ${channel.labelZh} 帳號`}
                      >
                        {isCopied ? <Check size={14} strokeWidth={1.8} /> : <Copy size={14} strokeWidth={1.5} />}
                        <span>{isCopied ? '已複製' : '複製'}</span>
                      </button>

                      <a
                        id={`link-${channel.id}`}
                        href={channel.href}
                        target={channel.id === 'email' ? undefined : '_blank'}
                        rel={channel.id === 'email' ? undefined : 'noreferrer'}
                        className="channel-btn"
                      >
                        <span>{channel.actionLabel}</span>
                        <ExternalLink size={13} strokeWidth={1.5} />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Studio Address & Transit Card */}
          <aside className="studio-address-card reveal-d1">
            <div>
              <span className="en-kicker">STUDIO LOCATION</span>
              <h2 className="heading-md" style={{ marginTop: '0.35rem' }}>
                工作室位置與交通
              </h2>
            </div>

            <div className="address-row">
              <span className="en-label" style={{ fontSize: '0.72rem' }}>
                ADDRESS｜地址
              </span>
              <span className="address-value">{STUDIO_INFO.address}</span>
              <span className="address-sub">{STUDIO_INFO.addressNote}</span>
            </div>

            <div className="address-row">
              <span className="en-label" style={{ fontSize: '0.72rem' }}>
                OPENING HOURS｜開放時間
              </span>
              <span className="address-value">{STUDIO_INFO.hours}</span>
              <span className="address-sub">{STUDIO_INFO.hoursNote}</span>
            </div>

            <div className="address-row">
              <span className="en-label" style={{ fontSize: '0.72rem' }}>
                TRANSIT｜大眾運輸
              </span>
              {STUDIO_INFO.transit.map((line, i) => (
                <span key={i} className="address-sub">
                  · {line}
                </span>
              ))}
            </div>

            {/* Minimalist Linen Neighborhood Diagram */}
            <div className="map-sketch" aria-label="工作室周邊捷運示意圖">
              <svg
                viewBox="0 0 420 190"
                style={{ width: '100%', height: 'auto', display: 'block' }}
                role="img"
                aria-hidden="true"
              >
                <rect x="0" y="0" width="420" height="190" fill="#f6f2ea" />
                {/* Subtle street grid */}
                <line x1="20" y1="62" x2="400" y2="62" stroke="#d9d1c2" strokeWidth="6" />
                <line x1="20" y1="132" x2="400" y2="132" stroke="#e2dbce" strokeWidth="2.5" />
                <line x1="115" y1="16" x2="115" y2="174" stroke="#d9d1c2" strokeWidth="4" />
                <line x1="220" y1="16" x2="220" y2="174" stroke="#e5dfd3" strokeWidth="2" />
                <line x1="335" y1="16" x2="335" y2="174" stroke="#d9d1c2" strokeWidth="4" />

                {/* Labels */}
                <text x="156" y="54" fill="#7f786d" fontSize="10" fontFamily="Noto Sans TC, sans-serif">
                  和平東路一段
                </text>
                <text x="228" y="106" fill="#7f786d" fontSize="10" fontFamily="Noto Sans TC, sans-serif">
                  青田街 12 巷
                </text>

                {/* MRT Guting */}
                <circle cx="115" cy="62" r="5" fill="#2e3d35" />
                <text x="58" y="84" fill="#292724" fontSize="10" fontFamily="Noto Sans TC, sans-serif">
                  捷運古亭站 5 號
                </text>

                {/* MRT Daan Park */}
                <circle cx="335" cy="62" r="5" fill="#2e3d35" />
                <text x="278" y="84" fill="#292724" fontSize="10" fontFamily="Noto Sans TC, sans-serif">
                  大安森林公園站
                </text>

                {/* Studio Pin */}
                <circle cx="220" cy="132" r="14" fill="rgba(140,98,57,0.16)" />
                <circle cx="220" cy="132" r="5.5" fill="#8c6239" />
                <text
                  x="220"
                  y="162"
                  textAnchor="middle"
                  fill="#292724"
                  fontSize="11"
                  fontWeight="500"
                  fontFamily="Noto Serif TC, serif"
                >
                  靜隅畫室 Jingyu Atelier
                </text>
              </svg>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  fontSize: '0.74rem',
                  color: 'var(--ink-muted)',
                  paddingTop: '0.45rem',
                }}
              >
                <MapPin size={12} strokeWidth={1.6} />
                <span>街區示意圖（示範位置）</span>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
