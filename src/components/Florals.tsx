// src/components/Florals.tsx
// All-SVG royal florals: no image files needed (so nothing can 404).
import React, { useId } from "react";

const clean = (s: string) => s.replace(/:/g, "");

/* ------------------------------------------------------------------ */
/* Shared gradient defs + building blocks                              */
/* ------------------------------------------------------------------ */
function Defs({ id }: { id: string }) {
    return (
        <defs>
            <radialGradient id={`rose-${id}`} cx="50%" cy="42%" r="62%">
                <stop offset="0" stopColor="#FFC4D6" />
                <stop offset=".55" stopColor="#E8517F" />
                <stop offset="1" stopColor="#B21F55" />
            </radialGradient>
            <radialGradient id={`lily-${id}`} cx="50%" cy="30%" r="80%">
                <stop offset="0" stopColor="#FFF4F8" />
                <stop offset=".6" stopColor="#F9A8C4" />
                <stop offset="1" stopColor="#E0558A" />
            </radialGradient>
            <linearGradient id={`leaf-${id}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#86A85E" />
                <stop offset="1" stopColor="#36652F" />
            </linearGradient>
            <linearGradient id={`gold-${id}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#F3D77E" />
                <stop offset=".5" stopColor="#C9902A" />
                <stop offset="1" stopColor="#8A5A0C" />
            </linearGradient>
            <radialGradient id={`ruby-${id}`} cx="35%" cy="30%" r="70%">
                <stop offset="0" stopColor="#FF8AA0" />
                <stop offset=".5" stopColor="#D41F4A" />
                <stop offset="1" stopColor="#7A0F2A" />
            </radialGradient>
        </defs>
    );
}

function Rose({ id, cx, cy, r }: { id: string; cx: number; cy: number; r: number }) {
    const ring = (rad: number, pr: number, fill: string, stroke: string, off = 0) =>
        [0, 1, 2, 3, 4].map((i) => {
            const a = ((i * 72 + off) * Math.PI) / 180;
            return (
                <circle key={`${rad}-${i}`} cx={Math.cos(a) * rad} cy={Math.sin(a) * rad} r={pr} fill={fill} stroke={stroke} strokeWidth=".6" strokeOpacity=".55" />
            );
        });
    return (
        <g transform={`translate(${cx} ${cy}) scale(${r / 20})`}>
            {ring(11, 11, `url(#rose-${id})`, "#9E1948")}
            <circle r="11" fill="#F0668F" />
            {ring(6.5, 6, "#F9A6C0", "#C93A6B", 36)}
            <circle r="5" fill="#E4497C" />
            <path d="M-3.4 0 C-3.4 -3.6 3.6 -3.6 3.6 0 C3.6 3.8 -2.4 3.8 -2.4 0" fill="none" stroke="#9E1948" strokeWidth=".9" />
            <circle r="1.4" fill="#F6D777" />
        </g>
    );
}

function Lily({ id, cx, cy, r }: { id: string; cx: number; cy: number; r: number }) {
    return (
        <g transform={`translate(${cx} ${cy}) scale(${r / 20})`}>
            {[0, 1, 2, 3, 4, 5].map((i) => (
                <path key={i} d="M0 0 C-7 -8 -6 -20 0 -24 C6 -20 7 -8 0 0Z" fill={`url(#lily-${id})`} stroke="#D14A82" strokeWidth=".6" strokeOpacity=".5" transform={`rotate(${i * 60})`} />
            ))}
            <circle r="3.6" fill="#F6D777" />
            <circle r="1.4" fill="#C9902A" />
        </g>
    );
}

function Leaf({ id, x, y, rot, s = 1 }: { id: string; x: number; y: number; rot: number; s?: number }) {
    return (
        <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
            <path d="M0 0 C6 -8 18 -8 26 0 C18 8 6 8 0 0Z" fill={`url(#leaf-${id})`} />
            <path d="M2 0 L23 0" stroke="#27491f" strokeOpacity=".45" strokeWidth=".8" />
        </g>
    );
}

function Drop({ id, x, y, len = 22 }: { id: string; x: number; y: number; len?: number }) {
    return (
        <g>
            <path d={`M${x} ${y} L${x} ${y + len}`} stroke={`url(#gold-${id})`} strokeWidth="1.6" />
            <path d={`M${x} ${y + len} c-3.4 3.2 -3.4 8.4 0 11.4 c3.4 -3 3.4 -8.2 0 -11.4Z`} fill={`url(#ruby-${id})`} stroke="#6b0f26" strokeWidth=".5" />
        </g>
    );
}

/* ------------------------------------------------------------------ */
/* Corner: anchored top-left. Flip with CSS for other corners.         */
/* ------------------------------------------------------------------ */
export function FloralCorner({ className = "" }: { className?: string }) {
    const id = clean(useId());
    const half = (
        <g>
            <path d="M4 128 C22 118 32 102 36 82 C40 60 58 44 82 42 C100 40 114 32 126 12" fill="none" stroke={`url(#gold-${id})`} strokeWidth="2.6" strokeLinecap="round" />
            <path d="M82 42 C92 35 101 43 95 51 C90 56 83 51 87 47" fill="none" stroke={`url(#gold-${id})`} strokeWidth="1.8" strokeLinecap="round" />
            <path d="M36 82 C28 78 22 86 28 92 C33 96 38 90 34 87" fill="none" stroke={`url(#gold-${id})`} strokeWidth="1.8" strokeLinecap="round" />
            <Leaf id={id} x={58} y={58} rot={-35} s={0.9} />
            <Leaf id={id} x={74} y={36} rot={-60} s={0.8} />
            <Leaf id={id} x={104} y={36} rot={-20} s={0.85} />
            <Leaf id={id} x={44} y={96} rot={20} s={0.75} />
            <Rose id={id} cx={104} cy={26} r={11} />
            <circle cx="122" cy="16" r="3" fill="#F6C94E" />
            <circle cx="64" cy="76" r="3" fill="#E4497C" />
            <circle cx="116" cy="40" r="2.2" fill="#F6C94E" />
            <Drop id={id} x={82} y={56} len={16} />
        </g>
    );
    return (
        <svg viewBox="0 0 180 180" className={className} aria-hidden="true" focusable="false">
            <Defs id={id} />
            {half}
            <g transform="matrix(0 1 1 0 0 0)">{half}</g>
            <Rose id={id} cx={44} cy={44} r={24} />
            <Lily id={id} cx={78} cy={78} r={10} />
        </svg>
    );
}

/* ------------------------------------------------------------------ */
/* Lotus flourish for the bottom centre                                */
/* ------------------------------------------------------------------ */
export function LotusFlourish({ className = "" }: { className?: string }) {
    const id = clean(useId());
    const vine = (
        <g>
            <path d="M172 60 C152 50 132 64 112 54 C92 44 72 56 52 48 C36 42 22 48 8 38" fill="none" stroke={`url(#gold-${id})`} strokeWidth="2.2" strokeLinecap="round" />
            <path d="M112 54 C118 46 128 50 124 57" fill="none" stroke={`url(#gold-${id})`} strokeWidth="1.6" strokeLinecap="round" />
            <path d="M52 48 C56 40 66 44 62 51" fill="none" stroke={`url(#gold-${id})`} strokeWidth="1.6" strokeLinecap="round" />
            <Leaf id={id} x={146} y={56} rot={-25} s={0.85} />
            <Leaf id={id} x={96} y={50} rot={25} s={0.8} />
            <Leaf id={id} x={70} y={52} rot={-30} s={0.8} />
            <Leaf id={id} x={30} y={46} rot={20} s={0.7} />
            <Rose id={id} cx={122} cy={50} r={10} />
            <Rose id={id} cx={62} cy={45} r={8.5} />
            <Rose id={id} cx={14} cy={38} r={7} />
            <circle cx="140" cy="46" r="2.4" fill="#F6C94E" />
            <circle cx="84" cy="44" r="2.2" fill="#E4497C" />
            <Drop id={id} x={96} y={58} len={10} />
        </g>
    );
    return (
        <svg viewBox="0 0 420 96" className={className} aria-hidden="true" focusable="false">
            <Defs id={id} />
            {vine}
            <g transform="translate(420 0) scale(-1 1)">{vine}</g>
            {/* leaves under lotus */}
            <path d="M164 62 C186 52 198 58 210 66 C222 58 234 52 256 62 C238 74 222 72 210 66 C198 72 182 74 164 62Z" fill={`url(#leaf-${id})`} />
            {/* lotus */}
            {[-62, -36, 36, 62].map((a) => (
                <path key={a} d="M210 60 C196 52 192 34 202 18 C212 34 214 50 210 60Z" fill={`url(#lily-${id})`} stroke={`url(#gold-${id})`} strokeWidth="1.2" transform={`rotate(${a} 210 60)`} />
            ))}
            {[-18, 18].map((a) => (
                <path key={a} d="M210 60 C198 50 196 30 210 10 C224 30 222 50 210 60Z" fill={`url(#rose-${id})`} stroke={`url(#gold-${id})`} strokeWidth="1.2" transform={`rotate(${a} 210 60)`} />
            ))}
            <path d="M210 60 C198 50 198 30 210 8 C222 30 222 50 210 60Z" fill="#F7708F" stroke={`url(#gold-${id})`} strokeWidth="1.4" />
            <path d="M210 56 C205 46 205 30 210 18" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="1" />
            <Drop id={id} x={210} y={66} len={12} />
        </svg>
    );
}

/* ------------------------------------------------------------------ */
/* Round bouquet cluster (side decoration)                             */
/* ------------------------------------------------------------------ */
export function FlowerBouquet({ className = "" }: { className?: string }) {
    const id = clean(useId());
    return (
        <svg viewBox="0 0 160 160" className={className} aria-hidden="true" focusable="false">
            <Defs id={id} />
            {[0, 40, 80, 120, 160, 200, 240, 280, 320].map((a) => {
                const r = (a * Math.PI) / 180;
                return <Leaf key={a} id={id} x={80 + Math.cos(r) * 30} y={80 + Math.sin(r) * 30} rot={a} s={1.5} />;
            })}
            <Rose id={id} cx={80} cy={80} r={26} />
            <Rose id={id} cx={46} cy={64} r={19} />
            <Rose id={id} cx={116} cy={62} r={20} />
            <Lily id={id} cx={60} cy={110} r={15} />
            <Lily id={id} cx={104} cy={108} r={16} />
            <Lily id={id} cx={82} cy={36} r={13} />
            <circle cx="30" cy="94" r="4" fill="#F6C94E" />
            <circle cx="132" cy="92" r="4" fill="#F6C94E" />
            <circle cx="80" cy="132" r="3.5" fill="#E4497C" />
        </svg>
    );
}

/* ------------------------------------------------------------------ */
/* Wreath ring that surrounds a round portrait                         */
/* ------------------------------------------------------------------ */
export function WreathRing({ className = "" }: { className?: string }) {
    const id = clean(useId());
    const items = Array.from({ length: 20 }).map((_, i) => {
        const a = (i / 20) * Math.PI * 2 - Math.PI / 2;
        return { a, deg: (a * 180) / Math.PI, x: 150 + Math.cos(a) * 128, y: 150 + Math.sin(a) * 128, i };
    });
    return (
        <svg viewBox="0 0 300 300" className={className} aria-hidden="true" focusable="false">
            <Defs id={id} />
            <circle cx="150" cy="150" r="128" fill="none" stroke={`url(#gold-${id})`} strokeWidth="3" />
            <circle cx="150" cy="150" r="117" fill="none" stroke={`url(#gold-${id})`} strokeWidth="1.2" strokeDasharray="2 4" />
            {items.map((p) => (
                <Leaf key={`l${p.i}`} id={id} x={p.x} y={p.y} rot={p.deg + 90 + (p.i % 2 ? 40 : -40)} s={0.7} />
            ))}
            {items.map((p) =>
                p.i % 2 === 0 ? (
                    <Rose key={`r${p.i}`} id={id} cx={p.x} cy={p.y} r={p.i % 4 === 0 ? 13 : 10} />
                ) : (
                    <Lily key={`y${p.i}`} id={id} cx={p.x} cy={p.y} r={8} />
                ),
            )}
        </svg>
    );
}

/* ------------------------------------------------------------------ */
/* Turned gold scroll finial (points right; mirror with scale-x-[-1])  */
/* ------------------------------------------------------------------ */
export function ScrollFinial({ className = "" }: { className?: string }) {
    const id = clean(useId());
    return (
        <svg viewBox="0 0 76 110" className={className} aria-hidden="true" focusable="false">
            <defs>
                <linearGradient id={`fv-${id}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#6B4608" />
                    <stop offset=".18" stopColor="#E9C25E" />
                    <stop offset=".38" stopColor="#FFF0B8" />
                    <stop offset=".6" stopColor="#CF9B34" />
                    <stop offset=".85" stopColor="#8A5A0C" />
                    <stop offset="1" stopColor="#4A2E04" />
                </linearGradient>
                <radialGradient id={`fb-${id}`} cx="38%" cy="30%" r="75%">
                    <stop offset="0" stopColor="#FFF3C4" />
                    <stop offset=".35" stopColor="#E3B650" />
                    <stop offset=".75" stopColor="#9A6A12" />
                    <stop offset="1" stopColor="#5A3704" />
                </radialGradient>
            </defs>
            <rect x="0" y="14" width="9" height="82" rx="4" fill={`url(#fv-${id})`} />
            <rect x="9" y="26" width="7" height="58" rx="3" fill={`url(#fv-${id})`} />
            <ellipse cx="31" cy="55" rx="18" ry="35" fill={`url(#fb-${id})`} />
            <path d="M22 24 C30 40 30 70 22 86 M30 21 C40 40 40 70 30 89 M38 24 C46 42 46 68 38 86" fill="none" stroke="#7A4E0A" strokeOpacity=".55" strokeWidth="1.2" />
            <ellipse cx="25" cy="38" rx="4" ry="9" fill="#fff" fillOpacity=".4" />
            <rect x="47" y="36" width="6" height="38" rx="3" fill={`url(#fv-${id})`} />
            <rect x="53" y="42" width="5" height="26" rx="2.5" fill={`url(#fv-${id})`} />
            <ellipse cx="62" cy="55" rx="8" ry="15" fill={`url(#fb-${id})`} />
            <path d="M68 44 C76 50 76 60 68 66 C71 60 71 50 68 44Z" fill={`url(#fv-${id})`} />
        </svg>
    );
}

/* Tiny gold flower used on the scroll rollers */
export function RollBlossom({ className = "" }: { className?: string }) {
    const id = clean(useId());
    return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
            <Defs id={id} />
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                <ellipse key={i} cx="20" cy="9" rx="3.6" ry="8" fill={`url(#gold-${id})`} transform={`rotate(${i * 45} 20 20)`} />
            ))}
            <circle cx="20" cy="20" r="4.4" fill="#8A1F3F" stroke="#F3D77E" strokeWidth="1" />
        </svg>
    );
}