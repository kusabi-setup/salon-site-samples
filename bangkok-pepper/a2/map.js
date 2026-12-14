/* Bangkok Japanese Beauty 案A v2「雑誌」 — 地図まわり（Leaflet 1.9 ＋ OpenStreetMap 標準タイル。API キー不要）
 * 画面を移るときは BPMap.destroyAll() でインスタンスを破棄してから次の画面を描く。 */
(function () {
  "use strict";
  var live = [];

  /* 雰囲気ごとの色（ピンと凡例・バッジで共通） */
  var MOOD_COLOR = { 1: "#8a7a68", 2: "#44505e", 3: "#a8643f", 4: "#6c7f68", 5: "#6d6178", 6: "#b08a45", 7: "#5a7f8f", 8: "#1a1816" }; /* 案A の紙と墨に合う、彩度を落とした色 */

  function dist(a, b) { /* メートル（大円距離） */
    var R = 6371000, toR = Math.PI / 180;
    var dLat = (b.lat - a.lat) * toR, dLng = (b.lng - a.lng) * toR;
    var h = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(a.lat * toR) * Math.cos(b.lat * toR) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 2 * R * Math.asin(Math.sqrt(h));
  }
  function nearest(geo, stations) {
    var best = null;
    stations.forEach(function (s) { var d = dist(geo, s.geo); if (!best || d < best.d) best = { st: s, d: d }; });
    return best;
  }
  /* 直線距離 ×1.3 を道のりの目安、分速 80m で徒歩分 */
  function walk(m) { var r = m * 1.3; return { m: Math.round(r / 50) * 50, min: Math.max(1, Math.round(r / 80)) }; }

  function ok() { return typeof window.L !== "undefined"; }

  function base(el, opts) {
    var map = L.map(el, { zoomControl: !opts.mini, attributionControl: true, scrollWheelZoom: !opts.mini, tap: true });
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'
    }).addTo(map);
    live.push(map);
    return map;
  }
  function pinIcon(color, active) {
    /* 店のピンは角のある四角（店＝四角の規則）＋下に細い脚。選択中は大きく、墨の縁 */
    var s = active ? 30 : 22;
    return L.divIcon({
      className: "bp-pin" + (active ? " on" : ""),
      html: '<span style="--c:' + color + '"></span>',
      iconSize: [s, s + 8], iconAnchor: [s / 2, s + 8]
    });
  }
  function stationIcon(st, on) {
    return L.divIcon({ className: "bp-stn" + (on ? " on" : ""), html: "<i></i><b>" + st.ja + "</b>", iconSize: [12, 12], iconAnchor: [6, 6] });
  }

  window.BPMap = {
    MOOD_COLOR: MOOD_COLOR, dist: dist, nearest: nearest, walk: walk, ok: ok,
    destroyAll: function () { live.forEach(function (m) { try { m.remove(); } catch (e) { /* 既に破棄 */ } }); live = []; },

    /* 探す地図: stores を描き、ピンのタップで onPick(store) */
    explorer: function (el, stations, onPick, onStation) {
      if (!ok()) return null;
      var map = base(el, {});
      var storeLayer = L.layerGroup().addTo(map), stLayer = L.layerGroup().addTo(map), ring = null;
      var markers = {}, activeSlug = null, activeSt = null;
      function drawStations() {
        stLayer.clearLayers();
        stations.forEach(function (st) {
          var m = L.marker([st.geo.lat, st.geo.lng], { icon: stationIcon(st, activeSt === st.slug), keyboard: true, title: st.ja + "駅", zIndexOffset: -100 });
          m.on("click", function () { onStation && onStation(st.slug); });
          m.addTo(stLayer);
        });
      }
      drawStations();
      var api = {
        map: map,
        setStores: function (stores, fit) {
          storeLayer.clearLayers(); markers = {};
          stores.forEach(function (s) {
            var m = L.marker([s.geo.lat, s.geo.lng], { icon: pinIcon(MOOD_COLOR[s.type], s.slug === activeSlug), title: s.name, riseOnHover: true });
            m.on("click", function () { api.select(s.slug); onPick && onPick(s); });
            m.addTo(storeLayer); markers[s.slug] = { m: m, s: s };
          });
          if (fit === "home") { map.setView([13.7290, 100.5700], 14); }
          else if (fit && stores.length) {
            var b = L.latLngBounds(stores.map(function (s) { return [s.geo.lat, s.geo.lng]; }));
            map.fitBounds(b.pad(0.12), { maxZoom: 16 });
          }
        },
        select: function (slug) {
          if (activeSlug && markers[activeSlug]) markers[activeSlug].m.setIcon(pinIcon(MOOD_COLOR[markers[activeSlug].s.type], false)).setZIndexOffset(0);
          activeSlug = slug;
          if (slug && markers[slug]) {
            markers[slug].m.setIcon(pinIcon(MOOD_COLOR[markers[slug].s.type], true)).setZIndexOffset(1000);
          }
        },
        focus: function (slug) { if (markers[slug]) map.setView(markers[slug].m.getLatLng(), Math.max(map.getZoom(), 16)); },
        station: function (st) {
          activeSt = st ? st.slug : null; drawStations();
          if (ring) { map.removeLayer(ring); ring = null; }
          if (st) {
            ring = L.circle([st.geo.lat, st.geo.lng], { radius: 615, color: "#1a1816", weight: 1, dashArray: "3 5", fillColor: "#9a7432", fillOpacity: 0.07, interactive: false }).addTo(map);
            map.setView([st.geo.lat, st.geo.lng], 15);
          }
        },
        resize: function () { map.invalidateSize(); }
      };
      map.setView([13.7300, 100.5650], 13);
      return api;
    },

    /* 店舗ページの小さな地図（ピン 1 本） */
    mini: function (el, store) {
      if (!ok()) return null;
      var map = base(el, { mini: true });
      map.setView([store.geo.lat, store.geo.lng], 16);
      L.marker([store.geo.lat, store.geo.lng], { icon: pinIcon(MOOD_COLOR[store.type], true), title: store.name }).addTo(map);
      return map;
    },

    /* トップのプレビュー（タイル無しの線画。駅と店の位置関係だけ） */
    /* トップの地図カード: 操作しない小さな地図（タイルは薄く、店は点、主な駅は印） */
    home: function (el, stores, stations) {
      if (!ok()) return null;
      var map = L.map(el, { zoomControl: false, attributionControl: false, dragging: false, scrollWheelZoom: false, touchZoom: false, doubleClickZoom: false, boxZoom: false, keyboard: false, tap: false });
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, opacity: .45 }).addTo(map);
      live.push(map);
      var by = {}; stations.forEach(function (s) { by[s.slug] = s; });
      function line(slugs, color, dash) {
        var pts = slugs.filter(function (k) { return by[k]; }).map(function (k) { return [by[k].geo.lat, by[k].geo.lng]; });
        L.polyline(pts, { color: color, weight: 3, opacity: .75, dashArray: dash || null, interactive: false }).addTo(map);
      }
      line(["siam", "chidlom", "asoke", "phromphong", "thonglo", "ekkamai", "phra-khanong", "onnut"], "#7fa387");
      line(["siam", "silom"], "#7fa387");
      line(["silom", "lumpini", "asoke"], "#b9a48c", "6 5");
      stores.forEach(function (s) { L.circleMarker([s.geo.lat, s.geo.lng], { radius: 4.5, color: "#fff", weight: 1.5, fillColor: MOOD_COLOR[s.type], fillOpacity: .95, interactive: false }).addTo(map); });
      stations.forEach(function (st) { if (["siam", "asoke", "phromphong", "thonglo", "onnut", "silom"].indexOf(st.slug) >= 0) L.marker([st.geo.lat, st.geo.lng], { icon: stationIcon(st, false), interactive: false, keyboard: false }).addTo(map); });
      var b = L.latLngBounds(stores.map(function (s) { return [s.geo.lat, s.geo.lng]; }).concat(stations.map(function (s) { return [s.geo.lat, s.geo.lng]; })));
      map.fitBounds(b, { padding: [14, 14] });
      return map;
    },
    previewSvg: function (stores, stations) {
      var W = 340, H = 150, pad = 14;
      var lats = stores.map(function (s) { return s.geo.lat; }).concat(stations.map(function (s) { return s.geo.lat; }));
      var lngs = stores.map(function (s) { return s.geo.lng; }).concat(stations.map(function (s) { return s.geo.lng; }));
      var la0 = Math.min.apply(null, lats), la1 = Math.max.apply(null, lats), ln0 = Math.min.apply(null, lngs), ln1 = Math.max.apply(null, lngs);
      function x(lng) { return pad + (lng - ln0) / (ln1 - ln0) * (W - pad * 2); }
      function y(lat) { return pad + (la1 - lat) / (la1 - la0) * (H - pad * 2); }
      var by = {}; stations.forEach(function (s) { by[s.slug] = s; });
      function line(slugs, cls) {
        return '<polyline class="' + cls + '" points="' + slugs.filter(function (k) { return by[k]; }).map(function (k) { return x(by[k].geo.lng).toFixed(1) + "," + y(by[k].geo.lat).toFixed(1); }).join(" ") + '"/>';
      }
      var out = '<svg class="mapprev" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="駅と店の位置のプレビュー">';
      out += line(["siam", "chidlom", "asoke", "phromphong", "thonglo", "ekkamai", "phra-khanong", "onnut"], "ln bts");
      out += line(["siam", "silom"], "ln bts");
      out += line(["silom", "lumpini", "asoke"], "ln mrt");
      stores.forEach(function (s) { out += '<circle class="sp" cx="' + x(s.geo.lng).toFixed(1) + '" cy="' + y(s.geo.lat).toFixed(1) + '" r="3.6" fill="' + MOOD_COLOR[s.type] + '"/>'; });
      stations.forEach(function (s) {
        var cx = x(s.geo.lng), cy = y(s.geo.lat);
        out += '<circle class="stp" cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="3"/>';
        if (["siam", "asoke", "phromphong", "thonglo", "onnut", "silom"].indexOf(s.slug) >= 0) out += '<text x="' + cx.toFixed(1) + '" y="' + (cy - 7).toFixed(1) + '" text-anchor="middle">' + s.ja + "</text>";
      });
      return out + "</svg>";
    }
  };
})();
