/* ═══════════════════════════════════════════════════════════════════
   SHARED.JS — Nadia & co
   Heroicons · Traductions FR/EN · Switch Langue · Anime.js
   ═══════════════════════════════════════════════════════════════════ */

// ─── HEROICONS SVG REGISTRY ───
const HEROICONS = {
  // UI icons
  'envelope':      `<svg class="hi hi-envelope" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"/></svg>`,
  'phone':         `<svg class="hi hi-phone" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"/></svg>`,
  'map-pin':       `<svg class="hi hi-map-pin" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"/><path d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"/></svg>`,
  'heart':         `<svg class="hi hi-heart" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"/></svg>`,
  'cog':           `<svg class="hi hi-cog" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z"/><path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>`,
  'magnifying-glass': `<svg class="hi hi-search" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"/></svg>`,
  'shopping-cart': `<svg class="hi hi-cart" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z"/></svg>`,
  'star':          `<svg class="hi hi-star" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z"/></svg>`,
  'rocket-launch': `<svg class="hi hi-rocket" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z"/></svg>`,
  'truck':         `<svg class="hi hi-truck" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12"/></svg>`,
  'cube':          `<svg class="hi hi-cube" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9"/></svg>`,
  'sparkles':      `<svg class="hi hi-sparkles" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z"/></svg>`,
  'users':         `<svg class="hi hi-users" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z"/></svg>`,
  'hand-raised':   `<svg class="hi hi-hand" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M10.05 4.575a1.575 1.575 0 10-3.15 0v3m3.15-3l-2.12 6.742m3.15-6.742v3m0 0l-2.12 6.742m0 0a1.575 1.575 0 00-3.15 0v.035c0 .682.16 1.355.461 1.956m3.15 0v.036c0 .682.16 1.355.461 1.956M5.93 11.317l.461 1.806m0 0a1.575 1.575 0 012.12-.057m0 0l.461 1.806m0 0a1.575 1.575 0 01-2.12.057m0 0l-.461-1.806m6.751 1.674l-.461-1.806m0 0a1.575 1.575 0 012.12 0m0 0l.461 1.806m0 0a1.575 1.575 0 01-2.12-.057m0 0l-.461-1.806m5.381-1.244L16.22 7.7a1.575 1.575 0 00-2.58-1.313l-.91.777m5.38 1.244a1.575 1.575 0 00-.36-2.484l-1.14-.637"/></svg>`,
  'globe-alt':     `<svg class="hi hi-globe" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418"/></svg>`,
  'check-badge':   `<svg class="hi hi-check-badge" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z"/></svg>`,
  'arrow-right':   `<svg class="hi hi-arrow-right" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"/></svg>`,
  'arrow-left':    `<svg class="hi hi-arrow-left" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"/></svg>`,
  'lock-closed':   `<svg class="hi hi-lock" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"/></svg>`,
  'chat-bubble':   `<svg class="hi hi-chat" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155"/></svg>`,
  'chevron-right': `<svg class="hi hi-chevron-right" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8.25 4.5l7.5 7.5-7.5 7.5"/></svg>`,
  'chevron-left':  `<svg class="hi hi-chevron-left" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15.75 19.5L8.25 12l7.5-7.5"/></svg>`,
  'chevron-down':  `<svg class="hi hi-chevron-down" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M19.5 8.25l-7.5 7.5-7.5-7.5"/></svg>`,
  'x-mark':        `<svg class="hi hi-x" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 18L18 6M6 6l12 12"/></svg>`,
  'check':         `<svg class="hi hi-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 12.75l6 6 9-13.5"/></svg>`,
  'exclamation-triangle': `<svg class="hi hi-warning" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"/></svg>`,
  'trophy':        `<svg class="hi hi-trophy" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 007.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M18.75 4.236c.982.143 1.954.317 2.916.52A6.003 6.003 0 0116.27 9.728M18.75 4.236V4.5c0 2.108-.966 3.99-2.48 5.228m0 0a6.023 6.023 0 01-2.77.896m0 0a6.023 6.023 0 01-2.77-.896"/></svg>`,
  'gift':          `<svg class="hi hi-gift" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.25v8.25a1.5 1.5 0 01-1.5 1.5H5.25a1.5 1.5 0 01-1.5-1.5v-8.25M12 4.875A2.625 2.625 0 109.375 7.5H12m0-2.625V7.5m0-2.625A2.625 2.625 0 1114.625 7.5H12m0 0V21m-8.625-9.75h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z"/></svg>`,
  'clock':         `<svg class="hi hi-clock" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`,
  'newspaper':     `<svg class="hi hi-newspaper" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 01-2.25 2.25M16.5 7.5V18a2.25 2.25 0 002.25 2.25M16.5 7.5V5.25c0-.621-.504-1.125-1.125-1.125H4.125C3.504 4.125 3 4.629 3 5.25v12.75c0 .621.504 1.125 1.125 1.125h12.375z"/></svg>`,
  'sun':           `<svg class="hi hi-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z"/></svg>`,
  'moon':          `<svg class="hi hi-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z"/></svg>`,
  'wallet':        `<svg class="hi hi-wallet" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a2.25 2.25 0 00-2.25-2.25H15a3 3 0 11-6 0H5.25A2.25 2.25 0 003 12m18 0v6a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 18v-6m18 0V9M3 12V9m18 0a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 9m18 0V6.75A2.25 2.25 0 0018.75 4.5H5.25A2.25 2.25 0 003 6.75V9"/></svg>`,
  'eye':           `<svg class="hi hi-eye" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"/><path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>`,
  'trash':         `<svg class="hi hi-trash" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"/></svg>`,
  'document-text': `<svg class="hi hi-document" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"/></svg>`,
  'academic-cap':  `<svg class="hi hi-academic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5"/></svg>`,
  'cake':          `<svg class="hi hi-cake" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.25c.621 0 1.125.504 1.125 1.125V3.5h1.125c.621 0 1.125.504 1.125 1.125S15.12 5.75 14.25 5.75H13.125v1.125c0 .621-.504 1.125-1.125 1.125s-1.125-.504-1.125-1.125V5.75H9.75c-.621 0-1.125-.504-1.125-1.125S9.129 3.5 9.75 3.5h1.125V3.375C10.875 2.754 11.379 2.25 12 2.25zM4.875 8.625h14.25c.621 0 1.125.504 1.125 1.125v1.5h-16.5v-1.5c0-.621.504-1.125 1.125-1.125zM3.75 12.75h16.5v6.75c0 .621-.504 1.125-1.125 1.125H4.875c-.621 0-1.125-.504-1.125-1.125v-6.75z"/></svg>`,
  'queue-list':    `<svg class="hi hi-list" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3.75 12h16.5m-16.5 3.75h16.5M3.75 19.5h16.5M5.625 4.5h12.75a1.875 1.875 0 010 3.75H5.625a1.875 1.875 0 010-3.75z"/></svg>`,
  'download':      `<svg class="hi hi-download" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3"/></svg>`,
  'plus':          `<svg class="hi hi-plus" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4.5v15m7.5-7.5h-15"/></svg>`,
  'minus':         `<svg class="hi hi-minus" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M19.5 12h-15"/></svg>`,
  'shopping-bag':  `<svg class="hi hi-bag" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"/></svg>`,
  'building-storefront': `<svg class="hi hi-store" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M13.5 21v-7.5a.75.75 0 01.75-.75h3a.75.75 0 01.75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349m-16.5 11.65V9.35m0 0a3.001 3.001 0 003.75-.615A2.993 2.993 0 009.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 002.25 1.016c.896 0 1.7-.393 2.25-1.016a3.001 3.001 0 003.75.614m-16.5 0a3.004 3.004 0 01-.621-4.72L4.318 3.44A1.5 1.5 0 015.378 3h13.243a1.5 1.5 0 011.06.44l1.19 1.189a3 3 0 01-.621 4.72m-13.5 8.65h3.75a.75.75 0 00.75-.75V13.5a.75.75 0 00-.75-.75H6.75a.75.75 0 00-.75.75v3.75c0 .415.336.75.75.75z"/></svg>`,
  'clipboard':     `<svg class="hi hi-clipboard" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15.666 3.888A2.25 2.25 0 0013.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 01-.75.75H9a.75.75 0 01-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 01-2.25 2.25H6.75A2.25 2.25 0 014.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 011.927-.184"/></svg>`,
  'photo':         `<svg class="hi hi-photo" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21zm16.5-12.75a.75.75 0 11-1.5 0 .75.75 0 011.5 0z"/></svg>`,
  'tag':           `<svg class="hi hi-tag" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 005.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 009.568 3z"/><path d="M6 6h.008v.008H6V6z"/></svg>`,
  'fire':          `<svg class="hi hi-fire" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z"/><path d="M12 18a3.75 3.75 0 00.495-7.467 5.99 5.99 0 00-1.925 3.546 5.974 5.974 0 01-2.133-1A3.75 3.75 0 0012 18z"/></svg>`,
  'bolt':          `<svg class="hi hi-bolt" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"/></svg>`,
  'info':          `<svg class="hi hi-info" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z"/></svg>`,
  'arrow-trending-up': `<svg class="hi hi-trending" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941"/></svg>`,
  'currency-dollar': `<svg class="hi hi-dollar" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`,
  // ─── PROJECT-SPECIFIC ICONS ───
  'utensils':      `<svg class="hi hi-utensils" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.25v15m0 0H8.25m3.75 0h3.75M12 2.25c-1.5 0-3 .75-3 3v4.5c0 .75.75 1.5 1.5 1.5h3c.75 0 1.5-.75 1.5-1.5v-4.5c0-2.25-1.5-3-3-3zM4.5 21.75V12.75c0-.75.75-1.5 1.5-1.5h1.5v10.5M19.5 21.75V12.75c0-.75-.75-1.5-1.5-1.5h-1.5v10.5"/></svg>`,
  'suit':          `<svg class="hi hi-suit" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M7.5 21l2.25-6.75h4.5L16.5 21M10.5 9.75l-6 10.5M13.5 9.75l6 10.5M12 3a3 3 0 100 6 3 3 0 000-6z"/></svg>`,
  'scissors':      `<svg class="hi hi-scissors" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" y1="4" x2="8.12" y2="15.88"/><line x1="14.47" y1="14.48" x2="20" y2="20"/><line x1="8.12" y1="8.12" x2="12" y2="12"/></svg>`,
  'chef-hat':      `<svg class="hi hi-chef" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 13.87V18h12v-4.13M6 13.87A4 4 0 018 6.26V3h8v3.26a4 4 0 012 7.61M6 13.87v-1.5m12 1.5v-1.5"/></svg>`,
  'handshake':     `<svg class="hi hi-handshake" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20.42 4.58a5.4 5.4 0 00-7.65 0l-.77.78-.77-.78a5.4 5.4 0 00-7.65 0C1.56 5.88 1 7.06 1 8.28c0 1.22.56 2.4 1.58 3.7l.77.78L12 20l8.65-7.24.77-.78c1.02-1.3 1.58-2.48 1.58-3.7 0-1.22-.56-2.4-1.58-3.7z"/></svg>`,
  'award':         `<svg class="hi hi-award" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/></svg>`,
  'star-filled':   `<svg class="hi hi-star-fill" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z"/></svg>`,
  'facebook':      `<svg class="hi hi-facebook" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>`,
  'instagram':     `<svg class="hi hi-instagram" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`,
  'music':         `<svg class="hi hi-music" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`,
  'leaf':          `<svg class="hi hi-leaf" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>`,
  'home':          `<svg class="hi hi-home" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9.5L12 3l9 6.5V21a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z"/><polyline points="9 21 9 12 15 12 15 21"/></svg>`,
  'celebration':   `<svg class="hi hi-celebration" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z"/></svg>`,
  'target':        `<svg class="hi hi-target" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>`,
  'briefcase':     `<svg class="hi hi-briefcase" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 7H4a2 2 0 00-2 2v10a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2z"/><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"/></svg>`,
  'diamond':       `<svg class="hi hi-diamond" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2 9l10-7 10 7-10 13L2 9z"/></svg>`,
  'palette':       `<svg class="hi hi-palette" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.9 0 1.5-.6 1.5-1.5 0-.4-.2-.7-.5-.9-.3-.2-.5-.5-.5-.9 0-.8.7-1.5 1.5-1.5H14c3.3 0 6-2.7 6-6 0-4.4-3.6-8-8-8z"/></svg>`,
  'clear':         `<svg class="hi hi-clear" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>`,
  'gem':           `<svg class="hi hi-gem" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12l4 6-10 13L2 9l4-6z"/></svg>`,
};

/**
 * Get a Heroicon SVG by name from the registry
 */
function heroicon(name, className = '') {
  const key = name?.trim();
  let svg = HEROICONS[key];
  if (!svg && key) {
    svg = `<svg class="hi hi-fallback" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z"/></svg>`;
  }
  if (className && svg) {
    svg = svg.replace('<svg', `<svg class="${className}"`);
  }
  return svg || '';
}

// ─── TRADUCTIONS FR/EN ───
const LANG_KEY = 'nadia_lang';

