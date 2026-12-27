/* インライン SVG のピクト（絵文字は使わない） */
(function () {
  var P = 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"';
  var I = {
    drop: '<path d="M12 3.5s-6 6.6-6 10.8a6 6 0 0012 0C18 10.1 12 3.5 12 3.5z" ' + P + '/><path d="M9.2 14.8a3 3 0 002.6 2.6" ' + P + '/>',
    lip: '<path d="M3.5 12c2.5-3.6 5-4.6 6.5-3.6.8.5 1.3.5 2 .5s1.2 0 2-.5c1.5-1 4 0 6.5 3.6-2.6 3.4-5.4 5-8.5 5S6.1 15.4 3.5 12z" ' + P + '/><path d="M3.5 12h17" ' + P + '/>',
    comb: '<rect x="3.5" y="6.5" width="17" height="4" rx="1.5" ' + P + '/><path d="M6 10.5v7M9 10.5v7M12 10.5v7M15 10.5v7M18 10.5v7" ' + P + '/>',
    box: '<path d="M4 7.8L12 4l8 3.8v8.4L12 20l-8-3.8z" ' + P + '/><path d="M4 7.8l8 3.8 8-3.8M12 11.6V20" ' + P + '/>',
    nail: '<path d="M8 21v-9.5a4 4 0 018 0V21" ' + P + '/><path d="M9.8 11.6a2.2 2.2 0 014.4 0v1.9a2.2 2.2 0 01-4.4 0z" ' + P + '/>',
    lash: '<path d="M3.5 13c2.5-3.3 5.4-5 8.5-5s6 1.7 8.5 5" ' + P + '/><path d="M6 10.6L4.5 8M9 9L8.3 6.2M12 8.4V5.5M15 9l.7-2.8M18 10.6L19.5 8" ' + P + '/><circle cx="12" cy="14" r="2.3" ' + P + '/>',
    dryer: '<circle cx="9" cy="9.5" r="5.5" ' + P + '/><circle cx="9" cy="9.5" r="2" ' + P + '/><path d="M14.5 9.5h6M9 15v5.5h3.5" ' + P + '/>',
    ribbon: '<path d="M12 12L5 7.5v9zM12 12l7-4.5v9z" ' + P + '/><circle cx="12" cy="12" r="1.8" ' + P + '/>',
    bag: '<path d="M5.5 8.5h13l-1 11h-11z" ' + P + '/><path d="M9 10V7a3 3 0 016 0v3" ' + P + '/>',
    ig: '<rect x="4" y="4" width="16" height="16" rx="5" ' + P + '/><circle cx="12" cy="12" r="3.6" ' + P + '/><circle cx="16.8" cy="7.2" r="1" fill="currentColor"/>',
    chat: '<path d="M4 6.5A2.5 2.5 0 016.5 4h11A2.5 2.5 0 0120 6.5v7a2.5 2.5 0 01-2.5 2.5H11l-4.5 4v-4A2.5 2.5 0 014 13.5z" ' + P + '/><path d="M8.5 10h7" ' + P + '/>',
    back: '<path d="M15 5l-7 7 7 7" ' + P + ' stroke-width="2"/>',
    arrow: '<path d="M9 5l7 7-7 7" ' + P + ' stroke-width="2"/>',
    home: '<path d="M4 11l8-6.5 8 6.5M6.5 9.5V19h11V9.5" ' + P + '/>',
    grid: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.5" ' + P + '/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" ' + P + '/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" ' + P + '/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" ' + P + '/>',
    map: '<path d="M3.5 6.5l5-2 7 2.5 5-2v13l-5 2-7-2.5-5 2z" ' + P + '/><path d="M8.5 4.5v13M15.5 7v13" ' + P + '/>',
    sparkle: '<path d="M12 3.5l1.8 5.2 5.2 1.8-5.2 1.8L12 17.5l-1.8-5.2L5 10.5l5.2-1.8z" ' + P + '/>',
    web: '<rect x="3.5" y="4.5" width="17" height="15" rx="3" ' + P + '/><path d="M3.5 9h17M7 13h6M7 16h9" ' + P + '/>',
    pin: '<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0113 0c0 4.8-6.5 11-6.5 11z" ' + P + '/><circle cx="12" cy="10" r="2.3" ' + P + '/>',
    play: '<circle cx="12" cy="12" r="8.5" ' + P + '/><path d="M10.2 8.8l5 3.2-5 3.2z" fill="currentColor" stroke="none"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5" ' + P + ' stroke-width="2.4"/>',
    lang: '<circle cx="12" cy="12" r="8.5" ' + P + '/><path d="M3.5 12h17M12 3.5c2.5 2.6 3.5 5.4 3.5 8.5s-1 5.9-3.5 8.5c-2.5-2.6-3.5-5.4-3.5-8.5s1-5.9 3.5-8.5z" ' + P + '/>',
    shelf: '<rect x="4" y="3.5" width="16" height="17" rx="1.5" ' + P + '/><path d="M4 9.5h16M4 15h16" ' + P + '/>',
    store: '<path d="M5 9l1.5-4.5h11L19 9M5 9v10.5h14V9M5 9h14M10 19.5v-5h4v5" ' + P + '/>',
    x: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11" ' + P + ' stroke-width="2"/>',
    user: '<circle cx="12" cy="8" r="3.6" ' + P + '/><path d="M5 20c.8-3.8 3.6-5.8 7-5.8s6.2 2 7 5.8" ' + P + '/>',
    list: '<path d="M8.5 7h11M8.5 12h11M8.5 17h11" ' + P + '/><circle cx="4.8" cy="7" r=".9" fill="currentColor"/><circle cx="4.8" cy="12" r=".9" fill="currentColor"/><circle cx="4.8" cy="17" r=".9" fill="currentColor"/>',
    clock: '<circle cx="12" cy="12" r="8.5" ' + P + '/><path d="M12 7.5V12l3 2" ' + P + '/>'
  };
  var s = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>';
  Object.keys(I).forEach(function (k) { s += '<symbol id="i-' + k + '" viewBox="0 0 24 24">' + I[k] + "</symbol>"; });
  document.body.insertAdjacentHTML("afterbegin", s + "</defs></svg>");
})();
