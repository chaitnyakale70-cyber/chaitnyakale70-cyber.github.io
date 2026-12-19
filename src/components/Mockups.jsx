import React, { useEffect, useState } from 'react';
import {
  Search,
  Plus,
  BookOpen,
  ChevronRight,
  SlidersHorizontal,
  TrendingUp,
  Users,
  ShoppingBag,
  BarChart2,
} from 'lucide-react';

export function StudioDisplayMockup() {
  const [activeScene, setActiveScene] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActiveScene((prev) => (prev + 1) % 2);
    }, 3600);
    return () => clearInterval(id);
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div
        style={{
          width: '100%',
          maxWidth: 500,
          aspectRatio: '16 / 10.6',
          borderRadius: 18,
          padding: 10,
          background: 'linear-gradient(145deg, #2b2b2b, #0e0e0e)',
          border: '2px solid rgba(255,255,255,0.16)',
          boxShadow: '0 30px 65px rgba(0,0,0,0.55)',
          transform: 'perspective(1100px) rotateY(-8deg) rotateX(2deg)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 10,
            background: '#efeae1',
            color: '#111',
            padding: '16px 20px',
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          {/* Soft red organic glow */}
          <div
            style={{
              position: 'absolute',
              right: -30,
              bottom: activeScene === 0 ? -40 : 40,
              width: 240,
              height: 180,
              borderRadius: '50%',
              background: 'radial-gradient(circle, #fe3b14 0%, #ff5a1f 45%, transparent 72%)',
              filter: 'blur(18px)',
              transition: 'all 1.2s ease',
              pointerEvents: 'none',
            }}
          />

          {/* Top Bar inside mockup */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              position: 'relative',
              zIndex: 2,
            }}
          >
            <div style={{ fontWeight: 800, fontSize: 13, lineHeight: 1.05, position: 'relative' }}>
              Sundown
              <br />
              Studio
              <span
                style={{
                  position: 'absolute',
                  right: -10,
                  top: 6,
                  width: 14,
                  height: 14,
                  borderRadius: '50%',
                  background: '#fe3b14',
                  zIndex: -1,
                }}
              />
            </div>

            <div style={{ display: 'flex', gap: 6 }}>
              {['Work', 'Studio', 'Contact'].map((pill) => (
                <span
                  key={pill}
                  style={{
                    fontSize: 9,
                    padding: '4px 10px',
                    borderRadius: 999,
                    background: pill === 'Work' ? '#111' : 'transparent',
                    color: pill === 'Work' ? '#fff' : '#222',
                    border: '1px solid rgba(0,0,0,0.18)',
                    fontWeight: 600,
                  }}
                >
                  {pill}
                </span>
              ))}
            </div>
          </div>

          {/* Center headline & preview */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '0.85fr 1.15fr',
              alignItems: 'end',
              gap: 12,
              position: 'relative',
              zIndex: 2,
              marginTop: 8,
            }}
          >
            <div style={{ fontSize: 9, lineHeight: 1.35, fontWeight: 600, color: '#222' }}>
              Sundown is a multi-disciplinary studio focused on creating unique, end-to-end
              experiences and environments.
            </div>
            <div
              style={{
                textAlign: 'right',
                fontWeight: 900,
                fontSize: 30,
                lineHeight: 0.88,
                letterSpacing: '-0.04em',
              }}
            >
              SPACES
              <br />
              THAT
              <br />
              INSPIRE
            </div>
          </div>

          {/* Bottom studio visual strip */}
          <div
            style={{
              marginTop: 10,
              height: 92,
              borderRadius: 10,
              position: 'relative',
              zIndex: 2,
              overflow: 'hidden',
              background:
                activeScene === 0
                  ? 'linear-gradient(125deg, #2d2520 0%, #6f5b4b 48%, #201c19 100%)'
                  : 'linear-gradient(125deg, #1b1d20 0%, #4d545d 55%, #121316 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 18px',
              color: '#f5efe6',
              transition: 'background 0.8s ease',
            }}
          >
            <div style={{ fontSize: 10, opacity: 0.8, letterSpacing: '0.12em' }}>
              {activeScene === 0 ? 'AIR FORCE 1 · INSTALLATION' : 'CONVERSE · FLAGSHIP SPACE'}
            </div>
            <div style={{ fontSize: 18, fontWeight: 800, letterSpacing: '0.18em', opacity: 0.9 }}>
              {activeScene === 0 ? 'STUDIO 01' : 'CONVERSE'}
            </div>
          </div>
        </div>
      </div>

      {/* Monitor neck & base */}
      <div
        style={{
          width: 72,
          height: 46,
          background: 'linear-gradient(90deg, #989898, #e5e5e5, #8b8b8b)',
          transform: 'perspective(400px) rotateX(12deg)',
          marginTop: -4,
        }}
      />
      <div
        style={{
          width: 148,
          height: 10,
          borderRadius: '6px 6px 2px 2px',
          background: 'linear-gradient(180deg, #d8d8d8, #8c8c8c)',
          boxShadow: '0 8px 20px rgba(0,0,0,0.45)',
        }}
      />
    </div>
  );
}