const TRADUCTIONS = {
  /* === NAV === */
  'nav.accueil':     { fr: 'Accueil', en: 'Home' },
  'nav.boutique':    { fr: 'Boutique', en: 'Shop' },
  'nav.traiteur':    { fr: 'Traiteur', en: 'Catering' },
  'nav.mode':        { fr: 'Mode', en: 'Fashion' },
  'nav.blog':        { fr: 'Blog', en: 'Blog' },
  'nav.apropos':     { fr: 'À propos', en: 'About' },
  'nav.contact':     { fr: 'Contact', en: 'Contact' },
  'nav.commander':   { fr: 'Commander', en: 'Order' },
  'nav.boutique-link': { fr: 'Boutique', en: 'Shop' },
  'nav.panier':      { fr: 'Panier', en: 'Cart' },

  /* === HERO === */
  'hero.eyebrow':    { fr: 'Bienvenue chez Nadia & co — Lomé, Togo', en: 'Welcome to Nadia & co — Lomé, Togo' },
  'hero.title1':     { fr: "L'art du ", en: 'The art of ' },
  'hero.title2':     { fr: 'goût', en: 'taste' },
  'hero.title3':     { fr: "& de l'élégance", en: '& elegance' },
  'hero.sub':        { fr: 'Amuse-bouches raffinés, pagnes Bazin, chaussures et accessoires de prestige.<br>Une référence unique entre gastronomie et mode africaine.', en: 'Refined appetizers, Bazin fabrics, shoes and prestige accessories.<br>A unique reference between gastronomy and African fashion.' },
  'hero.btn1':       { fr: 'Découvrir la boutique', en: 'Discover the shop' },
  'hero.btn2':       { fr: 'Notre traiteur', en: 'Our catering' },

  /* === FLOAT CARDS === */
  'float.satisfaction': { fr: 'Satisfaction', en: 'Satisfaction' },
  'float.ravis':        { fr: '+500 clients ravis', en: '+500 happy clients' },
  'float.livraison':    { fr: 'Livraison', en: 'Delivery' },
  'float.delai':        { fr: 'Délai garanti', en: 'Guaranteed time' },
  'float.qualite':      { fr: 'Qualité', en: 'Quality' },
  'float.maison':       { fr: 'Fait maison', en: 'Homemade' },
  'float.decouvrir':    { fr: 'Découvrir', en: 'Discover' },

  /* === MARQUEE === */
  'marquee.items': {
    fr: ['Amuse-bouches', 'Pagnes Bazin', 'Chaussures', 'Foulards', 'Accessoires', 'Traiteur événementiel', 'Livraison Lomé', 'Sur mesure'],
    en: ['Appetizers', 'Bazin Fabrics', 'Shoes', 'Scarves', 'Accessories', 'Event Catering', 'Lomé Delivery', 'Custom Made']
  },

  /* === INTRO === */
  'intro.tag':       { fr: 'Notre histoire', en: 'Our story' },
  'intro.title1':    { fr: 'Bien plus qu\'une boutique —<br>', en: 'Much more than a shop —<br>' },
  'intro.title2':    { fr: 'une expérience', en: 'an experience' },
  'intro.title3':    { fr: 'togolaise', en: 'from Togo' },
  'intro.body':      { fr: 'Nadia & co est née d\'une passion double : l\'amour de la bonne cuisine artisanale et la fierté du style africain. Chaque produit porte cette conviction : le quotidien mérite d\'être vécu avec raffinement et authenticité.', en: 'Nadia & co was born from a dual passion: the love of good artisan cuisine and the pride of African style. Every product carries this conviction: everyday life deserves to be lived with refinement and authenticity.' },
  'intro.feat1':     { fr: 'Qualité irréprochable', en: 'Impeccable quality' },
  'intro.feat1d':    { fr: 'chaque pièce sélectionnée avec soin', en: 'each piece carefully selected' },
  'intro.feat2':     { fr: 'Livraison à domicile', en: 'Home delivery' },
  'intro.feat2d':    { fr: 'Lomé et toute la région', en: 'Lomé and the whole region' },
  'intro.feat3':     { fr: 'Fait avec amour', en: 'Made with love' },
  'intro.feat3d':    { fr: 'passion et authenticité africaine', en: 'passion and African authenticity' },
  'intro.link':      { fr: 'En savoir plus sur Nadia', en: 'Learn more about Nadia' },
  'intro.specialite':{ fr: 'Spécialité', en: 'Specialty' },
  'intro.spec1':     { fr: 'Amuse-bouches & Traiteur', en: 'Appetizers & Catering' },
  'intro.collection':{ fr: 'Collection', en: 'Collection' },
  'intro.spec2':     { fr: 'Mode & Accessoires', en: 'Fashion & Accessories' },

  /* === CATEGORIES === */
  'cats.label':      { fr: 'Nos univers', en: 'Our worlds' },
  'cats.title':      { fr: 'Tout ce qui fait ', en: 'Everything that makes ' },
  'cats.pill1':      { fr: 'Traiteur', en: 'Catering' },
  'cats.name1':      { fr: 'Amuse-bouches<br>& Traiteur', en: 'Appetizers<br>& Catering' },
  'cats.desc1':      { fr: 'Fabrication artisanale · Sur commande', en: 'Artisan made · On order' },
  'cats.btn1':       { fr: 'Commander', en: 'Order' },
  'cats.pill2':      { fr: 'Mode', en: 'Fashion' },
  'cats.name2':      { fr: 'Chaussures<br>& Mode', en: 'Shoes<br>& Fashion' },
  'cats.desc2':      { fr: 'Collections premium', en: 'Premium collections' },
  'cats.btn2':       { fr: 'Voir la collection', en: 'See collection' },
  'cats.pill3':      { fr: 'Tissus', en: 'Fabrics' },
  'cats.name3':      { fr: 'Pagnes, Bazin<br>& Foulards', en: 'Fabrics, Bazin<br>& Scarves' },
  'cats.desc3':      { fr: 'Qualité supérieure', en: 'Superior quality' },
  'cats.btn3':       { fr: 'Explorer', en: 'Explore' },
  'cats.pill4':      { fr: 'Accessoires', en: 'Accessories' },
  'cats.name4':      { fr: 'Bijoux<br>& Accessoires', en: 'Jewelry<br>& Accessories' },
  'cats.desc4':      { fr: 'Pièces uniques', en: 'Unique pieces' },
  'cats.btn4':       { fr: 'Découvrir', en: 'Discover' },

  /* === WHY (BENTO) === */
  'why.label':       { fr: 'Pourquoi nous choisir', en: 'Why choose us' },
  'why.title':       { fr: 'Des raisons ', en: 'Concrete ' },
  'why.title2':      { fr: 'concrètes', en: 'reasons' },
  'why.b1num':       { fr: '48h', en: '48h' },
  'why.b1label':     { fr: 'Livraison garantie', en: 'Guaranteed delivery' },
  'why.b1title':     { fr: 'Commandez aujourd\'hui, ', en: 'Order today, ' },
  'why.b1title2':    { fr: 'recevez demain', en: 'receive tomorrow' },
  'why.b1body':      { fr: 'Livraison à domicile à Lomé. Pas de surprise, pas de délai incertain — on vous livre en 48h max, en personne.', en: 'Home delivery in Lomé. No surprise, no uncertain delay — we deliver within 48h, in person.' },
  'why.b2title':     { fr: 'Paiement ', en: 'Pay on ' },
  'why.b2title2':    { fr: 'à la livraison', en: 'delivery' },
  'why.b2body':      { fr: 'Pas de carte bancaire, pas de virement. Vous payez en cash quand vous recevez votre commande. Zéro risque.', en: 'No credit card, no transfer. You pay cash when you receive your order. Zero risk.' },
  'why.b3title':     { fr: 'WhatsApp ', en: 'WhatsApp ' },
  'why.b3title2':    { fr: 'direct', en: 'direct' },
  'why.b3body':      { fr: 'Une question ? Un devis ? Écrivez-nous sur WhatsApp. Réponse en moins de 2h, pas un chatbot — Nadia elle-même.', en: 'A question? A quote? Write to us on WhatsApp. Reply in under 2h, not a chatbot — Nadia herself.' },
  'why.b4title':     { fr: 'Satisfait ou ', en: 'Satisfied or ' },
  'why.b4title2':    { fr: 'on refait', en: 'we redo it' },
  'why.b4body':      { fr: 'Un problème avec votre commande ? On la refait sans poser de questions. Votre satisfaction n\'est pas négociable.', en: 'A problem with your order? We redo it without questions. Your satisfaction is non-negotiable.' },
  'why.b5num':       { fr: '100%', en: '100%' },
  'why.b5label':     { fr: 'Fait maison', en: 'Homemade' },
  'why.b5title':     { fr: 'Zéro produit industriel, ', en: 'Zero industrial product, ' },
  'why.b5title2':    { fr: 'ici au Togo', en: 'here in Togo' },
  'why.b5body':      { fr: 'Chaque amuse-bouche préparé le jour J. Chaque tissu coupé et choisi à la main. Pas de stock, pas de surproduction — que du sur-mesure.', en: 'Every appetizer made fresh daily. Every fabric cut and chosen by hand. No stock, no overproduction — only made-to-measure.' },

  /* === TESTIMONIALS === */
  'testi.stars':     { fr: '★★★★★', en: '★★★★★' },

  /* === CTA === */
  'cta.title1':      { fr: 'Prête à vivre l\'expérience<br>', en: 'Ready to experience<br>' },
  'cta.title2':      { fr: 'Nadia & co ?', en: 'Nadia & co?' },
  'cta.sub':         { fr: 'Rejoignez des centaines de clients qui nous font confiance chaque jour.', en: 'Join hundreds of clients who trust us every day.' },
  'cta.btn':         { fr: 'Commencer mes achats', en: 'Start shopping' },

  /* === NEWSLETTER === */
  'nl.label':        { fr: 'Newsletter', en: 'Newsletter' },
  'nl.title':        { fr: 'Restez ', en: 'Stay ' },
  'nl.title2':       { fr: 'inspiré(e)', en: 'inspired' },
  'nl.desc':         { fr: 'Soyez la première à découvrir nos nouvelles collections, menus traiteur exclusifs et offres spéciales. Pas de spam, que de l\'authentique — promis.', en: 'Be the first to discover our new collections, exclusive catering menus and special offers. No spam, only authentic content — promised.' },
  'nl.placeholder':  { fr: 'votre@email.com', en: 'your@email.com' },
  'nl.subscribe':    { fr: 'S\'abonner', en: 'Subscribe' },
  'nl.subscribed':   { fr: '✓ Abonné !', en: '✓ Subscribed!' },
  'nl.subscribers':  { fr: 'abonnés', en: 'subscribers' },
  'nl.guarantee':    { fr: '1 email/semaine max', en: '1 email/week max' },
  'nl.invalid':      { fr: 'Email invalide', en: 'Invalid email' },
  'nl.exists':       { fr: 'Déjà abonné(e)', en: 'Already subscribed' },
  'nl.thanks':       { fr: 'Merci ! Vous êtes abonné(e) à la newsletter', en: 'Thank you! You are subscribed to the newsletter' },
  'nl.success':      { fr: 'Merci ! Vous êtes abonné(e)', en: 'Thank you! You are subscribed' },

  /* === FOOTER === */
  'footer.desc':     { fr: 'Votre référence togolaise pour les amuse-bouches artisanaux, la mode et les accessoires de prestige. Fait avec amour à Lomé.', en: 'Your Togolese reference for artisan appetizers, fashion and prestige accessories. Made with love in Lomé.' },
  'footer.boutique': { fr: 'Boutique', en: 'Shop' },
  'footer.liens':    { fr: 'Liens', en: 'Links' },
  'footer.contact':  { fr: 'Contact', en: 'Contact' },
  'footer.navigation': { fr: 'Navigation', en: 'Navigation' },
  'footer.copyright':{ fr: '© 2026 Nadia & co — Tous droits réservés', en: '© 2026 Nadia & co — All rights reserved' },
  'footer.made':     { fr: 'Fait avec amour à Lomé', en: 'Made with love in Lomé' },
  'footer.livraison':{ fr: 'Livraison', en: 'Delivery' },
  'footer.amuse':    { fr: 'Amuse-bouches', en: 'Appetizers' },
  'footer.chaussures':{ fr: 'Chaussures', en: 'Shoes' },
  'footer.pagnes':   { fr: 'Pagnes & Bazin', en: 'Fabrics & Bazin' },
  'footer.foulards': { fr: 'Foulards', en: 'Scarves' },
  'footer.accessoires':{ fr: 'Accessoires', en: 'Accessories' },

  /* === BOUTIQUE === */
  'shop.title':      { fr: 'Notre Boutique', en: 'Our Shop' },
  'shop.subtitle':   { fr: 'Amuse-bouches, mode, accessoires — tout l\'univers Nadia & co réuni dans une vitrine pensée pour vous.', en: 'Appetizers, fashion, accessories — the entire Nadia & co universe gathered in a showcase designed for you.' },
  'shop.search':     { fr: 'Rechercher un produit...', en: 'Search a product...' },
  'shop.tout':       { fr: 'Tout voir', en: 'All' },
  'shop.categories': { fr: 'Catégories', en: 'Categories' },
  'shop.trier':      { fr: 'Trier par', en: 'Sort by' },
  'shop.prix':       { fr: 'Prix', en: 'Price' },
  'shop.popularite': { fr: 'Popularité', en: 'Popularity' },
  'shop.nouveaute':  { fr: 'Nouveauté', en: 'Newest' },
  'shop.empty':      { fr: 'Aucun produit trouvé', en: 'No products found' },
  'shop.cart':       { fr: 'Panier', en: 'Cart' },
  'shop.cartempty':  { fr: 'Votre panier est vide', en: 'Your cart is empty' },
  'shop.total':      { fr: 'Total', en: 'Total' },
  'shop.checkout':   { fr: 'Commander via WhatsApp', en: 'Order via WhatsApp' },
  'shop.instock':    { fr: 'En stock', en: 'In stock' },
  'shop.stockleft':  { fr: 'Plus que', en: 'Only' },
  'shop.outstock':   { fr: 'Rupture', en: 'Out of stock' },
  'shop.sold':       { fr: 'Produit indisponible', en: 'Product unavailable' },
  'shop.voir':       { fr: 'Voir', en: 'View' },

  /* === ABOUT === */
  'about.kicker':    { fr: 'Notre histoire · Nos valeurs · Notre passion', en: 'Our story · Our values · Our passion' },
  'about.title1':    { fr: 'Nadia & co', en: 'Nadia & co' },
  'about.title2':    { fr: 'au-delà<br>du commerce', en: 'beyond<br>business' },
  'about.quote':     { fr: '"Ce que nous faisons est une extension de nous-mêmes — chaque plat, chaque tissu, chaque accessoire porte notre cœur."<br><br>— Garba Nadia, Fondatrice', en: '"What we do is an extension of ourselves — every dish, every fabric, every accessory carries our heart."<br><br>— Garba Nadia, Founder' },
  'about.tag':       { fr: 'La fondatrice', en: 'The founder' },
  'about.name':      { fr: 'Garba Nadia,<br>', en: 'Garba Nadia,<br>' },
  'about.name2':     { fr: 'une femme, une vision', en: 'a woman, a vision' },
  'about.body1':     { fr: 'Née à Lomé, Nadia a grandi dans une famille où la cuisine et l\'élégance n\'étaient pas séparées — la table était toujours belle, les tenues toujours soignées. Cette double passion l\'a naturellement conduite à créer Nadia & co.', en: 'Born in Lomé, Nadia grew up in a family where cooking and elegance were inseparable — the table was always beautiful, the outfits always refined. This dual passion naturally led her to create Nadia & co.' },
  'about.body2':     { fr: 'Un espace où la gastronomie artisanale rencontre la mode africaine de prestige.', en: 'A space where artisan gastronomy meets prestigious African fashion.' },
  'about.body3':     { fr: 'Aujourd\'hui, Nadia & co est devenue une référence à Lomé — mais surtout, une famille pour ses clients qui reviennent non pas par habitude, mais par amour.', en: 'Today, Nadia & co has become a reference in Lomé — but above all, a family for its clients who return not out of habit, but out of love.' },
  'about.sign':      { fr: '— Garba Nadia', en: '— Garba Nadia' },
  'about.clients':   { fr: 'Clients satisfaits', en: 'Satisfied clients' },
  'about.produits':  { fr: 'Univers produits', en: 'Product universes' },
  'about.delai':     { fr: 'Délai livraison max', en: 'Max delivery time' },
  'about.maison':    { fr: 'Fait maison', en: 'Homemade' },
  'about.services':  { fr: 'Nos services', en: 'Our services' },
  'about.servicet':  { fr: 'Tout ce que nous ', en: 'Everything we ' },
  'about.servicet2': { fr: 'faisons pour vous', en: 'do for you' },
  'about.serv1t':    { fr: 'Traiteur ', en: 'Exceptional ' },
  'about.serv1t2':   { fr: 'd\'exception', en: 'catering' },
  'about.serv1d':    { fr: 'Amuse-bouches, canapés, verrines — préparés le jour J avec des ingrédients frais.', en: 'Appetizers, canapés, verrines — prepared on the day with fresh ingredients.' },
  'about.serv2t':    { fr: 'Mode ', en: 'Authentic ' },
  'about.serv2t2':   { fr: 'authentique', en: 'fashion' },
  'about.serv2d':    { fr: 'Chaussures artisanales, pagnes Bazin, foulards bogolan et accessoires de prestige.', en: 'Handmade shoes, Bazin fabrics, Bogolan scarves and prestige accessories.' },
  'about.serv3t':    { fr: 'Livraison ', en: 'Fast ' },
  'about.serv3t2':   { fr: 'rapide', en: 'delivery' },
  'about.serv3d':    { fr: 'Commandez aujourd\'hui, recevez sous 48h à Lomé. Nadia gère personnellement chaque livraison.', en: 'Order today, receive within 48h in Lomé. Nadia personally handles each delivery.' },
  'about.parcours':  { fr: 'Notre parcours', en: 'Our journey' },
  'about.parcourst': { fr: 'Une histoire qui ', en: 'A story that ' },
  'about.parcourst2':{ fr: 'grandit', en: 'grows' },
  'about.valeurs':   { fr: 'Nos valeurs', en: 'Our values' },
  'about.valeurst':  { fr: 'Ce qui nous ', en: 'What drives ' },
  'about.valeurst2': { fr: 'anime', en: 'us' },
  'about.valeurstd': { fr: 'chaque jour', en: 'every day' },
  'about.temoignages':{ fr: 'Ils parlent de nous', en: 'They talk about us' },
  'about.temoignagest':{ fr: 'La parole de nos ', en: 'The voice of our ' },
  'about.temoignagest2':{ fr: 'clients', en: 'clients' },
  'about.ctattl':    { fr: 'Rejoignez la famille<br>', en: 'Join the family<br>' },
  'about.ctattl2':   { fr: 'Nadia & co', en: 'Nadia & co' },
  'about.ctasub':    { fr: 'Des centaines de clients nous font confiance. Votre tour ?', en: 'Hundreds of clients trust us. Your turn?' },
  'about.ctabtn1':   { fr: 'Découvrir la boutique', en: 'Discover the shop' },
  'about.ctabtn2':   { fr: 'Nous contacter', en: 'Contact us' },

  /* === CONTACT === */
  'contact.title1':  { fr: 'Restons en ', en: 'Let\'s stay in ' },
  'contact.title2':  { fr: 'contact', en: 'touch' },
  'contact.sub':     { fr: 'Une question ? Une commande spéciale ? Nadia vous répond en personne — toujours avec le sourire.', en: 'A question? A special order? Nadia answers you in person — always with a smile.' },
  'contact.info':    { fr: 'Coordonnées', en: 'Contact info' },
  'contact.form':    { fr: 'Envoyez-nous un message', en: 'Send us a message' },
  'contact.formd':   { fr: 'Remplissez le formulaire ci-dessous et nous vous répondrons dans les plus brefs délais.', en: 'Fill out the form below and we\'ll get back to you as soon as possible.' },
  'contact.nom':     { fr: 'Nom complet *', en: 'Full name *' },
  'contact.email':   { fr: 'Email *', en: 'Email *' },
  'contact.message': { fr: 'Votre message *', en: 'Your message *' },
  'contact.envoyer': { fr: 'Envoyer le message', en: 'Send message' },
  'contact.sujet':   { fr: 'Sujet', en: 'Subject' },
  'contact.faq':     { fr: 'Foire aux questions', en: 'Frequently asked questions' },
  'contact.fill':    { fr: 'Merci de remplir les champs obligatoires (*)', en: 'Please fill in all required fields (*)' },
  'contact.merci':   { fr: 'Message envoyé ✓ Nous vous répondrons rapidement !', en: 'Message sent ✓ We\'ll reply shortly!' },
  'contact.coord':   { fr: 'Coordonnées', en: 'Contact info' },
  'contact.tabs1':   { fr: 'Commande traiteur', en: 'Catering order' },
  'contact.tabs2':   { fr: 'Commande mode', en: 'Fashion order' },
  'contact.tabs3':   { fr: 'Autre demande', en: 'Other request' },
  'contact.faqq1':   { fr: 'Proposez-vous des réductions pour les commandes régulières ?', en: 'Do you offer discounts for regular orders?' },
  'contact.faqa1':   { fr: 'Oui ! Nos clients fidèles bénéficient de tarifs préférentiels et d\'avantages exclusifs dès la 3ème commande. Rejoignez notre programme de fidélité en nous contactant directement.', en: 'Yes! Our loyal customers get preferential rates and exclusive benefits from the 3rd order. Join our loyalty program by contacting us directly.' },
  'contact.faqq2':   { fr: 'Quels sont les délais de livraison ?', en: 'What are the delivery times?' },
  'contact.faqa2':   { fr: 'Nous livrons sous 48h à Lomé et ses environs. Les commandes traiteur nécessitent 24h de préparation minimum.', en: 'We deliver within 48h in Lomé and surrounding areas. Catering orders require at least 24h preparation.' },
  'contact.faqq3':   { fr: 'Puis-je payer par mobile money ?', en: 'Can I pay by mobile money?' },
  'contact.faqa3':   { fr: 'Absolument. Nous acceptons Flooz, TMoney et les virements bancaires. Le paiement mobile est le moyen le plus rapide.', en: 'Absolutely. We accept Flooz, TMoney and bank transfers. Mobile payment is the fastest method.' },
  'contact.faqq4':   { fr: 'Proposez-vous des créations sur mesure ?', en: 'Do you offer custom creations?' },
  'contact.faqa4':   { fr: 'Oui ! Que ce soit pour un menu traiteur personnalisé ou une pièce de mode unique, contactez-nous et nous réaliserons votre vision.', en: 'Yes! Whether for a custom catering menu or a unique fashion piece, contact us and we\'ll bring your vision to life.' },
  'contact.faqq5':   { fr: 'Comment passer une commande groupée ?', en: 'How to place a bulk order?' },
  'contact.faqa5':   { fr: 'Contactez-nous directement par téléphone ou WhatsApp pour toute commande de plus de 50 personnes ou pièces. Nous vous établissons un devis personnalisé sous 2h.', en: 'Contact us directly by phone or WhatsApp for any order over 50 people or items. We\'ll provide a customized quote within 2h.' },

  /* === MODE === */
  'mode.tag':        { fr: 'Mode & Style', en: 'Fashion & Style' },
  'mode.title1':     { fr: 'L\'élégance ', en: 'African ' },
  'mode.title2':     { fr: 'africaine', en: 'elegance' },
  'mode.title3':     { fr: 'à son apogée', en: 'at its peak' },
  'mode.sub':        { fr: 'Chaussures artisanales, pagnes Bazin, foulards bogolan et accessoires de prestige. Chaque pièce raconte une histoire — la vôtre.', en: 'Handmade shoes, Bazin fabrics, Bogolan scarves and prestige accessories. Each piece tells a story — yours.' },
  'mode.herobtn':    { fr: 'Voir tout', en: 'See all' },

  /* === TRAITEUR === */
  'traiteur.tag':    { fr: 'Traiteur événementiel', en: 'Event Catering' },
  'traiteur.title1': { fr: 'L\'art de la ', en: 'The art of ' },
  'traiteur.title2': { fr: 'gastronomie', en: 'gastronomy' },
  'traiteur.title3': { fr: 'qui fait la différence', en: 'that makes the difference' },
  'traiteur.sub':    { fr: 'Amuse-bouches raffinés pour vos événements — mariages, baptêmes, cocktails et réceptions. Préparés le jour J, livrés avec passion.', en: 'Refined appetizers for your events — weddings, baptisms, cocktails and receptions. Prepared on the day, delivered with passion.' },

  /* === PRODUIT === */
  'produit.add':     { fr: 'Ajouter au panier', en: 'Add to cart' },
  'produit.added':   { fr: 'Ajouté !', en: 'Added!' },
  'produit.choose':  { fr: 'Choisissez une pointure', en: 'Choose a size' },
  'produit.fav':     { fr: 'Ajouté aux favoris', en: 'Added to favorites' },
  'produit.unfav':   { fr: 'Retiré des favoris', en: 'Removed from favorites' },
  'produit.hover':   { fr: 'Survoler pour agrandir', en: 'Hover to zoom' },
  'produit.sim':     { fr: 'Vous aimerez aussi', en: 'You may also like' },

  /* === ADMIN === */
  'admin.login':     { fr: 'Administration', en: 'Administration' },
  'admin.password':  { fr: 'Mot de passe', en: 'Password' },
  'admin.connect':   { fr: 'Se connecter', en: 'Sign in' },
  'admin.error':     { fr: 'Mot de passe incorrect', en: 'Incorrect password' },
  'admin.products':  { fr: 'Produits', en: 'Products' },
  'admin.newsletter':{ fr: 'Newsletter', en: 'Newsletter' },
  'admin.total':     { fr: 'Total', en: 'Total' },
  'admin.actifs':    { fr: 'Actifs', en: 'Active' },
  'admin.vendus':    { fr: 'Vendus', en: 'Sold' },
  'admin.add':       { fr: 'Ajouter un produit', en: 'Add a product' },
  'admin.edit':      { fr: 'Modifier', en: 'Edit' },
  'admin.delete':    { fr: 'Supprimer', en: 'Delete' },
  'admin.marksold':  { fr: 'Marquer vendu', en: 'Mark as sold' },
  'admin.save':      { fr: 'Enregistrer', en: 'Save' },
  'admin.cancel':    { fr: 'Annuler', en: 'Cancel' },
  'admin.exportcsv': { fr: 'Exporter CSV', en: 'Export CSV' },
  'admin.nosub':     { fr: 'Aucun abonné pour le moment', en: 'No subscribers yet' },
  'admin.subscribers':{ fr: 'Abonnés', en: 'subscribers' },
  'admin.thismonth': { fr: 'Ce mois-ci', en: 'This month' },
  'admin.latest':    { fr: 'Dernier', en: 'Latest' },

  /* === WHATSAPP === */
  'wa.tip':          { fr: 'Commandez via WhatsApp', en: 'Order via WhatsApp' },

  /* === MISC === */
  'misc.unavailable':{ fr: 'Produit indisponible', en: 'Product unavailable' },
  'misc.passion':   { fr: 'Passion & amour', en: 'Passion & love' },
  'misc.togolaise': { fr: 'Togolaise de cœur', en: 'Togolese at heart' },
  'misc.passion2':  { fr: 'Passion & authenticité', en: 'Passion & authenticity' },
  'about.serv1l':   { fr: 'Voir nos menus', en: 'See our menus' },
  'about.serv2l':   { fr: 'Explorer la mode', en: 'Explore fashion' },
  'about.serv3l':   { fr: 'Commander', en: 'Order' },
  /* Timeline data */
  'tl.0.t': { fr: 'La naissance d\'une idée', en: 'The birth of an idea' },
  'tl.0.d': { fr: 'Nadia commence à préparer des amuse-bouches pour la famille et les amis. Les retours enthousiastes l\'encouragent à franchir le pas.', en: 'Nadia starts preparing appetizers for family and friends. The enthusiastic feedback encourages her to take the leap.' },
  'tl.1.t': { fr: 'Les premières commandes', en: 'The first orders' },
  'tl.1.d': { fr: 'Bouche-à-oreille aidant, les premières commandes officielles arrivent. Nadia prépare tout à la main, dans sa cuisine familiale, avec passion.', en: 'Word of mouth spreads, the first official orders arrive. Nadia prepares everything by hand in her family kitchen with passion.' },
  'tl.2.t': { fr: 'L\'expansion vers la mode', en: 'Expansion into fashion' },
  'tl.2.d': { fr: 'Nadia ajoute à son offre des pagnes, foulards et accessoires sélectionnés avec soin. La double identité de la marque prend forme.', en: 'Nadia adds carefully selected fabrics, scarves and accessories to her offering. The brand\'s dual identity takes shape.' },
  'tl.3.t': { fr: '500 clients franchis', en: '500 clients milestone' },
  'tl.3.d': { fr: 'Une étape symbolique : 500 clients satisfaits. Des mariages, baptêmes, événements pro — Nadia & co est devenue incontournable à Lomé.', en: 'A symbolic milestone: 500 satisfied clients. Weddings, baptisms, professional events — Nadia & co has become essential in Lomé.' },
  'tl.4.t': { fr: 'Nadia & co en ligne', en: 'Nadia & co online' },
  'tl.4.d': { fr: 'Lancement du site e-commerce pour servir les clients à Lomé, dans la région et bientôt dans toute l\'Afrique de l\'Ouest.', en: 'Launch of the e-commerce website to serve clients in Lomé, the region and soon all of West Africa.' },
  'tl.5.t': { fr: 'La référence de demain', en: 'Tomorrow\'s reference' },
  'tl.5.d': { fr: 'Avec de nouvelles collections mode et une communauté grandissante, Nadia & co trace sa route vers l\'excellence et s\'affirme comme LA référence togolaise.', en: 'With new fashion collections and a growing community, Nadia & co paves its way towards excellence and establishes itself as THE Togolese reference.' },
  /* Valeurs data */
  'val.0.t': { fr: 'L\'amour <em>du travail bien fait</em>', en: 'The love <em>of a job well done</em>' },
  'val.0.d': { fr: 'Chaque produit est une déclaration d\'intention. Pas de compromis sur la qualité, pas de produit dont nous ne serions pas fiers.', en: 'Every product is a statement. No compromise on quality, no product we wouldn\'t be proud of.' },
  'val.1.t': { fr: 'L\'élégance <em>africaine</em>', en: 'African <em>elegance</em>' },
  'val.1.d': { fr: 'Nous célébrons la richesse du continent à travers chaque création. La mode africaine n\'est pas une tendance — c\'est un héritage.', en: 'We celebrate the richness of the continent through every creation. African fashion is not a trend — it\'s a heritage.' },
  'val.2.t': { fr: 'L\'accessibilité <em>responsable</em>', en: 'Responsible <em>accessibility</em>' },
  'val.2.d': { fr: 'Luxe ne signifie pas inaccessible. Nous croyons en une beauté accessible, éthique et durable qui profite à tous.', en: 'Luxury doesn\'t mean inaccessible. We believe in accessible, ethical and sustainable beauty that benefits everyone.' },
  'val.3.t': { fr: 'L\'excellence <em>accessible</em>', en: 'Accessible <em>excellence</em>' },
  'val.3.d': { fr: 'Luxe ne signifie pas inaccessible. Nos prix reflètent la qualité sans l\'exclusivité arbitraire qui exclut.', en: 'Luxury does not mean inaccessible. Our prices reflect quality without the arbitrary exclusivity that excludes.' },
  'val.4.t': { fr: 'La croissance <em>responsable</em>', en: 'Responsible <em>growth</em>' },
  'val.4.d': { fr: 'Nous sourcions localement, travaillons avec des artisans locaux et contribuons activement à l\'économie togolaise.', en: 'We source locally, work with local artisans, and actively contribute to the Togolese economy.' },
  'val.5.t': { fr: 'La promesse <em>tenue</em>', en: 'Kept <em>promise</em>' },
  'val.5.d': { fr: 'Si nous le promettons, nous le livrons. Délais respectés, qualité garantie, satisfaction assurée à chaque commande.', en: 'If we promise it, we deliver it. Deadlines met, quality guaranteed, satisfaction assured on every order.' },
  /* Testimonials data */
  'testi.0.q': { fr: 'Nadia & co a sublimé mon mariage. Les amuse-bouches étaient divins, les pagnes magnifiques. Mes invités en parlent encore !', en: 'Nadia & co made my wedding sublime. The appetizers were divine, the fabrics magnificent. My guests still talk about it!' },
  'testi.0.n': { fr: 'Aminata Kofi', en: 'Aminata Kofi' },
  'testi.0.r': { fr: 'Mariage · Lomé 2025', en: 'Wedding · Lomé 2025' },
  'testi.1.q': { fr: 'Je commande régulièrement pour mes événements professionnels. La qualité est constante, la livraison toujours à l\'heure. Un partenaire fiable.', en: 'I regularly order for my professional events. The quality is consistent, delivery always on time. A reliable partner.' },
  'testi.1.n': { fr: 'Koffi Amégnigan', en: 'Koffi Amégnigan' },
  'testi.1.r': { fr: 'Chef d\'entreprise · Lomé', en: 'Business owner · Lomé' },
  'testi.2.q': { fr: 'Les escarpins sont magnifiques et tellement confortables ! Je les ai portés toute une soirée sans aucune gêne. Qualité exceptionnelle.', en: 'The heels are gorgeous and so comfortable! I wore them all evening without any discomfort. Exceptional quality.' },
  'testi.2.n': { fr: 'Mariam Diallo', en: 'Mariam Diallo' },
  'testi.2.r': { fr: 'Cliente mode · Lomé', en: 'Fashion client · Lomé' },
  'testi.3.q': { fr: 'J\'ai commandé un plateau traiteur pour le baptême de mon fils. Tout était parfait — présentation, goût, ponctualité. Nadia est une vraie professionnelle.', en: 'I ordered a catering platter for my son\'s baptism. Everything was perfect — presentation, taste, punctuality. Nadia is a true professional.' },
  'testi.3.n': { fr: 'Fatouma Mensah', en: 'Fatouma Mensah' },
  'testi.3.r': { fr: 'Baptême · Lomé 2026', en: 'Baptism · Lomé 2026' },
  'misc.verified':   { fr: 'Avis vérifié', en: 'Verified review' },
  'misc.lome':       { fr: 'Lomé, Togo', en: 'Lomé, Togo' },
  'misc.48h':        { fr: '48h', en: '48h' },
  'misc.plusque':    { fr: 'Plus que', en: 'Only' },

  /* === TOASTS === */
  'toast.invalid-email': { fr: 'Email invalide', en: 'Invalid email' },
  'toast.already-sub':   { fr: 'Déjà abonné(e)', en: 'Already subscribed' },
  'toast.already-sub2':  { fr: 'Déjà abonné(e) avec cet email', en: 'Already subscribed with this email' },
  'toast.subscribed':    { fr: 'Merci ! Vous êtes abonné(e)', en: 'Thank you! You are subscribed' },
  'toast.subscribed2':   { fr: 'Merci ! Vous êtes abonné(e) à la newsletter', en: 'Thank you! You are subscribed to the newsletter' },

  /* === CART === */
  'cart.title':      { fr: 'Mon Panier', en: 'My Cart' },
  'cart.empty':      { fr: 'Votre panier est vide', en: 'Your cart is empty' },
  'cart.total':      { fr: 'Total', en: 'Total' },
  'cart.checkout':   { fr: 'Procéder au paiement', en: 'Proceed to checkout' },
  'cart.whatsapp':   { fr: 'Commander via WhatsApp', en: 'Order via WhatsApp' },
  'cart.added':      { fr: 'ajouté au panier', en: 'added to cart' },
  'cart.removed':    { fr: 'Article retiré du panier', en: 'Item removed from cart' },
  'cart.unavailable':{ fr: 'Produit indisponible', en: 'Product unavailable' },
  'cart.add':        { fr: '+ Panier', en: '+ Cart' },
  'cart.addedbtn':   { fr: '✓ Ajouté', en: '✓ Added' },
  'cart.outofstock': { fr: 'Épuisé', en: 'Out of stock' },
  'cart.qty':        { fr: 'Qté', en: 'Qty' },

  /* === LANGUAGE === */
  'lang.fr':         { fr: 'FR', en: 'FR' },
  'lang.en':         { fr: 'EN', en: 'EN' },
};

