(function () {
  // Original line art. Only this fixed palette of markup is inserted as SVG.
  const art = {
    rings: `<g class="ring-first"><circle cx="33" cy="53" r="22"/><path class="icon-accent" d="M17 52a16 16 0 0 1 11-15"/></g>
      <g class="ring-second"><circle cx="67" cy="53" r="22"/><path d="m57 31 5-9h10l5 9-10 7zM62 22l5 16 5-16"/></g>
      <path class="icon-glint" d="M48 12v12m-6-6h12M85 19v8m-4-4h8"/>`,
    church: `<path class="icon-line" d="M9 86h82M16 86V58l15-10m38 0 15 10v28M31 86V35l19-17 19 17v51M43 86V75a7 7 0 0 1 14 0v11"/>
      <path d="M50 18V6m-6 6h12M23 71v6m54-6v6"/>
      <g class="church-bell"><path d="M50 36v5m-12 17c3-2 4-5 4-9a8 8 0 0 1 16 0c0 4 1 7 4 9z"/><path d="M47 61a3 3 0 0 0 6 0"/></g>
      <path class="church-chime" d="M25 36q-4 5-3 10m53-10q4 5 3 10M19 33q-5 5-5 12m67-12q5 5 5 12"/>`,
    glasses: `<g class="glass-left"><path class="icon-line" d="M14 24h24l-2 20a10 10 0 0 1-20 0zM26 54v21m-9 0h18"/>
      <path class="icon-accent" d="M16 39c6-4 14 4 20 0m-14-6h.1"/></g>
      <g class="glass-right"><path class="icon-line" d="M62 24h24l-2 20a10 10 0 0 1-20 0zM74 54v21m-9 0h18"/>
      <path class="icon-accent" d="M64 39c6-4 14 4 20 0m-12-6h.1"/></g>
      <path class="icon-accent icon-glint" d="M50 11v8m-4-4h8M43 23l-4-3m18 3 4-3"/>`,
    dress: `<path class="icon-line" d="M39 19c0-9 5-13 11-13s11 4 11 13c0 7-5 12-11 12s-11-5-11-12z"/>
      <g class="dress-skirt"><path d="M50 53c-7 11-14 24-26 35 10 5 18 7 26 7s16-2 26-7C64 77 57 64 50 53z"/>
      <path class="icon-accent" d="M50 57c-2 13-7 24-12 34m12-33c2 13 7 23 12 33M30 87c13-3 27-3 40 0"/></g>
      <path d="M41 34l-9 4-9 9m36-13 9 4 9 9M41 34l9 7 9-7 4 13-13 8-13-8z"/>
      <path class="icon-accent" d="m37 47 13 3 13-3"/>`,
    suit: `<path class="icon-line" d="M39 19c0-9 5-13 11-13s11 4 11 13c0 7-5 12-11 12s-11-5-11-12zM39 34l-14 8-9 23 10 4 7-15v28h34V54l7 15 10-4-9-23-14-8M36 82l-4 12h15l3-12 3 12h15l-4-12"/>
      <path d="m39 34 11 12 11-12 4 12-15 19-15-19zM50 65v16m7-24h6"/>
      <g class="suit-tie icon-accent"><path d="m47 44 3 2 3-2-1 5 3 9-5 5-5-5 3-9z"/></g>`,
    gift: `<path class="icon-line" d="M19 45v37h62V45M44 45v37m12-37v37M25 76h11m28 0h11"/>
      <g class="gift-lid"><path d="M14 34h72v12H14zM44 34v12m12-12v12"/>
      <path class="icon-accent" d="M50 34c-14 0-28-3-28-11 0-9 15-7 28 11zm0 0c14 0 28-3 28-11 0-9-15-7-28 11zM50 31c1-10 6-15 11-19m-3 11 9-4M46 29l-7-12"/></g>`,
    location: `<ellipse class="pin-shadow icon-accent" cx="50" cy="84" rx="16" ry="4"/>
      <g class="location-pin"><path class="icon-line" d="M72 41c0 17-22 39-22 39S28 58 28 41a22 22 0 0 1 44 0z"/><circle cx="50" cy="41" r="8"/></g>`,
    calendar: `<rect class="icon-line" x="12" y="22" width="76" height="62" rx="6"/>
      <path class="icon-accent" d="M24 47h9m13 0h9m13 0h8M24 59h9m13 0h9m13 0h8M24 71h9m13 0h9"/>
      <g class="calendar-page"><path d="M12 36h76v30L74 80H18a6 6 0 0 1-6-6z"/>
      <path d="M25 49h9m12 0h9m12 0h8M25 62h9m12 0h9m13 4h20M68 66v14"/></g>
      <path d="M12 36h76M31 15v14m38-14v14"/>`,
    clock: `<circle class="icon-line" cx="50" cy="50" r="34"/><circle class="icon-accent" cx="50" cy="50" r="28"/>
      <path d="M50 24v5m0 42v5M24 50h5m42 0h5M50 50l-11 8"/>
      <path class="clock-hand icon-accent" d="M50 50V34"/><circle cx="50" cy="50" r="2"/>`,
    camera: `<path class="icon-line" d="M14 37h18l6-10h24l6 10h18v39H14zM21 37v-5h9m44 14h6"/>
      <circle cx="50" cy="56" r="15"/><g class="camera-lens icon-accent"><circle cx="50" cy="56" r="10"/><path d="m42 52 10 1 2 11m-8 0 3-10 8-4"/></g>
      <path class="icon-accent icon-glint" d="M76 13v12m-6-6h12"/>`,
    dinner: `<circle class="icon-line" cx="50" cy="50" r="22"/><circle class="icon-accent" cx="50" cy="50" r="16"/>
      <g class="dinner-fork"><path d="M15 29v15a7 7 0 0 0 14 0V29m-7 0v41"/></g>
      <g class="dinner-knife"><path d="M81 71V29c-6 3-9 9-9 18v7h9"/></g>`,
    music: `<path class="icon-line" d="M41 69V32l31-7v36m-31 8c0 5-5 9-11 9s-11-3-11-7 5-8 11-8c6-1 11 1 11 6zm31-8c0 5-5 9-11 9s-11-3-11-7 5-8 11-8c6-1 11 1 11 6zM41 42l31-7"/>
      <g class="music-note icon-accent"><path d="M24 49V21l9 3m-9 25c0 3-3 5-7 5s-6-2-6-4 3-5 7-5 6 1 6 4z"/></g>
      <g class="music-note icon-accent"><path d="M85 45V16l7 4m-7 25c0 3-3 5-7 5s-6-2-6-4 3-5 7-5 6 1 6 4z"/></g>`,
    rsvp: `<path class="icon-line" d="M15 40h70v40H15zM15 80l22-20m48 20L63 60"/>
      <g class="rsvp-insert"><path d="M33 40V22h34v18"/><path class="rsvp-check icon-accent" d="m42 31 6 6 11-11"/></g>
      <path class="rsvp-flap" d="M15 40 50 64l35-24"/>`,
    cake: `<path class="icon-line" d="M20 80h60M25 80V57h50v23M33 57V39h34v18M25 66c9 8 17-4 25 0s17 8 25 0M33 46c7 6 12-3 17 0s11 6 17 0M42 39v-9m16 9v-9"/>
      <g class="cake-flame icon-accent"><path d="M42 26c-7-3-3-7 0-11 3 4 7 8 0 11z"/></g>
      <g class="cake-flame icon-accent"><path d="M58 26c-7-3-3-7 0-11 3 4 7 8 0 11z"/></g>`,
    bank: `<path class="icon-line" d="M12 38 50 17l38 21zM18 79h64M13 85h74M23 43h10v30H23zm22 0h10v30H45zm22 0h10v30H67z"/><circle class="icon-accent" cx="50" cy="29" r="4"/>`,
    party: `<path class="icon-line" d="m39 40-21 42 45-19zM33 52l14 18m-20-7 8 12"/>
      <g class="party-confetti icon-accent"><path d="M61 40q13-12 12-26M71 53q7-7 17-6M50 32l1-9m32 10 4-7"/><path d="m84 59 5 4m-31-44-4-4m18 50 4 3"/></g>`
  };

  document.querySelectorAll('[data-icon]').forEach((host, index) => {
    const icon = host.dataset.icon;
    if (!Object.prototype.hasOwnProperty.call(art, icon)) return;
    const viewBox = icon === 'rings' ? '0 9 100 72' : '0 0 100 100';
    host.innerHTML = `<svg class="wedding-icon" viewBox="${viewBox}" aria-hidden="true" focusable="false">${art[icon]}</svg>`;
    host.style.setProperty('--loop-offset', `${1.15 + (index % 7) * 0.31}s`);
    host.querySelectorAll('.icon-line').forEach((path) => path.setAttribute('pathLength', '1'));
    host.querySelectorAll('[class]:not(.wedding-icon):not(.icon-line)').forEach((part) => {
      if ([...part.classList].some((name) => name !== 'icon-accent')) part.setAttribute('data-part', '');
    });
    if (icon !== 'bank') host.setAttribute('data-loop', 'icon');
  });
})();