export function IPhoneMockup() {
  const [screen, setScreen] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setScreen((prev) => (prev + 1) % 3);
    }, 3200);
    return () => clearInterval(id);
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
      <div
        onClick={() => setScreen((s) => (s + 1) % 3)}
        title="Click to cycle iOS app screens"
        style={{
          width: 244,
          height: 492,
          borderRadius: 40,
          padding: 10,
          background: 'linear-gradient(145deg, #3c3c40, #161618)',
          border: '2px solid rgba(255,255,255,0.2)',
          boxShadow: '0 32px 68px rgba(0,0,0,0.6)',
          transform: 'perspective(1000px) rotateY(-10deg) rotateZ(2deg)',
          cursor: 'pointer',
          position: 'relative',
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 31,
            background: '#0d0e11',
            color: '#f5f6f8',
            padding: '12px 14px 16px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            overflow: 'hidden',
          }}
        >
          {/* Status bar + Dynamic Island */}
          <div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: 10,
                fontWeight: 600,
                marginBottom: 12,
              }}
            >
              <span>9:41</span>
              <div
                style={{
                  width: 68,
                  height: 18,
                  borderRadius: 999,
                  background: '#000',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
              />
              <span>5G</span>
            </div>

            {screen === 0 && (
              <div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 12,
                  }}
                >
                  <SlidersHorizontal size={14} color="#8e929b" />
                  <Plus size={16} color="#fff" />
                </div>
                <div style={{ fontSize: 19, fontWeight: 700, marginBottom: 12 }}>
                  Expense Tracker
                </div>

                <div
                  style={{
                    borderRadius: 14,
                    background: '#181a20',
                    padding: 12,
                    border: '1px solid rgba(255,255,255,0.07)',
                    marginBottom: 10,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <div>
                      <div style={{ fontSize: 9, color: '#8e929b' }}>TOTAL BALANCE</div>
                      <div style={{ fontSize: 16, fontWeight: 700, color: '#45d47a' }}>
                        +₹2,616.66
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: 9, color: '#8e929b' }}>BOOKS</div>
                      <div style={{ fontSize: 14, fontWeight: 700 }}>4</div>
                    </div>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      marginTop: 10,
                      fontSize: 10,
                    }}
                  >
                    <span style={{ color: '#45d47a' }}>Income +₹5,150.00</span>
                    <span style={{ color: '#ef6767' }}>Spent ₹2,533.34</span>
                  </div>
                </div>

                {[
                  { name: 'Personal Exp...', amt: '+₹2,994.70', pct: '19% spent', pos: true },
                  { name: 'Travel & Vacat...', amt: '-₹1,015.00', pct: '50% spent', pos: false },
                  { name: 'Business & Of...', amt: '+₹1,207.46', pct: '12% spent', pos: true },
                ].map((book) => (
                  <div
                    key={book.name}
                    style={{
                      borderRadius: 12,
                      background: '#16181d',
                      padding: '10px 11px',
                      marginBottom: 8,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                  >
                    <div>
                      <div style={{ fontSize: 11, fontWeight: 600 }}>{book.name}</div>
                      <div style={{ fontSize: 9, color: '#7e828c' }}>{book.pct}</div>
                    </div>
                    <div
                      style={{
                        fontSize: 11,
                        fontWeight: 700,
                        color: book.pos ? '#45d47a' : '#ef6767',
                      }}
                    >
                      {book.amt}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {screen === 1 && (
              <div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: 11,
                    color: '#9ca0aa',
                    marginBottom: 14,
                  }}
                >
                  <span>Cancel</span>
                  <span style={{ color: '#4c8dff', fontWeight: 600 }}>Create</span>
                </div>
                <div style={{ fontSize: 17, fontWeight: 700, marginBottom: 16 }}>
                  New Expense Book
                </div>
                <div style={{ fontSize: 10, color: '#8e929b', marginBottom: 6 }}>
                  Book Information
                </div>
                <div
                  style={{
                    borderRadius: 12,
                    background: '#181a20',
                    padding: 12,
                    fontSize: 11,
                    color: '#8e929b',
                    marginBottom: 12,
                  }}
                >
                  <div style={{ paddingBottom: 10, borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                    Book Title (e.g. Vacation 2026)
                  </div>
                  <div
                    style={{
                      paddingTop: 10,
                      display: 'flex',
                      justifyContent: 'space-between',
                      color: '#d4d7de',
                    }}
                  >
                    <span>Category Icon</span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      <BookOpen size={12} /> Book
                    </span>
                  </div>
                </div>
                <div style={{ fontSize: 10, color: '#8e929b', marginBottom: 6 }}>
                  Budget Limit (Optional)
                </div>
                <div
                  style={{
                    borderRadius: 12,
                    background: '#181a20',
                    padding: 12,
                    fontSize: 11,
                    color: '#6b6f78',
                  }}
                >
                  Target Budget Amount
                </div>
              </div>
            )}

            {screen === 2 && (
              <div>
                <div style={{ fontSize: 17, fontWeight: 700, marginBottom: 10 }}>
                  Personal Expenses
                </div>
                <div
                  style={{
                    borderRadius: 14,
                    background: '#181a20',
                    padding: 12,
                    textAlign: 'center',
                    marginBottom: 10,
                  }}
                >
                  <div style={{ fontSize: 9, color: '#8e929b' }}>TOTAL BALANCE</div>
                  <div style={{ fontSize: 17, fontWeight: 700, color: '#45d47a', margin: '3px 0' }}>
                    +₹2,994.70
                  </div>
                  <div style={{ height: 4, borderRadius: 2, background: '#262932', marginTop: 8 }}>
                    <div style={{ width: '13%', height: '100%', background: '#45d47a', borderRadius: 2 }} />
                  </div>
                </div>

                {[
                  { title: 'Monthly Salary', sub: '16 September 2026', val: '+₹3,200.00', pos: true },
                  { title: 'Groceries', sub: '29 September 2026', val: '-₹124.50', pos: false },
                  { title: 'Coffee & Snacks', sub: '30 September 2026', val: '-₹15.80', pos: false },
                  { title: 'Gym Membership', sub: '1 October 2026', val: '-₹65.00', pos: false },
                ].map((tx) => (
                  <div
                    key={tx.title}
                    style={{
                      borderRadius: 11,
                      background: '#16181d',
                      padding: '8px 10px',
                      marginBottom: 6,
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}
                  >
                    <div>
                      <div style={{ fontSize: 10.5, fontWeight: 600 }}>{tx.title}</div>
                      <div style={{ fontSize: 8.5, color: '#7e828c' }}>{tx.sub}</div>
                    </div>
                    <div
                      style={{
                        fontSize: 10.5,
                        fontWeight: 700,
                        color: tx.pos ? '#45d47a' : '#ef6767',
                      }}
                    >
                      {tx.val}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              padding: '7px 10px',
              borderRadius: 999,
              background: '#1a1c22',
              fontSize: 10,
              color: '#8e929b',
            }}
          >
            <Search size={11} />
            <span>Search items...</span>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 6 }}>
        {[0, 1, 2].map((i) => (
          <button
            key={i}
            type="button"
            onClick={() => setScreen(i)}
            aria-label={`Screen ${i + 1}`}
            style={{
              width: screen === i ? 20 : 7,
              height: 7,
              borderRadius: 999,
              border: 'none',
              background: screen === i ? '#f2efe9' : 'rgba(255,255,255,0.24)',
              cursor: 'pointer',
              transition: 'all 0.25s ease',
            }}
          />
        ))}
      </div>
    </div>
  );
}

export function TabletMockup() {
  return (
    <div
      style={{
        width: '100%',
        maxWidth: 510,
        aspectRatio: '16 / 11.4',
        borderRadius: 20,
        padding: 10,
        background: 'linear-gradient(145deg, #2b2b2e, #111)',
        border: '2px solid rgba(255,255,255,0.16)',
        boxShadow: '0 30px 65px rgba(0,0,0,0.55)',
        transform: 'perspective(1100px) rotateY(-8deg) rotateX(2deg)',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          borderRadius: 12,
          background: '#f7f8fa',
          color: '#14171f',
          display: 'grid',
          gridTemplateColumns: '98px 1fr',
          overflow: 'hidden',
        }}
      >
        {/* Sidebar */}
        <div
          style={{
            background: '#ffffff',
            borderRight: '1px solid #eaecf0',
            padding: '14px 10px',
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
          }}
        >
          <div style={{ fontWeight: 800, fontSize: 12, color: '#2b6cb0', marginBottom: 6 }}>
            DeskOps IT
          </div>
          {[
            { label: 'Overview', icon: BarChart2, active: true },
            { label: 'Tickets', icon: Users },
            { label: 'Endpoints', icon: TrendingUp },
            { label: 'Network', icon: ShoppingBag },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '6px 7px',
                  borderRadius: 7,
                  fontSize: 9.5,
                  fontWeight: item.active ? 700 : 500,
                  background: item.active ? '#ebf4ff' : 'transparent',
                  color: item.active ? '#2b6cb0' : '#646b7a',
                }}
              >
                <Icon size={11} />
                <span>{item.label}</span>
              </div>
            );
          })}
        </div>

        {/* Main area */}
        <div style={{ padding: '14px 16px', overflow: 'hidden' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 12,
            }}
          >
            <div>
              <div style={{ fontSize: 12, fontWeight: 700 }}>IT Support Queue, Chaitn</div>
              <div style={{ fontSize: 8.5, color: '#7a8190' }}>All systems operational · SLA 99.4%</div>
            </div>
            <span
              style={{
                fontSize: 8.5,
                padding: '4px 8px',
                borderRadius: 6,
                border: '1px solid #d1fae5',
                background: '#ecfdf5',
                color: '#065f46',
                fontWeight: 700,
              }}
            >
              Online
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 9, marginBottom: 10 }}>
            {[
              { label: 'Resolved Today', val: '38' },
              { label: 'Open Tickets', val: '4' },
              { label: 'Avg Response', val: '6 min' },
              { label: 'Network Uptime', val: '99.94%' },
            ].map((stat) => (
              <div
                key={stat.label}
                style={{
                  background: '#fff',
                  border: '1px solid #eceef2',
                  borderRadius: 9,
                  padding: '8px 10px',
                }}
              >
                <div style={{ fontSize: 8.5, color: '#7a8190', marginBottom: 4 }}>{stat.label}</div>
                <div style={{ fontSize: 13.5, fontWeight: 800 }}>{stat.val}</div>
              </div>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 9 }}>
            {[
              {
                title: 'Recent support tickets',
                rows: [
                  ['VPN Access Reset', 'Resolved'],
                  ['Win11 SSD Upgrade', 'Resolved'],
                  ['M365 SSO Provision', 'In Progress'],
                  ['Printer VLAN Setup', 'Resolved'],
                ],
              },
              {
                title: 'Endpoint health',
                rows: [
                  ['HQ Core Router', '100%'],
                  ['Workstations (42)', 'Healthy'],
                  ['Backup NAS Sync', 'Synced'],
                  ['Patch Compliance', '98%'],
                ],
              },
            ].map((board) => (
              <div
                key={board.title}
                style={{
                  background: '#fff',
                  border: '1px solid #eceef2',
                  borderRadius: 9,
                  padding: '8px 10px',
                }}
              >
                <div style={{ fontSize: 8.5, fontWeight: 700, marginBottom: 6 }}>{board.title}</div>
                {board.rows.map(([name, val]) => (
                  <div
                    key={name}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: 8.5,
                      padding: '3px 0',
                      borderBottom: '1px solid #f4f5f8',
                    }}
                  >
                    <span style={{ color: '#454b58' }}>{name}</span>
                    <span style={{ fontWeight: 700 }}>{val}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function SecondaryWebMockup() {
  return (
    <div
      style={{
        width: '100%',
        maxWidth: 500,
        aspectRatio: '16 / 10.6',
        borderRadius: 18,
        padding: 10,
        background: 'linear-gradient(145deg, #2b2b2b, #0e0e0e)',
        border: '2px solid rgba(255,255,255,0.16)',
        boxShadow: '0 30px 65px rgba(0,0,0,0.55)',
        transform: 'perspective(1100px) rotateY(-8deg) rotateX(2deg)',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          borderRadius: 10,
          background: 'radial-gradient(circle at 75% 20%, #2d3e57 0%, #101216 65%)',
          color: '#f2efe9',
          padding: 20,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, opacity: 0.7 }}>
          <span>PORTFOLIO SYSTEM · 2026</span>
          <span>60 FPS · INTERACTIVE</span>
        </div>
        <div>
          <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: '-0.03em', marginBottom: 8 }}>
            Tactile Storytelling
            <br />
            on the Open Web
          </div>
          <div style={{ fontSize: 10.5, color: '#a8b1c0', maxWidth: 280, lineHeight: 1.5 }}>
            Physics-driven pull cords, 3D architectural doors and editorial typography engineered
            with zero layout shift.
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          {['React', 'Motion', 'CSS 3D'].map((tag) => (
            <span
              key={tag}
              style={{
                fontSize: 9.5,
                padding: '4px 10px',
                borderRadius: 999,
                border: '1px solid rgba(255,255,255,0.2)',
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ErpSummaryMockup() {
  return (
    <div
      style={{
        width: '100%',
        maxWidth: 510,
        aspectRatio: '16 / 11.4',
        borderRadius: 20,
        padding: 10,
        background: 'linear-gradient(145deg, #2b2b2e, #111)',
        border: '2px solid rgba(255,255,255,0.16)',
        boxShadow: '0 30px 65px rgba(0,0,0,0.55)',
        transform: 'perspective(1100px) rotateY(-8deg) rotateX(2deg)',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          borderRadius: 12,
          background: '#f7f8fa',
          color: '#14171f',
          padding: '16px 18px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: 12.5, fontWeight: 800 }}>SMTAUTO · Store &amp; Inventory ERP</div>
            <div style={{ fontSize: 8.5, color: '#6b7280' }}>
              Chaitanya Bhanudas Kale · 1 Year Experience
            </div>
          </div>
          <span
            style={{
              fontSize: 8.5,
              padding: '4px 9px',
              borderRadius: 999,
              background: '#eef2ff',
              color: '#3730a3',
              fontWeight: 700,
            }}
          >
            ERP Active
          </span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
          {[
            { label: 'Work Exp', val: '1 Year' },
            { label: 'B.Sc. IT', val: '3rd Year' },
            { label: 'HSC / SSC', val: '76% / 70%' },
          ].map((stat) => (
            <div
              key={stat.label}
              style={{
                background: '#fff',
                border: '1px solid #e5e7eb',
                borderRadius: 9,
                padding: '8px 10px',
              }}
            >
              <div style={{ fontSize: 8, color: '#6b7280' }}>{stat.label}</div>
              <div style={{ fontSize: 13, fontWeight: 800, marginTop: 2 }}>{stat.val}</div>
            </div>
          ))}
        </div>

        <div
          style={{
            background: '#fff',
            border: '1px solid #e5e7eb',
            borderRadius: 10,
            padding: '10px 12px',
          }}
        >
          <div style={{ fontSize: 9, fontWeight: 700, marginBottom: 6 }}>Core Technical Stack</div>
          {[
            ['Web Dev', 'HTML, CSS, JavaScript'],
            ['Networking & IT', 'LAN/WAN, IP Config, Wi-Fi & Router'],
            ['Programming', 'Python, C, C++'],
            ['Database & ERP', 'SQL, PostgreSQL, MongoDB, Excel'],
          ].map(([k, v]) => (
            <div
              key={k}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                gap: 8,
                fontSize: 8.5,
                padding: '3.5px 0',
                borderBottom: '1px solid #f3f4f6',
              }}
            >
              <span style={{ fontWeight: 700, color: '#374151' }}>{k}</span>
              <span style={{ color: '#6b7280', textAlign: 'right' }}>{v}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function EducationObjectiveMockup() {
  return (
    <div
      style={{
        width: '100%',
        maxWidth: 510,
        aspectRatio: '16 / 10.6',
        borderRadius: 20,
        padding: 10,
        background: 'linear-gradient(145deg, #2b2b2e, #111)',
        border: '2px solid rgba(255,255,255,0.16)',
        boxShadow: '0 30px 65px rgba(0,0,0,0.55)',
        transform: 'perspective(1100px) rotateY(-8deg) rotateX(2deg)',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          borderRadius: 12,
          background: 'radial-gradient(circle at 80% 18%, #3c2742 0%, #141216 68%)',
          color: '#f4f1ea',
          padding: 22,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, opacity: 0.72 }}>
          <span>MAHARASHTRA, INDIA</span>
          <span>MAEER&apos;S MIT · ALANDI, PUNE</span>
        </div>

        <div>
          <div style={{ fontSize: 21, fontWeight: 800, lineHeight: 1.15, marginBottom: 10 }}>
            B.Sc. Information Technology
            <br />
            <span style={{ color: '#c4b8cb', fontSize: 14, fontWeight: 600 }}>
              Third Year — Pursuing
            </span>
          </div>
          <div style={{ fontSize: 10.5, color: '#cbc4cf', lineHeight: 1.55 }}>
            Seeking opportunities in IT Support, Computer Networking &amp; Web Development —
            combining hands-on ERP workplace discipline with technical troubleshooting.
          </div>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {['HSC 2024 · 76%', 'SSC 2022 · 70%', 'chaitnyakale70@gmail.com'].map((tag) => (
            <span
              key={tag}
              style={{
                fontSize: 9.5,
                padding: '4px 10px',
                borderRadius: 999,
                border: '1px solid rgba(255,255,255,0.2)',
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