// ─── LANGUAGE SYSTEM ───
// Priorité : paramètre URL (?lang=en) → localStorage → fr
const _urlLang = new URLSearchParams(window.location.search).get('lang');
let currentLang = (_urlLang && ['fr', 'en'].includes(_urlLang)) ? _urlLang : (localStorage.getItem(LANG_KEY) || 'fr');

function getText(key) {
  const entry = TRADUCTIONS[key];
  if (!entry) return key;
  return entry[currentLang] || entry.fr;
}

/**
 * Translate all elements with data-i18n attribute
 */
function translatePage() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const text = getText(key);
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
      el.setAttribute('placeholder', text);
    } else {
      el.innerHTML = text;
    }
  });

  // Update HTML lang attr
  document.documentElement.lang = currentLang;

  // Update language switcher buttons
  document.querySelectorAll('.lang-btn').forEach(btn => {
    const lang = btn.getAttribute('data-lang');
    btn.classList.toggle('active', lang === currentLang);
  });
}

/**
 * Switch language
 */
function switchLang(lang) {
  if (lang === currentLang) return;
  currentLang = lang;
  localStorage.setItem(LANG_KEY, lang);
  translatePage();
  // Re-render dynamic content if needed
  if (window.refreshLang) window.refreshLang();
}

/**
 * Initialize language system
 */
