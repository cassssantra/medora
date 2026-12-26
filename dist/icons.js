const paths = {
  pin:'<path d="M20 10c0 5.2-5.3 10-7.4 11.7a.94.94 0 0 1-1.2 0C9.3 20 4 15.2 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>',
  down:'<path d="m6 9 6 6 6-6"/>', left:'<path d="m15 6-6 6 6 6"/>', right:'<path d="m9 6 6 6-6 6"/>',
  search:'<circle cx="10.8" cy="10.8" r="7.6"/><path d="m16.5 16.5 4.9 4.9"/>',
  user:'<circle cx="12" cy="7.5" r="4.3"/><path d="M4 21v-1.4C4 16.2 7.4 15 12 15s8 1.2 8 4.6V21"/>',
  cart:'<path d="M1 3h2.6c.8 0 1.1.4 1.3 1.2l2.3 11.2c.2.9.8 1.3 1.6 1.3h10.5M5.4 6h15.2q1.5 0 1.1 1.5l-1.5 5.3q-.2 1-1.5 1H7"/><circle cx="9" cy="20.4" r="1"/><circle cx="18" cy="20.4" r="1"/>',
  pill:'<path d="M4 20a5.3 5.3 0 0 1 0-7.5L12.5 4a5.3 5.3 0 0 1 7.5 7.5L11.5 20A5.3 5.3 0 0 1 4 20ZM8 8.5l7.5 7.5"/>',
  flask:'<path d="M8.2 2h7.6M9.4 2v7l-6 9.6C2.4 20.3 3.3 22 5.4 22h13.2c2.1 0 3-1.7 2-3.4l-6-9.6V2M7 13.5q2-1.3 5.4 0t5.2 0"/>',
  heartpulse:'<path d="M3.6 12C-1.9 3.4 7.6.3 12 6c4.5-5.7 14-2.6 8.4 6-1.9 2.9-6 6.6-8.4 8.5l-4.4-4M2 13h6l2.5-4.5L13 16l2-4h3"/>',
  heart:'<path d="M12 21C10 19.4 2 14 2 8.6 2 3 8.6.9 12 6c3.4-5.1 10-3 10 2.6C22 14 14 19.4 12 21Z"/>',
  leaf:'<path d="M6 18C.4 9.5 9 5.5 13.5 5.2q4.4-.2 7.2-3 .7 9.8-4.1 14.6c-2.8 2.8-7.3 3-10.6 1.2ZM3 21l12-11"/>',
  discount:'<path d="M9 3.3c2.1-2.1 3.9-2.1 6 0 3-.4 5.1 1.5 5.3 4.4 2.5 2.1 2.5 5.5 0 7.6-.2 3.2-2.5 5-5.3 5-2 2.2-4 2.2-6 0-3 0-5.2-2-5.3-5-2.5-2.1-2.5-5.5 0-7.6C4 4.7 6 3 9 3.3Z"/><path d="m8.8 15.2 6.4-6.4M9 9h.1m5.9 6h.1" stroke-width="2.25"/>',
  upload:'<path d="M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4M12 16V3M6.8 8.2 12 3l5.2 5.2"/>',
  truck:'<path d="M2 6q0-1 1-1h11v12H8m-5 0H2v-3m12-6h4.4l3.6 5v4h-1.8m-6.2 0h1.7M1 9h6m-5 3h3.5"/><circle cx="5.6" cy="17.4" r="2.3"/><circle cx="18" cy="17.4" r="2.3"/>',
  plus:'<path d="M5 12h14M12 5v14"/>', minus:'<path d="M5 12h14"/>', close:'<path d="M5 5l14 14M5 19 19 5"/>',
  check:'<path d="m4 12 5 5L20 6"/>',
  file:'<path d="M5 4Q5 2 7 2h7l5 5v13q0 2-2 2H7q-2 0-2-2ZM14 2v6h5M9 14h6m-3-3v6"/>',
  box:'<path d="m12 2 9 5v10l-9 5-9-5V7Zm0 20V12L3 7m9 5 9-5m-4.5 2.5-9-5"/>',
  clock:'<circle cx="12" cy="12" r="9.5"/><path d="M12 6v6l4 2"/>',
  calendar:'<rect x="3" y="5" rx="2" width="18" height="16"/><path d="M7 3v4m10-4v4M3 10h18M8 14h3m2 3h3"/>',
  bag:'<path d="M4 7h16l1.2 13q0 1.5-1.8 1.5H4.6q-1.8 0-1.8-1.5ZM8 9V5a4 4 0 0 1 8 0v4"/>',
  shield:'<path d="M12 2q4 2.5 8.5 3v6c0 5.5-4.6 9.1-8.5 11-3.9-1.9-8.5-5.5-8.5-11V5Q8 4.5 12 2Z"/><path d="m8 12 2.6 2.6 5.4-5.4"/>',
  info:'<circle cx="12" cy="12" r="9.6"/><path d="M12 11v5m0-9v.3"/>'
}
function icon(name, size = 20) {
  return `<svg width="${size}" height="${size}" class="i i-${name}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${paths[name]}</svg>`
}
document.querySelectorAll('[data-icon]').forEach(el=>el.outerHTML=icon(el.dataset.icon))
