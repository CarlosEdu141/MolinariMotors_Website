const base = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2.2, "aria-hidden": true } as const;
export const Seta = ({ volta = false }: { volta?: boolean }) => (
  <svg {...base} style={volta ? { transform: "scaleX(-1)" } : undefined}><path d="M4 12h15M13 5l7 7-7 7" /></svg>
);
export const Menu = () => <svg {...base} width={26} height={26}><path d="M3 7h18M3 12h18M3 17h12" /></svg>;
export const Fechar = () => <svg {...base} width={26} height={26}><path d="M5 5l14 14M19 5L5 19" /></svg>;
export const Filtro = () => <svg {...base}><path d="M3 6h18M6 12h12M10 18h4" /></svg>;
export const Play = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M6 3l15 9-15 9z" /></svg>;
export const Pausa = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M6 4h4v16H6zM14 4h4v16h-4z" /></svg>;
export const Zap = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
    <path d="M3.5 20.5l1.3-4.4A8.5 8.5 0 1 1 8 19.3z" strokeLinejoin="round" />
    <path d="M9 8.2c-.6 3 3.4 7 6.6 6.8l.6-1.7-2-1-1 .9c-1-.4-1.9-1.3-2.4-2.4l.9-1-.9-2z" fill="currentColor" stroke="none" />
  </svg>
);
export const Coracao = ({ cheio = false }: { cheio?: boolean }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill={cheio ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden>
    <path d="M12 20.5s-8-4.9-8-11A4.5 4.5 0 0 1 12 6.6a4.5 4.5 0 0 1 8 2.9c0 6.1-8 11-8 11z" />
  </svg>
);
export const Compartilhar = () => <svg {...base}><path d="M12 15V3M7 8l5-5 5 5M5 13v7h14v-7" /></svg>;
export const Calendario = () => <svg {...base}><path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4" /></svg>;
export const Troca = () => <svg {...base}><path d="M4 8h14l-4-4M20 16H6l4 4" /></svg>;