function initLang() {
  // Add language switcher to main nav ONLY (skip .nav-links children to avoid duplicates)
  const mainNav = document.querySelector('nav') || document.querySelector('.nl');
  if (!mainNav || mainNav.querySelector('.lang-switcher')) return;
  const ls = document.createElement('div');
  ls.className = 'lang-switcher';
  ls.style.cssText = 'display:inline-flex;gap:2px;margin-left:1rem;align-items:center';
  ls.innerHTML = `
    <button class="lang-btn" data-lang="fr" type="button" onclick="switchLang('fr')" style="background:none;border:1px solid rgba(201,148,58,.3);color:rgba(255,255,255,.5);padding:2px 8px;border-radius:4px;font-size:.65rem;font-weight:600;font-family:'Jost',sans-serif;cursor:pointer;transition:all .3s">FR</button>
    <button class="lang-btn" data-lang="en" type="button" onclick="switchLang('en')" style="background:none;border:1px solid rgba(201,148,58,.3);color:rgba(255,255,58,.5);padding:2px 8px;border-radius:4px;font-size:.65rem;font-weight:600;font-family:'Jost',sans-serif;cursor:pointer;transition:all .3s">EN</button>
  `;
  // Insert before last child or at end of nav
  if (mainNav.lastElementChild && mainNav.lastElementChild.tagName === 'BUTTON') {
    mainNav.insertBefore(ls, mainNav.lastElementChild);
  } else {
    mainNav.appendChild(ls);
  }

  // Style active lang
  const style = document.createElement('style');
  style.textContent = `
    .lang-btn.active{background:rgba(201,148,58,.2)!important;border-color:rgba(201,148,58,.6)!important;color:#fff!important}
    .lang-btn:hover{background:rgba(201,148,58,.1)!important;border-color:rgba(201,148,58,.5)!important;color:var(--or)!important}
    .hi{display:inline-block;vertical-align:middle;width:1em;height:1em;flex-shrink:0}
    .hi.hi-envelope,.hi.hi-phone,.hi.hi-map-pin{width:1.1em;height:1.1em}
    .cat-card,.prod-card{transition:transform .3s cubic-bezier(.23,1,.32,1),box-shadow .3s;transform:perspective(800px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg))}
    .cart-drawer{position:fixed;top:0;right:0;bottom:0;width:380px;background:rgba(16,6,10,.97);backdrop-filter:blur(20px);border-left:1px solid rgba(201,148,58,.15);z-index:800;transform:translateX(100%);transition:transform .5s cubic-bezier(.23,1,.32,1);display:flex;flex-direction:column}
    .cart-drawer.open{transform:translateX(0)}
    .cart-drawer-head{padding:1.5rem 2rem;border-bottom:1px solid rgba(255,255,255,.05);display:flex;align-items:center;justify-content:space-between}
    .cd-title{font-family:'Cormorant Garamond',serif;font-size:1.5rem;font-weight:600;color:#fff}
    .cd-close{width:36px;height:36px;border-radius:50%;border:1px solid rgba(255,255,255,.1);background:transparent;color:rgba(255,255,255,.5);font-size:1.2rem;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all .3s}
    .cd-close:hover{border-color:var(--or);color:var(--or)}
    .cart-items{flex:1;overflow-y:auto;padding:1.5rem 2rem}
    .cart-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;color:rgba(255,255,255,.2);text-align:center}
    .cart-empty-emoji{font-size:3.5rem;margin-bottom:1rem;opacity:.3}
    .cart-empty-text{font-size:.85rem;font-weight:300}
    .ci{display:flex;gap:1rem;align-items:center;padding:1rem 0;border-bottom:1px solid rgba(255,255,255,.04)}
    .ci-thumb{width:56px;height:48px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:1.1rem;font-weight:700;font-family:'Syne',sans-serif;color:rgba(255,255,255,.7);flex-shrink:0;text-transform:uppercase;letter-spacing:.02em}
    .ci-info{flex:1}
    .ci-name{font-size:.82rem;font-weight:500;color:#fff;margin-bottom:.2rem}
    .ci-price{font-size:.78rem;color:var(--or);font-weight:600;margin-bottom:.2rem}
    .ci-qty{display:flex;align-items:center;gap:.4rem;margin-top:.2rem}
    .ci-qty-btn{width:24px;height:24px;border-radius:50%;border:1px solid rgba(255,255,255,.1);background:transparent;color:rgba(255,255,255,.4);font-size:.85rem;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all .2s;font-family:Jost,sans-serif}
    .ci-qty-btn:hover{background:var(--or);border-color:var(--or);color:var(--nr)}
    .ci-qty-val{font-size:.8rem;font-weight:500;color:#fff;min-width:18px;text-align:center}
    .ci-remove{background:transparent;border:none;color:rgba(255,255,255,.2);font-size:1.1rem;cursor:pointer;transition:color .3s;padding:.2rem}
    .ci-remove:hover{color:#ff4b4b}
    .cart-footer{padding:1.5rem 2rem;border-top:1px solid rgba(255,255,255,.05)}
    .cart-total{display:flex;justify-content:space-between;margin-bottom:1.2rem}
    .ct-label{font-size:.8rem;color:rgba(255,255,255,.4)}
    .ct-value{font-family:'Cormorant Garamond',serif;font-size:1.3rem;font-weight:600;color:var(--orl)}
    .cart-checkout{width:100%;background:linear-gradient(135deg,var(--or),var(--orl));color:var(--nr);border:none;padding:1.1rem;border-radius:8px;font-size:.8rem;font-weight:700;letter-spacing:.15em;text-transform:uppercase;cursor:pointer;font-family:'Jost',sans-serif;transition:all .3s;box-shadow:0 6px 24px rgba(201,148,58,.3)}
    .cart-checkout:hover{transform:translateY(-2px);box-shadow:0 10px 32px rgba(201,148,58,.5)}
    .cart-wa{width:100%;background:rgba(37,211,102,.1);border:1px solid rgba(37,211,102,.25);color:rgba(37,211,102,.8);padding:.85rem;border-radius:8px;font-size:.75rem;font-weight:600;letter-spacing:.1em;text-transform:uppercase;cursor:pointer;font-family:'Jost',sans-serif;margin-top:.8rem;transition:all .3s}
    .cart-wa:hover{background:rgba(37,211,102,.2);color:#25d366}
    .cart-overlay{position:fixed;inset:0;background:rgba(0,0,0,.6);backdrop-filter:blur(4px);z-index:799;opacity:0;pointer-events:none;transition:opacity .4s}
    .cart-overlay.show{opacity:1;pointer-events:all}
    .cart-num{background:var(--or);color:var(--nr);width:20px;height:20px;border-radius:50%;font-size:.65rem;font-weight:700;display:inline-flex;align-items:center;justify-content:center;transition:transform .3s}
    .cart-num.bump{transform:scale(1.5)}
    @media(max-width:800px){.cart-drawer{width:100%}}
  `;
  document.head.appendChild(style);

  translatePage();
}

