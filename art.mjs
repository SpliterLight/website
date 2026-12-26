// Split one ray into a fan of spectral lines. Each glass pane is drawn back to front.
export function optic() {
  const fan = Array.from({ length: 121 }, (_, i) => {
    const n = i / 120,
      hue = 13 + 244 * n;
    return `<path d="M346 ${273 + 18 * n} L740 ${91 + 409 * n}" stroke="hsl(${hue} 92% 70%)" stroke-width="${i % 8 === 0 ? 2 : 1}" opacity="${i % 8 === 0 ? 0.98 : 0.52}"/>`;
  }).join("");
  const glass = Array.from({ length: 13 }, (_, i) => {
    let x = 158 + i * 15,
      y = 101 + i * 6;
    return `<g transform="translate(${x} ${y})"><path d="M0 65 160 0 160 305 0 370Z" fill="url(#pane)" stroke="url(#rim)" stroke-width="1.2"/><path d="M0 65 160 0 164 3 4 69 4 370 0 370Z" fill="url(#rim)" opacity=".72"/><path d="M0 65 160 305M160 0 0 370" stroke="#cac3ff" stroke-opacity=".16" stroke-width=".7"/></g>`;
  }).join("");
  return `<svg viewBox="0 0 660 590" aria-hidden="true" class="optic" xmlns="http://www.w3.org/2000/svg">
 <defs>
 <linearGradient id="pane" x2=".67" y2="1"><stop stop-color="#e4e9ff" stop-opacity=".52"/><stop offset=".24" stop-color="#7371c3" stop-opacity=".13"/><stop offset=".53" stop-color="#ac9ff5" stop-opacity=".03"/><stop offset=".8" stop-color="#7c63b9" stop-opacity=".2"/><stop offset="1" stop-color="#ffb597" stop-opacity=".54"/></linearGradient>
 <linearGradient id="rim" x2=".4" y2="1"><stop stop-color="#ffdec0"/><stop offset=".32" stop-color="#b2bfff"/><stop offset=".65" stop-color="#abbafa" stop-opacity=".24"/><stop offset="1" stop-color="#f6d7ff"/></linearGradient>
 <radialGradient id="glow"><stop stop-color="#fffada"/><stop offset=".11" stop-color="#ffbc94" stop-opacity=".85"/><stop offset="1" stop-color="#fc876e" stop-opacity="0"/></radialGradient>
 <linearGradient id="beam"><stop stop-color="#ff9765" stop-opacity="0"/><stop offset=".55" stop-color="#ffb190"/><stop offset="1" stop-color="white"/></linearGradient>
 </defs>
 <g fill="none" stroke="currentColor" stroke-opacity=".17"><circle cx="322" cy="297" r="258" stroke-dasharray="2 6"/><circle cx="322" cy="297" r="212"/><path d="M322 13V578M40 297H611" stroke-dasharray="2 9"/></g>
 ${glass}<g class="fan">${fan}</g><path d="M0 277 348 280" stroke="url(#beam)" stroke-width="3"/><ellipse cx="345" cy="281" rx="97" ry="60" fill="url(#glow)"/><circle cx="345" cy="281" r="4" fill="white"/>
 </svg>`;
}
