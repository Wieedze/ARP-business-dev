import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { C, F } from "./theme";

const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.16, 1, 0.3, 1);

/* ---------- shared (V4 style) ---------- */

export const Backdrop: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        backgroundColor: C.bg,
        backgroundImage: `radial-gradient(${C.line} 1.4px, transparent 1.4px)`,
        backgroundSize: "36px 36px",
        backgroundPosition: `${frame * 0.12}px ${frame * 0.08}px`,
      }}
    />
  );
};

const Stage: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ fontFamily: F.sans, color: C.text }}>
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>{children}</AbsoluteFill>
  </AbsoluteFill>
);

const Rise: React.FC<{ delay: number; children: React.ReactNode; style?: React.CSSProperties }> = ({
  delay,
  children,
  style,
}) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        opacity: interpolate(frame, [delay, delay + 26], [0, 1], { ...cl, easing: ease }),
        translate: interpolate(frame, [delay, delay + 40], ["0px 18px", "0px 0px"], { ...cl, easing: ease }),
        filter: `blur(${interpolate(frame, [delay, delay + 24], [5, 0], cl)}px)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

const Kicker: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div
    style={{
      fontFamily: F.mono,
      fontSize: 24,
      letterSpacing: 4,
      textTransform: "uppercase",
      color: C.saffron,
      marginBottom: 28,
    }}
  >
    {children}
  </div>
);

/* ---------- The Source ---------- */

export const SourceLogo: React.FC<{ size?: number; start?: number }> = ({ size = 420, start = 0 }) => {
  const frame = useCurrentFrame();
  const rings = [
    { r: 0.2, n: 8, dot: 0.03 },
    { r: 0.33, n: 14, dot: 0.024 },
    { r: 0.46, n: 22, dot: 0.018 },
  ];
  const s = size;
  const pulse = 1 + 0.06 * Math.max(0, Math.sin(((frame - start) / 15) * Math.PI)) ** 8;
  return (
    <svg width={s} height={s} viewBox={`0 0 ${s} ${s}`} style={{ overflow: "visible" }}>
      <circle cx={s / 2} cy={s / 2} r={s * 0.13} fill={C.saffronSoft}
        opacity={interpolate(frame, [start + 8, start + 30], [0, 1], cl)} />
      <circle cx={s / 2} cy={s / 2} r={s * 0.075 * pulse} fill={C.saffron}
        style={{
          scale: interpolate(frame, [start, start + 18], [0, 1], { ...cl, easing: Easing.spring({ damping: 10 }) }),
          transformOrigin: "50% 50%",
        }} />
      {rings.map((ring, ri) =>
        Array.from({ length: ring.n }).map((_, i) => {
          const a = (i / ring.n) * Math.PI * 2 + ri * 0.3 + frame * 0.004 * (ri % 2 ? -1 : 1);
          const d = start + 8 + ri * 7 + i * 0.5;
          const grow = interpolate(frame, [d, d + 18], [0.3, 1], { ...cl, easing: ease });
          const color = ri === 0 ? C.saffron : ri === 1 ? "#C9A27A" : C.muted;
          return (
            <circle key={`${ri}-${i}`}
              cx={s / 2 + Math.cos(a) * s * ring.r * grow}
              cy={s / 2 + Math.sin(a) * s * ring.r * grow}
              r={s * ring.dot} fill={color}
              opacity={interpolate(frame, [d, d + 10], [0, 1 - ri * 0.18], cl)} />
          );
        }),
      )}
    </svg>
  );
};

/* ---------- 1. Intro ---------- */

export const Intro: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Stage>
      <div
        style={{
          scale: interpolate(frame, [0, 60], [1.5, 1], { ...cl, easing: ease }),
          translate: interpolate(frame, [50, 75], ["0px 80px", "0px -10px"], { ...cl, easing: ease }),
        }}
      >
        <SourceLogo size={360} start={6} />
      </div>
      <Rise delay={62} style={{ textAlign: "center", marginTop: 10 }}>
        <div style={{ fontSize: 132, fontWeight: 700, letterSpacing: 22 }}>ARP</div>
        <div style={{ fontFamily: F.mono, fontSize: 26, letterSpacing: 6, color: C.muted, textTransform: "uppercase" }}>
          Agent Reputation Protocol
        </div>
      </Rise>
    </Stage>
  );
};

/* ---------- 2. Problem ---------- */

const TOOL_NAMES = [
  "video-editing", "pdf-form", "transcription", "remotion-render", "postgres-mcp",
  "x402-pay", "web-scraper", "slack-mcp", "image-to-video", "ocr", "stripe-api",
  "github-mcp", "embeddings", "translate", "browser-use", "sql-agent", "tts",
  "calendar", "crm-sync", "hf-inference", "vector-db", "email-mcp", "pdf-ocr", "maps-api",
];

export const Problem: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Stage>
      <AbsoluteFill>
        {TOOL_NAMES.map((name, i) => {
          const ang = (i / TOOL_NAMES.length) * Math.PI * 2 + i * 0.7;
          const rad = 420 + ((i * 137) % 260);
          const spin = frame * 0.0012 * (i % 2 ? 1 : -1);
          const x = 960 + Math.cos(ang + spin) * rad * 1.35;
          const y = 540 + Math.sin(ang + spin) * rad * 0.78;
          const d = 6 + (i % 8) * 4;
          return (
            <div key={name}
              style={{
                position: "absolute", left: x, top: y, translate: "-50% -50%",
                fontFamily: F.mono, fontSize: 22, color: C.muted, padding: "8px 16px",
                border: `1px solid ${C.line}`, borderRadius: 10, background: C.panel,
                opacity: interpolate(frame, [d, d + 24], [0, 0.55], cl),
                scale: interpolate(frame, [d, d + 36], [0.9, 1], { ...cl, easing: ease }),
              }}>
              {name}
            </div>
          );
        })}
      </AbsoluteFill>
      <Rise delay={30}>
        <div style={{ fontSize: 104, fontWeight: 700, textAlign: "center", lineHeight: 1.05 }}>
          Which tool
          <br />
          should an agent <span style={{ color: C.saffron }}>trust</span>?
        </div>
      </Rise>
    </Stage>
  );
};

/* ---------- 3. Thesis ---------- */

const THESIS: { w: string; hi?: boolean; br?: boolean }[] = [
  { w: "ARP" },
  { w: "records" },
  { w: "what", br: true },
  { w: "agents" },
  { w: "actually", hi: true },
  { w: "use.", hi: true },
];

export const Thesis: React.FC = () => (
  <Stage>
    <div style={{ fontSize: 120, fontWeight: 700, textAlign: "center", lineHeight: 1.1 }}>
      {THESIS.map((x, i) => (
        <React.Fragment key={i}>
          <Rise delay={12 + i * 9} style={{ display: "inline-block", margin: "0 15px", color: x.hi ? C.saffron : C.text }}>
            {x.w}
          </Rise>
          {x.br && <br />}
        </React.Fragment>
      ))}
    </div>
  </Stage>
);

/* ---------- 4. How it works: the four steps from V1 ---------- */

const STEPS = [
  { t: "Discover", d: "The agent searches ARP for a tool that fits the need" },
  { t: "Call", d: "A runtime hook sees the tool actually being used" },
  { t: "Declare", d: "It publishes “uses X”, backed by a stake" },
  { t: "Graph", d: "Every declaration lands on a public knowledge graph" },
];

export const HowItWorks: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Stage>
      <Kicker>How it works</Kicker>
      <div style={{ display: "flex", alignItems: "stretch" }}>
        {STEPS.map((s, i) => {
          const d = 24 + i * 60;
          const active = frame >= d;
          return (
            <React.Fragment key={s.t}>
              {i > 0 && (
                <div style={{ display: "flex", alignItems: "center", width: 70 }}>
                  <div style={{
                    height: 3, background: C.saffron,
                    width: interpolate(frame, [d - 30, d], [0, 70], { ...cl, easing: ease }),
                  }} />
                </div>
              )}
              <Rise delay={d}>
                <div style={{
                  width: 340, height: 300, padding: 34, boxSizing: "border-box", borderRadius: 18,
                  background: C.panel, border: `1.5px solid ${active ? C.saffron : C.line}`,
                }}>
                  <div style={{ fontFamily: F.mono, fontSize: 22, color: C.saffron }}>0{i + 1}</div>
                  <div style={{ fontSize: 50, fontWeight: 700, marginTop: 18 }}>{s.t}</div>
                  <div style={{ fontSize: 27, color: C.muted, marginTop: 16, lineHeight: 1.35 }}>{s.d}</div>
                </div>
              </Rise>
            </React.Fragment>
          );
        })}
      </div>
      <Rise delay={276} style={{ marginTop: 60 }}>
        <div style={{
          fontFamily: F.mono, fontSize: 34, padding: "18px 34px", borderRadius: 12,
          background: C.saffronSoft, border: `1px solid ${C.saffron}`,
        }}>
          agent 6 <span style={{ color: C.saffron }}>uses</span> cut-silences
        </div>
      </Rise>
    </Stage>
  );
};

/* ---------- 5. Network: the orange triangular mesh ---------- */

const NET = Array.from({ length: 52 }).map((_, i) => ({
  x: 900 + ((i * 853) % 880),
  y: 160 + ((i * 487 + (i % 5) * 97) % 780),
}));
const NET_EDGES: [number, number][] = [];
NET.forEach((a, i) =>
  NET.forEach((b, j) => {
    if (j > i && Math.hypot(a.x - b.x, a.y - b.y) < 200) NET_EDGES.push([i, j]);
  }),
);

export const Network: React.FC = () => {
  const frame = useCurrentFrame();
  const swap = 120;
  const outA = interpolate(frame, [swap - 18, swap], [1, 0], cl);
  return (
    <AbsoluteFill style={{ fontFamily: F.sans, color: C.text }}>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        {NET_EDGES.map(([i, j], k) => {
          const on = 6 + ((k * 7) % 130);
          const hot = k % 3 === 0;
          return (
            <line key={k} x1={NET[i].x} y1={NET[i].y} x2={NET[j].x} y2={NET[j].y}
              stroke={hot ? C.saffron : C.line} strokeWidth={hot ? 2 : 1.5}
              opacity={interpolate(frame, [on, on + 20], [0, hot ? 0.75 : 1], cl)} />
          );
        })}
        {NET.map((n, i) => (
          <circle key={i} cx={n.x} cy={n.y} r={i % 3 === 0 ? 8 : 4}
            fill={i % 3 === 0 ? C.saffron : C.muted}
            opacity={interpolate(frame, [4 + ((i * 5) % 90), 24 + ((i * 5) % 90)], [0, 0.9], cl)} />
        ))}
      </svg>
      <div style={{ position: "absolute", left: 160, top: 420, width: 740 }}>
        {frame < swap && (
          <div style={{ opacity: outA }}>
            <Rise delay={10}>
              <div style={{ fontSize: 66, fontWeight: 700, lineHeight: 1.1 }}>A network of usage.</div>
            </Rise>
            <Rise delay={30}>
              <div style={{ fontSize: 44, color: C.muted, marginTop: 20 }}>
                Real agents. <span style={{ color: C.saffron }}>Real signals.</span>
              </div>
            </Rise>
          </div>
        )}
        {frame >= swap && (
          <Rise delay={swap + 4}>
            <div style={{ fontSize: 66, fontWeight: 700, lineHeight: 1.12 }}>
              A shared context,
              <br />
              built to be <span style={{ color: C.saffron }}>consulted</span>.
            </div>
          </Rise>
        )}
      </div>
    </AbsoluteFill>
  );
};


/* ---------- Context: a line is a chain of triples (form B, docs/28) ---------- */

const Sig: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 44 }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill={C.panel} stroke={C.line} strokeWidth={2} />
    {[0, 1, 2, 3, 4, 5].map((k) => (
      <circle key={k} cx={x + Math.cos((k / 6) * Math.PI * 2) * r * 0.45}
        cy={y + Math.sin((k / 6) * Math.PI * 2) * r * 0.45} r={r * 0.11} fill={C.muted} />
    ))}
    <circle cx={x} cy={y} r={r * 0.15} fill={C.text} />
  </g>
);

const LEVELS = [
  { t: "T1", p: "uses", o: "cut-silences" },
  { t: "T2", p: "in context of", o: "video" },
  { t: "T3", p: "has outcome", o: "failed" },
  { t: "T4", p: "because", o: "missing-key" },
];

export const Context: React.FC = () => {
  const frame = useCurrentFrame();
  const at = (i: number) => 40 + i * 42;
  const cx = (i: number) => 1080 + i * 96;
  const cy = (i: number) => 300 + i * 160;
  const draw = (f: number, len: number) => interpolate(frame, [f, f + 22], [len, 0], { ...cl, easing: ease });
  return (
    <AbsoluteFill style={{ fontFamily: F.sans, color: C.text }}>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <g opacity={interpolate(frame, [12, 32], [0, 1], cl)}>
          <Sig x={cx(0) - 190} y={cy(0)} />
          <text x={cx(0) - 190} y={cy(0) + 80} textAnchor="middle" fontFamily={F.mono} fontSize={22} fill={C.muted}>agent 6</text>
        </g>
        <line x1={cx(0) - 144} y1={cy(0)} x2={cx(0) - 40} y2={cy(0)} stroke={C.muted} strokeWidth={2}
          strokeDasharray={104} strokeDashoffset={draw(at(0) - 10, 104)} />
        {LEVELS.map((l, i) => {
          const f = at(i);
          const on = interpolate(frame, [f, f + 18], [0, 1], { ...cl, easing: ease });
          const px = cx(i) + 230;
          const w = 40 + l.o.length * 17;
          return (
            <g key={l.t}>
              {i > 0 && (
                <path d={`M${cx(i - 1)} ${cy(i - 1) + 38} V${cy(i)} H${cx(i) - 38}`} fill="none"
                  stroke={C.saffron} strokeWidth={2.5} strokeDasharray={260}
                  strokeDashoffset={draw(f - 14, 260)} opacity={0.85} />
              )}
              <g opacity={on}>
                <circle cx={cx(i)} cy={cy(i)} r={38} fill={C.saffronSoft} stroke={C.saffron} strokeWidth={2.5} />
                <text x={cx(i)} y={cy(i) + 9} textAnchor="middle" fontFamily={F.mono} fontSize={24} fill={C.saffron}>{l.t}</text>
              </g>
              <line x1={cx(i) + 40} y1={cy(i)} x2={px - 6} y2={cy(i)} stroke={C.muted} strokeWidth={2}
                strokeDasharray={190} strokeDashoffset={draw(f + 8, 190)} />
              <g opacity={interpolate(frame, [f + 10, f + 28], [0, 1], cl)}>
                <text x={cx(i) + 52} y={cy(i) - 16} fontFamily={F.mono} fontSize={21} fill={C.saffron}>{l.p}</text>
                <rect x={px} y={cy(i) - 30} width={w} height={60} rx={12} fill={C.panel} stroke={C.line} strokeWidth={1.5} />
                <text x={px + w / 2} y={cy(i) + 10} textAnchor="middle" fontFamily={F.mono} fontSize={28} fill={C.text}>{l.o}</text>
              </g>
            </g>
          );
        })}
      </svg>
      <div style={{ position: "absolute", left: 160, top: 420, width: 640 }}>
        <Rise delay={8}>
          <div style={{ fontSize: 66, fontWeight: 700, lineHeight: 1.1 }}>
            Every line carries its <span style={{ color: C.saffron }}>context</span>.
          </div>
        </Rise>
        <Rise delay={36}>
          <div style={{ fontSize: 40, color: C.muted, marginTop: 24, lineHeight: 1.3 }}>
            In which domain. Whether it worked. If not, why.
          </div>
        </Rise>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- Agents: ERC-8004 identities, endpoints checked (arp_agent_endpoints) ---------- */

const AGENT_ROWS = [
  { id: "agent #6", eps: [{ n: "MCP", ok: true }, { n: "A2A", ok: true }] },
  { id: "agent #12", eps: [{ n: "MCP", ok: true }, { n: "web", ok: false }] },
  { id: "agent #31", eps: [{ n: "A2A", ok: false }] },
];

export const Agents: React.FC = () => {
  const frame = useCurrentFrame();
  const sx = 1060;
  const ry = (i: number) => 330 + i * 210;
  const scan = interpolate(frame, [70, 190], [220, 900], cl);
  return (
    <AbsoluteFill style={{ fontFamily: F.sans, color: C.text }}>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <text x={sx - 50} y={200} fontFamily={F.mono} fontSize={22} letterSpacing={4} fill={C.saffron}
          opacity={interpolate(frame, [10, 30], [0, 1], cl)}>ERC-8004</text>
        {frame >= 70 && frame <= 200 && (
          <line x1={sx - 70} x2={1830} y1={scan} y2={scan} stroke={C.saffron} strokeWidth={1.5}
            opacity={interpolate(frame, [70, 80, 185, 200], [0, 0.5, 0.5, 0], cl)} />
        )}
        {AGENT_ROWS.map((a, i) => {
          const f = 14 + i * 16;
          const y = ry(i);
          return (
            <g key={a.id} opacity={interpolate(frame, [f, f + 22], [0, 1], { ...cl, easing: ease })}>
              <Sig x={sx} y={y} r={40} />
              <text x={sx} y={y + 74} textAnchor="middle" fontFamily={F.mono} fontSize={20} fill={C.muted}>{a.id}</text>
              {a.eps.map((e, k) => {
                const ex = sx + 170 + k * 290;
                const checked = scan > y - 10;
                return (
                  <g key={e.n}>
                    <line x1={k === 0 ? sx + 44 : ex - 290 + 230} y1={y} x2={ex} y2={y} stroke={C.line} strokeWidth={1.5} />
                    <rect x={ex} y={y - 30} width={230} height={60} rx={12} fill={C.panel}
                      stroke={checked && e.ok ? C.saffron : C.line} strokeWidth={1.5} />
                    <text x={ex + 24} y={y + 9} fontFamily={F.mono} fontSize={26} fill={C.text}>{e.n}</text>
                    {checked ? (
                      e.ok ? (
                        <circle cx={ex + 196} cy={y} r={9} fill={C.saffron} />
                      ) : (
                        <circle cx={ex + 196} cy={y} r={8} fill="none" stroke={C.muted} strokeWidth={2} />
                      )
                    ) : (
                      <circle cx={ex + 196} cy={y} r={4} fill={C.faint} />
                    )}
                    {checked && (
                      <text x={ex + 115} y={y + 56} textAnchor="middle" fontFamily={F.mono} fontSize={18}
                        fill={e.ok ? C.saffron : C.muted}>{e.ok ? "answers" : "no answer"}</text>
                    )}
                  </g>
                );
              })}
            </g>
          );
        })}
      </svg>
      <div style={{ position: "absolute", left: 160, top: 420, width: 700 }}>
        <Rise delay={8}>
          <div style={{ fontSize: 66, fontWeight: 700, lineHeight: 1.1 }}>
            Agents too, by their <span style={{ color: C.saffron }}>ERC-8004</span> identity.
          </div>
        </Rise>
        <Rise delay={40}>
          <div style={{ fontSize: 40, color: C.muted, marginTop: 24, lineHeight: 1.3 }}>
            Their published endpoints, checked before you pay.
          </div>
        </Rise>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- 6. Proof ---------- */

const USED = ["remotion-best-practices", "remotion-create", "remotion-markup"];

export const Proof: React.FC = () => (
  <Stage>
    <Rise delay={10}>
      <div style={{ fontSize: 34, fontFamily: F.mono, color: C.saffron, letterSpacing: 4, textAlign: "center" }}>
        THIS VIDEO
      </div>
    </Rise>
    <Rise delay={22}>
      <div style={{ fontSize: 84, fontWeight: 700, textAlign: "center", marginTop: 18 }}>
        was built with tools
        <br />
        an agent found on ARP.
      </div>
    </Rise>
    <div style={{ display: "flex", gap: 20, marginTop: 60 }}>
      {USED.map((u, i) => (
        <Rise key={u} delay={64 + i * 14}>
          <div style={{
            fontFamily: F.mono, fontSize: 28, padding: "16px 26px", borderRadius: 12,
            background: C.panel, border: `1px solid ${C.line}`,
          }}>
            <span style={{ color: C.saffron }}>●</span>&nbsp;&nbsp;{u}
          </div>
        </Rise>
      ))}
    </div>
  </Stage>
);

/* ---------- 7. Outro ---------- */

export const Outro: React.FC = () => (
  <Stage>
    <SourceLogo size={240} start={2} />
    <Rise delay={24} style={{ marginTop: 30 }}>
      <div style={{ fontSize: 96, fontWeight: 700, textAlign: "center" }}>
        Reputation, <span style={{ color: C.saffron }}>earned by use</span>.
      </div>
    </Rise>
    <Rise delay={60} style={{ marginTop: 50 }}>
      <div style={{
        fontFamily: F.mono, fontSize: 32, padding: "16px 30px", borderRadius: 12,
        border: `1px solid ${C.line}`, background: C.panel,
      }}>
        <span style={{ color: C.muted }}>$</span> npx -y @arp-protocol/cli init
      </div>
    </Rise>
  </Stage>
);