// ─── ANIME.JS ANIMATIONS ───
/**
 * Initialize anime.js enhanced animations
 * Does NOT conflict with existing CSS reveal system.
 * Only targets elements NOT already using CSS reveal.
 */
function initAnimeAnimations() {
  if (typeof anime === 'undefined') return;

  // Animate stat numbers on scroll (count-up effect)
  document.querySelectorAll('.stat-num[data-target]').forEach(el => {
    const target = parseInt(el.getAttribute('data-target'));
    const suffix = el.getAttribute('data-suffix') || '';
    
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const anim = { val: 0 };
          const targetVal = target;
          function updateCount() {
            const step = Math.ceil(targetVal / 30);
            let current = 0;
            const interval = setInterval(() => {
              current += step;
              if (current >= targetVal) {
                current = targetVal;
                clearInterval(interval);
              }
              el.textContent = current + suffix;
            }, 60);
          }
          updateCount();
          obs.unobserve(el);
        }
      });
    }, { threshold: 0.5 });
    obs.observe(el);
  });

  // Subtle hover parallax effect on category cards
  document.querySelectorAll('.cat-card, .prod-card').forEach(el => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      el.style.setProperty('--rx', (y * -6) + 'deg');
      el.style.setProperty('--ry', (x * 6) + 'deg');
    });
    el.addEventListener('mouseleave', () => {
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
    });
  });

  // Dynamic gradient shimmer on hero sections
  document.querySelectorAll('.hero, .cta-sec, #hero-vanta, #about-hero').forEach(el => {
    // Handled by CSS animation instead
  });
}

// ─── UNIVERSAL CART SYSTEM ───
const CART_KEY = 'nadia_cart';

function getCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
  catch(e) { return []; }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  // Marquer le timestamp local pour la fusion Firestore
  localStorage.setItem('nadia_cart_ts', Date.now().toString());
  // Sync Firestore en arrière-plan
  syncCartToFirebase();
}

function cartAdd(product) {
  if (!product || product.stock === 0 || product.status === 'sold') {
    showCartToast(getText('cart.unavailable'));
    return false;
  }
  let cart = getCart();
  const existing = cart.find(c => c.id === product.id);
  if (existing) {
    existing.qty = (existing.qty || 1) + 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  saveCart(cart);
  updateCartBadges();
  showCartToast((product.name || '') + ' ' + getText('cart.added'), '✓');
  // Bump animation on all cart badges
  document.querySelectorAll('.cart-num').forEach(el => {
    el.classList.add('bump');
    setTimeout(() => el.classList.remove('bump'), 300);
  });
  return true;
}

function removeFromCart(id) {
  let cart = getCart().filter(c => c.id !== id);
  saveCart(cart);
  updateCartBadges();
  renderCartDrawer();    showCartToast(getText('cart.removed'));
}

function updateQuantity(id, delta) {
  let cart = getCart();
  const item = cart.find(c => c.id === id);
  if (!item) return;
  item.qty = Math.max(1, (item.qty || 1) + delta);
  saveCart(cart);
  updateCartBadges();
  renderCartDrawer();
}

function updateCartBadges() {
  const count = getCart().reduce((s, c) => s + (c.qty || 1), 0);
  document.querySelectorAll('.cart-num').forEach(el => {
    el.textContent = count;
  });
  // Also update inline cart count if present (index page)
  const topEl = document.getElementById('cart-count-top');
  if (topEl) topEl.textContent = count;
}

function getCartTotal() {
  return getCart().reduce((s, c) => s + c.price * (c.qty || 1), 0);
}

function renderCartDrawer() {
  const container = document.getElementById('cart-items');
  const totalEl = document.getElementById('cart-total');
  if (!container) return;
  const cart = getCart();
  if (!cart.length) {
    container.innerHTML = `<div class="cart-empty"><div class="cart-empty-text">${getText('cart.empty')}</div></div>`;
    if (totalEl) totalEl.textContent = '0 FCFA';
    return;
  }
  container.innerHTML = cart.map(c => `
    <div class="ci">
      <div class="ci-thumb" style="background:${c.bg || '#1A0A0D'}">${(c.name || '').charAt(0).toUpperCase()}</div>
      <div class="ci-info">
        <div class="ci-name">${c.name || ''}</div>
        <div class="ci-price">${(c.price * (c.qty || 1)).toLocaleString()} FCFA</div>
        <div class="ci-qty">
          <button class="ci-qty-btn" onclick="updateQuantity(${c.id},-1)">−</button>
          <span class="ci-qty-val">${c.qty || 1}</span>
          <button class="ci-qty-btn" onclick="updateQuantity(${c.id},1)">+</button>
        </div>
      </div>
      <button class="ci-remove" onclick="removeFromCart(${c.id})">✕</button>
    </div>`).join('');
  if (totalEl) totalEl.textContent = getCartTotal().toLocaleString() + ' FCFA';
}

function toggleCart() {
  const drawer = document.getElementById('cart-drawer');
  const overlay = document.getElementById('cart-overlay');
  if (!drawer || !overlay) return;
  const opening = !drawer.classList.contains('open');
  drawer.classList.toggle('open');
  overlay.classList.toggle('show');
  if (opening) {
    renderCartDrawer();
    // Prevent body scroll
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = '';
  }
}

function orderWhatsApp() {
  const cart = getCart();
  const items = cart.map(c => `- ${c.name} ×${c.qty || 1} (${(c.price * (c.qty || 1)).toLocaleString()} FCFA)`).join('\n');
  const total = getCartTotal();
  const msg = encodeURIComponent(
    `Bonjour Nadia & co,\nJe souhaite commander:\n${items || '(à préciser)'}\n\nTotal: ${total.toLocaleString()} FCFA\n\nMerci !`
  );
  window.open('https://wa.me/22893286083?text=' + msg, '_blank');
}

function clearCart() {
  saveCart([]);
  updateCartBadges();
  renderCartDrawer();
}

// ─── FIRESTORE INTEGRATION ───

/** Vérifie si Firebase est disponible */
const FIREBASE_READY = typeof firebase !== 'undefined' && window.firebaseApp && window.firebaseApp.db && typeof window.firebaseApp.db.collection === 'function';

/** Cache des produits chargés depuis Firestore */
let __productsList = [];
let __productsLoaded = false;

/**
 * Fusionne les produits "locaux" (localStorage — mode démo, sauvegardes hors-ligne)
 * avec une liste distante : les produits locaux qui n'existent pas côté distant
 * (même id) sont ajoutés à la fin. Cela garantit qu'un produit ajouté en mode démo
 * apparaît aussi dans la boutique, même quand Firestore répond avec le catalogue de base.
 */
function mergeLocalProducts(list) {
  const merged = Array.isArray(list) ? list.slice() : [];
  try {
    const raw = localStorage.getItem('nadia_products');
    if (!raw) return merged;
    const local = JSON.parse(raw);
    if (!Array.isArray(local) || local.length === 0) return merged;
    const ids = new Set(merged.map(p => String(p && p.id)));
    local.forEach(p => {
      if (p && !ids.has(String(p.id))) {
        merged.push(p);
        ids.add(String(p.id));
      }
    });
  } catch(e) {}
  return merged;
}

/**
 * Initialise et charge les produits depuis Firestore
 * Fallback: localStorage cache → DEFAULT_PRODUCTS (firebase-config.js)
 * Les produits locaux (mode démo) sont toujours fusionnés à la fin.
 */
async function initFirebaseProducts() {
  if (__productsLoaded) return;

  // 1. Essayer Firestore
  if (FIREBASE_READY) {
    try {
      // Seed les produits par défaut si collection vide
      await window.firebaseApp.seedProducts();
      const products = await window.firebaseApp.getProducts();
      if (products && products.length > 0) {
        __productsList = mergeLocalProducts(products);
        // Cache dans localStorage pour fallback offline
        try { localStorage.setItem('nadia_products_cache', JSON.stringify(__productsList)); }
        catch(e) {}
        __productsLoaded = true;
        window.__PRODUCTS = __productsList;
        console.log('Produits chargés depuis Firestore (' + products.length + ' produits)');
        return;
      }
    } catch(e) {
      console.warn('Firestore indisponible, utilisation du cache local:', e.message);
    }
  }

  // 2. Fallback localStorage cache
  try {
    const cached = JSON.parse(localStorage.getItem('nadia_products_cache'));
    if (cached && cached.length > 0) {
      __productsList = mergeLocalProducts(cached);
      __productsLoaded = true;
      window.__PRODUCTS = __productsList;
      console.log('Produits chargés depuis le cache localStorage');
      return;
    }
  } catch(e) {}

  // 3. Fallback DEFAULT_PRODUCTS depuis firebase-config.js
  if (window.firebaseApp && window.firebaseApp.DEFAULT_PRODUCTS) {
    __productsList = mergeLocalProducts(window.firebaseApp.DEFAULT_PRODUCTS);
    __productsLoaded = true;      window.__PRODUCTS = __productsList;
    console.log('Produits par défaut utilisés');
  }
}

/**
 * Récupère les produits (attend Firestore si premier chargement)
 * @returns {Promise<Array>}
 */
async function getProducts() {
  if (!__productsLoaded) await initFirebaseProducts();
  window.__PRODUCTS = __productsList;
  return __productsList;
}

/**
 * Accès synchrone aux produits en cache (après initFirebaseProducts)
 * Pour les handlers inline (onclick, oninput, etc.)
 */
function getCachedProducts() {
  return window.__PRODUCTS || [];
}

/**
 * Sync le panier localStorage → Firestore (arrière-plan)
 * Appelé automatiquement après chaque modification du panier
 */
let __syncTimer = null;
function syncCartToFirebase() {
  if (!FIREBASE_READY || !window.firebaseApp.auth.currentUser) return;
  clearTimeout(__syncTimer);
  __syncTimer = setTimeout(async () => {
    try {
      const cart = getCart();
      const userId = window.firebaseApp.auth.currentUser.uid;
      await window.firebaseApp.db.collection('user_carts').doc(userId).set({
        items: cart,
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
      });
    } catch(e) {
      console.warn('Sync panier Firestore échoué:', e.message);
    }
  }, 500); // Debounce 500ms
}

/**
 * Charge le panier depuis Firestore (utilisateur connecté)
 * Fusionne avec le localStorage local
 */
async function loadCartFromFirebase() {
  if (!FIREBASE_READY || !window.firebaseApp.auth.currentUser) return;
  try {
    const userId = window.firebaseApp.auth.currentUser.uid;
    const doc = await window.firebaseApp.db.collection('user_carts').doc(userId).get();
    if (doc.exists && doc.data().items && doc.data().items.length) {
      const localCart = getCart();
      const fbCart = doc.data().items;
      // Garder le panier le plus récent (le plus rempli)
      // Comparer les timestamps pour déterminer le panier le plus récent
      const fbDate = doc.data().updatedAt?.toDate?.() || new Date(doc.data().updatedAt || 0);
      const localDate = new Date(parseInt(localStorage.getItem('nadia_cart_ts') || '0'));
      
      if (fbDate > localDate) {
        saveCart(fbCart);
        updateCartBadges();
        renderCartDrawer();
        // Sauvegarder le timestamp local pour synchro future
            localStorage.setItem('nadia_cart_ts', Date.now().toString());
        console.log('Panier synchronisé depuis Firestore (' + fbCart.length + ' articles)');
      } else if (localCart.length > 0) {
        // Forcer sync si panier local plus récent
        syncCartToFirebase();
      }
    }
  } catch(e) {
    console.warn('Chargement panier Firestore échoué:', e.message);
  }
}

/**
 * Abonnement newsletter via Firestore (ou fallback localStorage)
 * Fonction globale appelable depuis les pages
 * @param {string} email
 * @returns {Promise<boolean>} Succès
 */
window.subscribeNewsletterFirebase = async function(email) {
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return false;

  // Firestore first
  if (FIREBASE_READY) {
    try {
      await window.firebaseApp.addSubscriber(email);
      // Met à jour le compteur local si présent
      const countEl = document.getElementById('nl-count');
      if (countEl) {
        const current = parseInt(countEl.textContent) || 0;
        countEl.textContent = current + 1;
      }
      return true;
    } catch(e) {
      console.warn('Newsletter Firestore échoué, fallback localStorage:', e.message);
    }
  }

  // Fallback localStorage
  const NL_KEY = 'nadia_newsletter';
  let subs = [];
  try { subs = JSON.parse(localStorage.getItem(NL_KEY)) || []; } catch(e) {}
  if (subs.find(s => s.email === email)) return false;
  subs.push({ email, date: new Date().toISOString().split('T')[0] });
  try { localStorage.setItem(NL_KEY, JSON.stringify(subs)); } catch(e) {}
  const countEl = document.getElementById('nl-count');
  if (countEl) countEl.textContent = subs.length;
  return true;
};

/**
 * Charge et affiche le nombre d'abonnés depuis Firestore
 */
window.updateNewsletterCount = async function() {
  if (!FIREBASE_READY) return;
  try {
    const subs = await window.firebaseApp.getSubscribers();
    const countEl = document.getElementById('nl-count');
    if (countEl && subs) countEl.textContent = subs.length;
  } catch(e) {}
};

// Toast helper (shared, doesn't conflict with page-specific toast functions)
let _cartToastTimer;
function showCartToast(msg, icon = 'check') {
  // Try using page's toast if available
  if (typeof showToast === 'function') {
    showToast(msg, icon);
    return;
  }
  if (typeof showT === 'function') {
    showT(msg, icon);
    return;
  }
  // Fallback: create a temporary toast
  clearTimeout(_cartToastTimer);
  let t = document.getElementById('cart-toast-fallback');
  if (!t) {
    t = document.createElement('div');
    t.id = 'cart-toast-fallback';
    t.style.cssText = 'position:fixed;bottom:2.5rem;right:2.5rem;z-index:9999;background:rgba(26,10,13,.95);backdrop-filter:blur(20px);border:1px solid rgba(201,148,58,.25);border-radius:12px;padding:1rem 1.5rem;font-size:.82rem;font-weight:500;color:#fff;transform:translateY(120px) scale(.95);opacity:0;transition:all .45s cubic-bezier(.23,1,.32,1);max-width:300px;display:flex;align-items:center;gap:.8rem;font-family:Jost,sans-serif';
    t.innerHTML = '<span id="ctf-icon" style="width:32px;height:32px;border-radius:8px;background:rgba(201,148,58,.15);display:flex;align-items:center;justify-content:center;flex-shrink:0;font-size:1rem"></span><span id="ctf-msg"></span>';
    document.body.appendChild(t);
  }
  document.getElementById('ctf-icon').innerHTML = icon ? '<span class="material-icons">' + icon + '</span>' : '';
  document.getElementById('ctf-msg').textContent = msg;
  t.classList.add('show');
  t.style.transform = 'translateY(0) scale(1)';
  t.style.opacity = '1';
  _cartToastTimer = setTimeout(() => {
    t.style.transform = 'translateY(120px) scale(.95)';
    t.style.opacity = '0';
  }, 3500);
}

/**
 * Inject cart drawer HTML into the page
 */
function injectCartDrawer() {
  if (document.getElementById('cart-drawer')) return; // Already exists (boutique page)
  
  const html = `
<div class="cart-overlay" id="cart-overlay" onclick="toggleCart()"></div>
<div class="cart-drawer" id="cart-drawer">
  <div class="cart-drawer-head">
    <div class="cd-title">${getText('cart.title')}</div>
    <button class="cd-close" onclick="toggleCart()">✕</button>
  </div>
  <div class="cart-items" id="cart-items">
    <div class="cart-empty">

      <div class="cart-empty-text">${getText('cart.empty')}</div>
    </div>
  </div>
  <div class="cart-footer">
    <div class="cart-total">
      <span class="ct-label">${getText('cart.total')}</span>
      <span class="ct-value" id="cart-total">0 FCFA</span>
    </div>
    <button class="cart-checkout" onclick="showCartToast(getText('cart.checkout'))">${getText('cart.checkout')}</button>
    <button class="cart-wa" onclick="orderWhatsApp()">${getText('cart.whatsapp')}</button>
  </div>
</div>
  `;
  document.body.insertAdjacentHTML('beforeend', html);
}

/**
 * Inject cart icon into navs that don't have one
 */
function injectCartIcon() {
  // Only target main nav to avoid duplicates
  const nav = document.querySelector('nav') || document.querySelector('.nl');
  if (!nav || nav.querySelector('.cart-icon') || nav.querySelector('.nav-cart-lnk')) return;
  const ci = document.createElement('div');
  ci.className = 'cart-icon';
  ci.setAttribute('onclick', 'toggleCart()');
  ci.style.cssText = 'display:inline-flex;align-items:center;gap:.5rem;background:rgba(201,148,58,.1);border:1px solid rgba(201,148,58,.25);padding:.45rem 1rem;border-radius:100px;font-size:.65rem;font-weight:600;letter-spacing:.08em;color:var(--or);transition:all .3s;cursor:pointer;margin-left:.5rem';
  ci.innerHTML = `
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
    <span class="cart-num" id="cart-count">0</span>
  `;
  // Insert before the last child (usually CTA button or lang switcher)
  if (nav.lastElementChild && (nav.lastElementChild.tagName === 'BUTTON' || nav.lastElementChild.classList.contains('lang-switcher'))) {
    nav.insertBefore(ci, nav.lastElementChild);
  } else {
    nav.appendChild(ci);
  }
}

/**
 * Initialize cart system
 */
function initCart() {
  injectCartDrawer();
  injectCartIcon();
  updateCartBadges();
  
  // Close cart on Escape key
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      const drawer = document.getElementById('cart-drawer');
      if (drawer && drawer.classList.contains('open')) toggleCart();
    }
  });
}

/* ═══════════════════════════════════════════════════════════════════
   COOKIES & CONSENT RGPD · Tracking · Analytics
   ═══════════════════════════════════════════════════════════════════ */

// ─── CONSTANTES COOKIES ───
const COOKIE_CONSENT_KEY = 'nadia_cookie_consent';
const VISITOR_ID_KEY = 'nadia_visitor_id';
const SESSION_KEY = 'nadia_session';
const COOKIE_DOMAIN = window.location.hostname;
const COOKIE_EXPIRY = 365; // jours

/**
 * Définit un cookie
 */
function setCookie(name, value, days = COOKIE_EXPIRY) {
  const date = new Date();
  date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
  document.cookie = encodeURIComponent(name) + '=' + encodeURIComponent(value) +
    ';expires=' + date.toUTCString() + ';path=/;SameSite=Lax' +
    (window.location.protocol === 'https:' ? ';Secure' : '');
}

/**
 * Lit un cookie
 */
function getCookie(name) {
  const cookies = document.cookie.split(';').map(c => c.trim());
  for (const c of cookies) {
    const [k, ...v] = c.split('=');
    if (decodeURIComponent(k) === name) {
      return decodeURIComponent(v.join('='));
    }
  }
  return null;
}

/**
 * Supprime un cookie
 */
function deleteCookie(name) {
  document.cookie = encodeURIComponent(name) +
    '=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/;SameSite=Lax';
}

/**
 * Génère ou récupère un ID visiteur unique stocké en cookie
 */
function getVisitorId() {
  let id = getCookie(VISITOR_ID_KEY);
  if (!id) {
    id = 'v_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 10);
    setCookie(VISITOR_ID_KEY, id, COOKIE_EXPIRY);
  }
  return id;
}

/**
 * Consente (1) ou non (0) aux cookies analytics/marketing
 * Stocké en cookie + localStorage pour accès rapide
 */
function getCookieConsent() {
  // Priorité au cookie (cross-domain)
  const cookieVal = getCookie(COOKIE_CONSENT_KEY);
  if (cookieVal !== null) return cookieVal;
  // Fallback localStorage
  try {
    return localStorage.getItem(COOKIE_CONSENT_KEY) || '0';
  } catch (e) {
    return '0';
  }
}

function setCookieConsent(value) {
  // 'all' | 'necessary' | '0'
  setCookie(COOKIE_CONSENT_KEY, value, COOKIE_EXPIRY);
  try {
    localStorage.setItem(COOKIE_CONSENT_KEY, value);
  } catch (e) {}
  // Cacher la bannière
  const banner = document.getElementById('cookie-banner');
  if (banner) banner.classList.add('cb-hidden');
  // Activer/désactiver le tracking
  if (value === 'all') {
    initAdvancedTracking();
    trackPageViewIfConsented();
  }
}

function hasAnalyticsConsent() {
  return getCookieConsent() === 'all';
}

/**
 * Injecte la bannière de consentement RGPD
 */
function injectCookieBanner() {
  if (document.getElementById('cookie-banner')) return;
  if (getCookieConsent() !== '0') return; // Déjà consenti
  
  const html = `
  <div id="cookie-banner" class="cb-banner">
    <div class="cb-inner">
      <div class="cb-content">
        <div class="cb-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a10 10 0 1 0 10 10M12 2v4m0 0a6 6 0 0 0-6 6h4m2-2h4a2 2 0 0 0 2-2V6"/><circle cx="9" cy="12" r=".5" fill="currentColor"/><circle cx="15" cy="9" r=".5" fill="currentColor"/><circle cx="13" cy="14" r=".5" fill="currentColor"/></svg>
        </div>
        <div class="cb-text">           <div class="cb-title">Nous respectons votre vie privée</div>
          <p class="cb-desc">Nous utilisons des cookies pour améliorer votre expérience, analyser le trafic et personnaliser le contenu. Vous pouvez choisir les cookies que vous acceptez.</p>
        </div>
      </div>
      <div class="cb-actions">
        <button class="cb-btn cb-btn-outline" onclick="openCookieSettings()">Personnaliser</button>
        <button class="cb-btn cb-btn-secondary" onclick="setCookieConsent('necessary')">Refuser tout</button>
        <button class="cb-btn cb-btn-primary" onclick="setCookieConsent('all')">Accepter tout</button>
      </div>
      <button class="cb-close" onclick="setCookieConsent('necessary')" aria-label="Fermer">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="16" height="16"><path d="M6 18L18 6M6 6l12 12"/></svg>
      </button>
    </div>
  </div>
  `;
  document.body.insertAdjacentHTML('beforeend', html);
}

/**
 * Panneau de paramètres cookies (personnalisé)
 */
function openCookieSettings() {
  const existing = document.getElementById('cookie-settings');
  if (existing) existing.remove();
  
  const overlay = document.createElement('div');
  overlay.id = 'cookie-settings';
  overlay.className = 'cb-overlay';
  overlay.innerHTML = `
    <div class="cb-modal">
      <div class="cb-modal-header">         <div class="cb-modal-title">Paramètres des cookies</div>
        <button class="cb-modal-close" onclick="this.closest('.cb-overlay').remove()">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="18" height="18"><path d="M6 18L18 6M6 6l12 12"/></svg>
        </button>
      </div>
      <div class="cb-modal-body">
        <div class="cb-option cb-option-disabled">
          <div class="cb-option-info">             <div class="cb-option-title">Cookies nécessaires</div>
            <div class="cb-option-desc">Nécessaires au fonctionnement du site : session, panier, préférences de langue. Toujours actifs.</div>
          </div>
          <div class="cb-toggle cb-toggle-on"><span class="cb-toggle-knob"></span></div>
        </div>
        <div class="cb-option">
          <div class="cb-option-info">
            <div class="cb-option-title"><span class="material-icons" style="font-size:.9rem;vertical-align:-2px">bar_chart</span> Cookies analytics</div>
            <div class="cb-option-desc">Nous aident à comprendre comment vous utilisez le site pour l'améliorer (pages visitées, durée, etc.)</div>
          </div>
          <label class="cb-switch">
            <input type="checkbox" id="cb-analytics" checked>
            <span class="cb-slider"></span>
          </label>
        </div>
        <div class="cb-option">
          <div class="cb-option-info">
            <div class="cb-option-title"><span class="material-icons" style="font-size:.9rem;vertical-align:-2px">campaign</span> Cookies marketing</div>
            <div class="cb-option-desc">Utilisés pour les publicités personnalisées et les réseaux sociaux. (Non utilisés actuellement)</div>
          </div>
          <label class="cb-switch">
            <input type="checkbox" id="cb-marketing" checked>
            <span class="cb-slider"></span>
          </label>
        </div>
      </div>
      <div class="cb-modal-footer">
        <button class="cb-btn cb-btn-outline" onclick="document.getElementById('cookie-settings').remove();setCookieConsent('necessary')">Refuser tout</button>
        <button class="cb-btn cb-btn-primary" onclick="saveCookieSettings()">Enregistrer mes choix</button>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);
  // Animation d'entrée
  requestAnimationFrame(() => overlay.classList.add('cb-overlay-visible'));
}

function saveCookieSettings() {
  const analytics = document.getElementById('cb-analytics').checked;
  const marketing = document.getElementById('cb-marketing').checked;
  const value = (analytics || marketing) ? 'all' : 'necessary';
  setCookieConsent(value);
  document.getElementById('cookie-settings').remove();
}

// ─── STYLES COOKIE BANNER ───
(function injectCookieStyles() {
  if (document.getElementById('cb-styles')) return;
  const style = document.createElement('style');
  style.id = 'cb-styles';
  style.textContent = `
/* BANNIERE COOKIES */
.cb-banner{position:fixed;bottom:0;left:0;right:0;z-index:9999;background:rgba(26,10,13,.97);backdrop-filter:blur(24px);border-top:1px solid rgba(201,148,58,.15);padding:1.2rem 2rem;transform:translateY(0);transition:transform .5s cubic-bezier(.23,1,.32,1);box-shadow:0 -8px 40px rgba(0,0,0,.5)}
.cb-banner.cb-hidden{transform:translateY(120%)}
.cb-inner{max-width:1200px;margin:0 auto;display:flex;align-items:center;gap:2rem;flex-wrap:wrap}
.cb-content{display:flex;align-items:flex-start;gap:1rem;flex:1;min-width:280px}
.cb-icon{width:40px;height:40px;border-radius:12px;background:linear-gradient(135deg,rgba(201,148,58,.15),rgba(107,15,26,.2));border:1px solid rgba(201,148,58,.15);display:flex;align-items:center;justify-content:center;color:var(--or);flex-shrink:0}
.cb-icon svg{width:22px;height:22px}
.cb-title{font-family:'Cormorant Garamond',serif;font-size:1.15rem;font-weight:600;color:#fff;margin-bottom:.15rem}
.cb-desc{font-size:.78rem;color:rgba(255,255,255,.45);line-height:1.5;max-width:500px;margin:0}
.cb-actions{display:flex;gap:.5rem;flex-wrap:wrap;align-items:center}
.cb-btn{background:none;border:1px solid rgba(255,255,255,.12);color:rgba(255,255,255,.6);padding:.55rem 1.2rem;border-radius:8px;font-size:.72rem;font-weight:600;font-family:'Inter','Jost',sans-serif;cursor:pointer;transition:all .3s;white-space:nowrap}
.cb-btn:hover{color:#fff;border-color:rgba(255,255,255,.3)}
.cb-btn-primary{background:linear-gradient(135deg,var(--or),var(--orl));border-color:transparent;color:var(--nr);box-shadow:0 4px 16px rgba(201,148,58,.25)}
.cb-btn-primary:hover{transform:translateY(-2px);box-shadow:0 8px 24px rgba(201,148,58,.4);color:var(--nr)}
.cb-btn-secondary{background:rgba(255,255,255,.06);border-color:rgba(255,255,255,.1);color:rgba(255,255,255,.5)}
.cb-btn-secondary:hover{background:rgba(255,255,255,.1);color:#fff}
.cb-btn-outline{background:transparent;border-color:rgba(201,148,58,.25);color:var(--or)}
.cb-close{position:absolute;top:.8rem;right:1rem;background:none;border:none;color:rgba(255,255,255,.25);cursor:pointer;padding:.3rem;border-radius:6px;transition:all .3s;display:none}
.cb-close:hover{color:#fff;background:rgba(255,255,255,.06)}
@media(min-width:768px){.cb-close{display:block}}

/* MODAL PARAMÈTRES */
.cb-overlay{position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.6);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:1.5rem;opacity:0;transition:opacity .3s}
.cb-overlay-visible{opacity:1}
.cb-modal{background:rgba(26,10,13,.98);border:1px solid rgba(201,148,58,.15);border-radius:20px;max-width:480px;width:100%;max-height:90vh;overflow-y:auto;box-shadow:0 30px 80px rgba(0,0,0,.6);animation:scaleIn .35s cubic-bezier(.23,1,.32,1)}
.cb-modal-header{display:flex;align-items:center;justify-content:space-between;padding:1.5rem 1.8rem;border-bottom:1px solid rgba(255,255,255,.06)}
.cb-modal-title{font-family:'Cormorant Garamond',serif;font-size:1.3rem;font-weight:600;color:#fff}
.cb-modal-close{background:none;border:none;color:rgba(255,255,255,.3);cursor:pointer;padding:.3rem;border-radius:6px;transition:all .3s}
.cb-modal-close:hover{color:#fff;background:rgba(255,255,255,.06)}
.cb-modal-body{padding:1.5rem 1.8rem;display:flex;flex-direction:column;gap:.8rem}
.cb-option{display:flex;align-items:center;justify-content:space-between;gap:1rem;padding:.9rem 1rem;border-radius:12px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.04);transition:all .3s}
.cb-option:hover{border-color:rgba(255,255,255,.08)}
.cb-option-disabled{opacity:.5;background:rgba(255,255,255,.02)}
.cb-option-info{flex:1}
.cb-option-title{font-size:.82rem;font-weight:600;color:#fff;margin-bottom:.2rem}
.cb-option-desc{font-size:.7rem;color:rgba(255,255,255,.35);line-height:1.4}
.cb-switch{position:relative;display:inline-block;width:40px;height:22px;flex-shrink:0}
.cb-switch input{opacity:0;width:0;height:0}
.cb-slider{position:absolute;cursor:pointer;inset:0;background:rgba(255,255,255,.12);border-radius:22px;transition:all .3s}
.cb-slider::before{content:'';position:absolute;height:16px;width:16px;left:3px;bottom:3px;background:#fff;border-radius:50%;transition:all .3s}
.cb-switch input:checked + .cb-slider{background:linear-gradient(135deg,var(--or),var(--orl))}
.cb-switch input:checked + .cb-slider::before{transform:translateX(18px)}
.cb-modal-footer{display:flex;gap:.5rem;justify-content:flex-end;padding:1.2rem 1.8rem;border-top:1px solid rgba(255,255,255,.06)}
@media(max-width:500px){.cb-banner{padding:1rem 1.2rem}.cb-modal{margin:1rem}}
`;
  document.head.appendChild(style);
})();

// ─── VISITEUR & SESSION TRACKING ───

const VISITOR_ID = getVisitorId();
let SESSION_START = Date.now();
let SCROLL_DEPTH = 0;
let MAX_SCROLL = 0;

/**
 * Enregistre la profondeur de scroll maximum
 */
function trackScrollDepth() {
  const scrollTop = window.scrollY || window.pageYOffset;
  const docHeight = Math.max(
    document.documentElement.scrollHeight,
    document.body.scrollHeight,
    document.documentElement.clientHeight
  );
  const winHeight = window.innerHeight;
  const maxScroll = docHeight - winHeight;
  if (maxScroll > 0) {
    SCROLL_DEPTH = Math.round((scrollTop / maxScroll) * 100);
    if (SCROLL_DEPTH > MAX_SCROLL) MAX_SCROLL = SCROLL_DEPTH;
  }
}

/**
 * Envoie les données de session à Firestore (si consenti)
 */
async function trackSessionEnd() {
  if (!hasAnalyticsConsent()) return;
  const timeOnPage = Math.round((Date.now() - SESSION_START) / 1000);
  const pageName = location.pathname.split('/').pop().replace('.html','') || 'index';
  
  if (window.firebaseApp && window.firebaseApp.trackAction && timeOnPage > 3) {
    await window.firebaseApp.trackAction('session', {
      page: pageName,
      visitorId: VISITOR_ID,
      timeOnPage: timeOnPage,
      scrollDepth: MAX_SCROLL,
      referrer: document.referrer || '(direct)',
      screen: screen.width + 'x' + screen.height,
      language: navigator.language
    }).catch(()=>{});
  }
  
  // Sauvegarder localement pour le dashboard admin
  try {
    const sessions = JSON.parse(localStorage.getItem('nadia_sessions') || '[]');
    sessions.push({
      page: pageName,
      timeOnPage: timeOnPage,
      scrollDepth: MAX_SCROLL,
      referrer: document.referrer || '(direct)',
      date: new Date().toISOString()
    });
    // Garder seulement les 500 dernieres sessions
    if (sessions.length > 500) sessions.splice(0, sessions.length - 500);
    localStorage.setItem('nadia_sessions', JSON.stringify(sessions));
  } catch (e) {}
}

/**
 * Track page view avec consentement
 */
function trackPageViewIfConsented() {
  if (!hasAnalyticsConsent()) return;
  const pageName = location.pathname.split('/').pop().replace('.html','') || 'index';
  
  if (window.firebaseApp && window.firebaseApp.trackPageView) {
    window.firebaseApp.trackPageView(pageName).catch(()=>{});
  }
  
  // Track aussi via cookie pour analytics sans Firestore
  try {
    const pageViews = JSON.parse(localStorage.getItem('nadia_page_views') || '{}');
    const today = new Date().toISOString().split('T')[0];
    pageViews[today] = (pageViews[today] || 0) + 1;
    pageViews[pageName] = (pageViews[pageName] || 0) + 1;
    localStorage.setItem('nadia_page_views', JSON.stringify(pageViews));
  } catch (e) {}
}

/**
 * Track clics sur les liens et boutons
 */
function trackClicks(e) {
  if (!hasAnalyticsConsent()) return;
  const target = e.target.closest('a, button, [onclick]');
  if (!target) return;
  
  const label = target.getAttribute('data-i18n') || target.textContent?.trim().slice(0, 40) || target.id || 'unknown';
  
  // Debounce - ne pas tracker les clics répétés trop vite
  const now = Date.now();
  if (window.__lastClick && (now - window.__lastClick) < 300) return;
  window.__lastClick = now;
  
  if (window.firebaseApp && window.firebaseApp.trackAction) {
    window.firebaseApp.trackAction('click', {
      label: label,
      tag: target.tagName,
      href: target.href || '',
      page: location.pathname.split('/').pop() || 'index'
    }).catch(()=>{});
  }
}

/**
 * Initialise le tracking avancé
 */
function initAdvancedTracking() {
  if (window.__trackingInited) return;
  window.__trackingInited = true;
  
  // Scroll tracking
  window.addEventListener('scroll', trackScrollDepth, { passive: true });
  
  // Click tracking
  document.addEventListener('click', trackClicks);
  
  // Session end tracking (beforeunload + visibility change)
  window.addEventListener('beforeunload', () => trackSessionEnd());
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') trackSessionEnd();
  });
  
  // Envoyer la session au chargement initial
  setTimeout(trackPageViewIfConsented, 500);
}

// ─── INIT ───
document.addEventListener('DOMContentLoaded', () => {
  initLang();
  initCart();
  initAnimeAnimations();
  initFirebaseProducts();
  loadCartFromFirebase();
  
  // Cookie consent banner + tracking
  injectCookieBanner();
  
  // Tracking basique (toujours actif)
  const pageName = location.pathname.split('/').pop().replace('.html','') || 'index';
  
  if (hasAnalyticsConsent()) {
    // Consentement donné → tracking avancé (initAdvancedTracking appelle trackPageViewIfConsented via setTimeout)
    initAdvancedTracking();
  } else {
    // Pas de consentement analytics → tracking basique uniquement
    if (window.firebaseApp && window.firebaseApp.trackPageView) {
      window.firebaseApp.trackPageView(pageName).catch(()=>{});
    }
  }
});

// ─── SEARCH ───
(function initSearch() {
  var nav = document.querySelector('nav') || document.querySelector('.nl');
  if (!nav || document.getElementById('search-toggle')) return;
  var searchBtn = document.createElement('button');
  searchBtn.id = 'search-toggle';
  searchBtn.setAttribute('aria-label', 'Rechercher');
  searchBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="width:1em;height:1em;vertical-align:middle"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>';
  searchBtn.style.cssText = 'background:none;border:1px solid rgba(201,148,58,.3);color:rgba(255,255,255,.7);padding:.4rem .7rem;border-radius:8px;cursor:pointer;font-size:.85rem;transition:all .3s;margin-left:.5rem';
  var navR = nav.querySelector('.nav-r');
  if (navR) {
    navR.insertBefore(searchBtn, navR.firstChild);
  } else {
    var lastChild = nav.lastElementChild;
    nav.insertBefore(searchBtn, lastChild);
  }

  // Overlay
  var overlay = document.createElement('div');
  overlay.id = 'search-overlay';
  overlay.style.cssText = 'position:fixed;inset:0;background:rgba(10,5,8,.92);backdrop-filter:blur(20px);z-index:9500;display:flex;flex-direction:column;align-items:center;padding:6rem 2rem 3rem;opacity:0;pointer-events:none;transition:opacity .3s';
  var oc = 'rgba(201,148,58,.5)';
  var oc2 = 'rgba(201,148,58,.2)';
  overlay.innerHTML = '<div style="width:100%;max-width:640px">'
    + '<div style="position:relative;margin-bottom:2rem">'
    + '<svg viewBox="0 0 24 24" fill="none" stroke="' + oc + '" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="position:absolute;left:1rem;top:50%;transform:translateY(-50%);width:20px;height:20px"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>'
    + '<input id="search-input-global" type="text" placeholder="Rechercher produits, articles, pages..." style="width:100%;padding:1rem 3rem 1rem 3rem;background:rgba(255,255,255,.06);border:1px solid ' + oc2 + ';border-radius:14px;color:#fff;font-size:1rem;font-family:Jost,sans-serif;outline:none;transition:border-color .3s" />'
    + '<button id="search-close-btn" style="position:absolute;right:.8rem;top:50%;transform:translateY(-50%);background:none;border:none;color:rgba(255,255,255,.3);font-size:1.2rem;cursor:pointer;padding:.3rem">\u2715</button>'
    + '</div>'
    + '<div id="search-results" style="max-height:60vh;overflow-y:auto"></div>'
    + '</div>';
  document.body.appendChild(overlay);

  var si = document.getElementById('search-input-global');
  si.addEventListener('focus', function(){ si.style.borderColor = oc; });
  si.addEventListener('blur', function(){ si.style.borderColor = oc2; });
  document.getElementById('search-close-btn').addEventListener('click', function(){ overlay.style.opacity = '0'; overlay.style.pointerEvents = 'none'; });

  searchBtn.addEventListener('click', function(){
    overlay.style.opacity = '1';
    overlay.style.pointerEvents = 'all';
    setTimeout(function(){ si.focus(); }, 100);
  });
  document.addEventListener('keydown', function(e){
    if (e.key === 'Escape') { overlay.style.opacity = '0'; overlay.style.pointerEvents = 'none'; }
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') { e.preventDefault(); overlay.style.opacity = '1'; overlay.style.pointerEvents = 'all'; setTimeout(function(){ si.focus(); }, 100); }
  });

  var PAGES = [
    {title:'Accueil',url:'index.html',desc:"Page d'accueil Nadia & co",cat:'page'},
    {title:'Boutique',url:'nadia_co_boutique.html',desc:'Amuse-bouches, accessoires, tissus',cat:'page'},
    {title:'Traiteur',url:'nadia_co_traiteur.html',desc:'Service traiteur événementiel',cat:'page'},
    {title:'Mode',url:'nadia_co_mode.html',desc:'Chaussures, Bazin, foulards',cat:'page'},
    {title:'Blog',url:'nadia_co_blog.html',desc:'Inspirations et actualités',cat:'page'},
    {title:'À propos',url:'nadia_co_apropos.html',desc:'Notre histoire et nos valeurs',cat:'page'},
    {title:'Contact',url:'nadia_co_contact.html',desc:'Formulaire et coordonnées',cat:'page'},
  ];

  var allProducts = [];
  var allPosts = [];

  async function loadSearchData() {
    try { if (window.firebaseApp && window.firebaseApp.getProducts) allProducts = await window.firebaseApp.getProducts(); } catch(e) {}
    try { if (window.firebaseApp && window.firebaseApp.getBlogPosts) allPosts = await window.firebaseApp.getBlogPosts(); } catch(e) {}
  }

  function doSearch(q) {
    var res = document.getElementById('search-results');
    if (!q || q.length < 2) { res.innerHTML = '<div style="text-align:center;color:rgba(255,255,255,.25);padding:3rem;font-size:.85rem">Tapez au moins 2 caractères...</div>'; return; }
    var lower = q.toLowerCase();
    var results = [];
    PAGES.forEach(function(p){ if (p.title.toLowerCase().indexOf(lower) !== -1 || p.desc.toLowerCase().indexOf(lower) !== -1) results.push({title:p.title,url:p.url,desc:p.desc,icon:'language'}); });
    allProducts.forEach(function(p){ if ((p.name||'').toLowerCase().indexOf(lower) !== -1 || (p.description||'').toLowerCase().indexOf(lower) !== -1 || (p.category||'').toLowerCase().indexOf(lower) !== -1) results.push({title:p.name,url:'nadia_co_produit.html?id='+(p.id||''),desc:p.description||p.category||'',icon:'inventory_2',price:p.price ? p.price+' FCFA' : ''}); });
    allPosts.forEach(function(p){ if ((p.title||'').toLowerCase().indexOf(lower) !== -1 || (p.excerpt||'').toLowerCase().indexOf(lower) !== -1) results.push({title:p.title,url:'nadia_co_blog.html',desc:p.excerpt||'',icon:'article'}); });
    if (!results.length) {
      res.innerHTML = '<div style="text-align:center;padding:3rem"><div style="font-size:2rem;margin-bottom:.8rem">\uD83D\uDD0D</div><div style="color:rgba(255,255,255,.3);font-size:.85rem">Aucun résultat pour « ' + q + ' »</div></div>';
      return;
    }
    var html = '';
    results.slice(0, 10).forEach(function(r){
      html += '<a href="' + r.url + '" style="display:flex;align-items:center;gap:1rem;padding:1rem;border-radius:12px;text-decoration:none;transition:background .2s;border-bottom:1px solid rgba(255,255,255,.04)" onmouseenter="this.style.background=\'rgba(201,148,58,.08)\'" onmouseleave="this.style.background=\'transparent\'">'
        + '<div style="width:40px;height:40px;border-radius:10px;background:rgba(201,148,58,.1);display:flex;align-items:center;justify-content:center;flex-shrink:0"><span class="material-icons" style="font-size:1.1rem;color:var(--or)">' + (r.icon||'search') + '</span></div>'
        + '<div style="flex:1;min-width:0"><div style="font-weight:600;font-size:.88rem;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + r.title + '</div>'
        + '<div style="font-size:.72rem;color:rgba(255,255,255,.35);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + r.desc + '</div></div>'
        + (r.price ? '<div style="font-size:.78rem;color:var(--or);font-weight:600;flex-shrink:0">' + r.price + '</div>' : '')
        + '</a>';
    });
    res.innerHTML = html;
  }

  loadSearchData();
  si.addEventListener('input', function(e){ doSearch(e.target.value.trim()); });
})();

// ─── SCROLL TO TOP ───
(function initScrollToTop() {
  // Éviter le doublon
  if (document.getElementById('stt-btn')) return;
  
  const btn = document.createElement('button');
  btn.id = 'stt-btn';
  btn.setAttribute('aria-label', 'Revenir en haut de page');
  btn.title = 'Revenir en haut';
  btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:18px;height:18px"><path d="M18 15l-6-6-6 6"/></svg>';
  
  Object.assign(btn.style, {
    position: 'fixed',
    bottom: '2rem',
    right: '2rem',
    zIndex: '9999',
    width: '44px',
    height: '44px',
    borderRadius: '50%',
    border: '1px solid rgba(201,148,58,.3)',
    background: 'rgba(26,10,13,.85)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    color: '#C9943A',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    opacity: '0',
    visibility: 'hidden',
    transform: 'translateY(20px)',
    transition: 'all .35s cubic-bezier(.23,1,.32,1)',
    boxShadow: '0 4px 16px rgba(0,0,0,.3)'
  });
  
  // Hover effect
  btn.onmouseenter = () => {
    btn.style.background = 'rgba(201,148,58,.15)';
    btn.style.borderColor = 'rgba(201,148,58,.6)';
    btn.style.transform = 'translateY(-2px)';
    btn.style.boxShadow = '0 8px 24px rgba(201,148,58,.2)';
  };
  btn.onmouseleave = () => {
    btn.style.background = 'rgba(26,10,13,.85)';
    btn.style.borderColor = 'rgba(201,148,58,.3)';
    btn.style.transform = '';
    btn.style.boxShadow = '0 4px 16px rgba(0,0,0,.3)';
  };
  
  document.body.appendChild(btn);
  
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        const show = window.scrollY > 400;
        btn.style.opacity = show ? '1' : '0';
        btn.style.visibility = show ? 'visible' : 'hidden';
        btn.style.transform = show ? 'translateY(0)' : 'translateY(20px)';
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
  
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

/* ─── WHATSAPP FLOATING BUTTON ─── */
(function() {
  if (document.getElementById('nadia-wa-float')) return;
  const style = document.createElement('style');
  style.textContent = `
    #nadia-wa-float{position:fixed;bottom:1.8rem;left:1.8rem;z-index:9999;display:flex;flex-direction:column;align-items:center;gap:.4rem}
    #nadia-wa-float .wa-btn{width:60px;height:60px;border:none;background:transparent;padding:0;cursor:pointer;display:block;animation:waSpin 10s linear infinite;transform-style:preserve-3d;filter:drop-shadow(0 6px 20px rgba(37,211,102,.55));transition:filter .3s;position:relative}
    #nadia-wa-float .wa-btn:hover{filter:drop-shadow(0 8px 28px rgba(37,211,102,.8));animation-play-state:paused}
    #nadia-wa-float .wa-btn svg{width:100%;height:100%;display:block}
    #nadia-wa-float .wa-tip{background:rgba(37,211,102,.15);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border:1px solid rgba(37,211,102,.25);color:#25d366;padding:.35rem .8rem;border-radius:100px;font-size:.6rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;white-space:nowrap;opacity:0;transform:translateY(0);transition:all .35s cubic-bezier(.23,1,.32,1);pointer-events:none}
    #nadia-wa-float:hover .wa-tip{opacity:1;transform:translateY(-4px)}
    #nadia-wa-float .wa-pulse{position:absolute;inset:-4px;border-radius:50%;border:2px solid rgba(37,211,102,.3);animation:waPulse 2s ease-out infinite;pointer-events:none}
    @keyframes waSpin{0%{transform:rotateY(0deg)}100%{transform:rotateY(360deg)}}
    @keyframes waPulse{0%{transform:scale(1);opacity:1}100%{transform:scale(1.5);opacity:0}}
  `;
  document.head.appendChild(style);
  const div = document.createElement('div');
  div.id = 'nadia-wa-float';
  div.innerHTML = `
    <button class="wa-btn" onclick="window.open('https://wa.me/22893286083','_blank')" title="WhatsApp">
      <div class="wa-pulse"></div>
      <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg"><path d="M16 2C8.268 2 2 8.268 2 16c0 2.62.704 5.09 1.926 7.222L2 30l6.944-1.854A13.93 13.93 0 0016 30c7.732 0 14-6.268 14-14S23.732 2 16 2zm0 25.2c-2.42 0-4.68-.652-6.64-1.78l-.474-.282-4.12 1.086 1.096-4.014-.31-.494A11.14 11.14 0 014.8 16c0-6.176 5.024-11.2 11.2-11.2S27.2 9.824 27.2 16 22.176 27.2 16 27.2z" fill="#25D366"/><path d="M22.468 19.36c-.336-.168-1.986-.98-2.296-1.092-.31-.112-.536-.168-.76.168s-.874 1.092-1.07 1.316c-.196.224-.392.252-.728.084-.336-.168-1.418-.522-2.702-1.664-1-.888-1.676-1.986-1.872-2.322-.196-.336-.02-.518.146-.684.15-.15.336-.392.504-.588.168-.196.224-.336.336-.56.112-.224.056-.42-.028-.588-.084-.168-.76-1.836-1.04-2.512-.272-.656-.548-.566-.76-.576l-.65-.012c-.224 0-.588.084-.896.42-.31.336-1.176 1.148-1.176 2.798s1.204 3.236 1.372 3.46c.168.224 2.37 3.614 5.746 5.068.804.346 1.432.552 1.92.706.808.256 1.544.22 2.126.134.648-.096 1.986-.81 2.266-1.592.28-.78.28-1.448.196-1.592-.084-.14-.31-.224-.646-.392z" fill="#fff"/></svg>
    </button>
    <span class="wa-tip">WhatsApp</span>
  `;
  document.body.appendChild(div);
  const btn = div.querySelector('.wa-btn');
  const tip = div.querySelector('.wa-tip');
  if (btn && tip) {
    btn.addEventListener('mouseenter', () => { tip.style.opacity = '1'; tip.style.transform = 'translateY(-4px)'; });
    btn.addEventListener('mouseleave', () => { tip.style.opacity = '0'; tip.style.transform = 'translateY(0)'; });
  }
})();
