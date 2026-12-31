(() => {
  const D = window.DAY9_DATA;
  const state = {
    tab: new URLSearchParams(window.location.search).get('tab') === 't8' ? 't8' : 't7',
    t7Brand: 'all',
    t8Brand: 'all',
    baMode: 'slider',
    baSelectedId: 'vh_b1',
    lightboxMode: 'board',
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function esc(str) {
    return String(str ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;');
  }

  function showToast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => t.classList.remove('show'), 2200);
  }

  async function copyText(text, label) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`Đã sao chép ${label}`);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      showToast(`Đã sao chép ${label}`);
    }
  }

  function fmtUSD(n) {
    return '$' + Math.round(n).toLocaleString('vi-VN');
  }

  let ambientSlot = 'a';
  let currentAmbientUrl = '';
  function setAmbientBackdrop(imgUrl) {
    if (!imgUrl || imgUrl === currentAmbientUrl) return;
    currentAmbientUrl = imgUrl;
    const layerA = $('#ambient-img-a');
    const layerB = $('#ambient-img-b');
    const heroBg = $('#hero-backdrop');
    if (layerA && layerB) {
      const next = ambientSlot === 'a' ? layerB : layerA;
      const prev = ambientSlot === 'a' ? layerA : layerB;
      next.style.backgroundImage = `url("${imgUrl}")`;
      next.classList.add('active');
      prev.classList.remove('active');
      ambientSlot = ambientSlot === 'a' ? 'b' : 'a';
    }
    if (heroBg) {
      heroBg.style.backgroundImage = `url("${imgUrl}")`;
    }
  }

  const T7_CONTEXT_BG = {
    vinfast: 'assets/bg/bg_t7_vinfast.jpg',
    vgreen: 'assets/bg/bg_t7_vgreen.jpg',
    fpt: 'assets/bg/bg_t7_fpt.jpg',
  };

  function syncAmbientForState() {
    if (state.tab === 't7') {
      const key = state.t7Brand === 'all' ? 'vinfast' : state.t7Brand;
      setAmbientBackdrop(T7_CONTEXT_BG[key] || T7_CONTEXT_BG.vinfast);
    } else {
      const sel = D.t8.briefs.find((b) => b.id === state.baSelectedId && b.output) || D.t8.briefs.find((b) => b.output);
      if (sel && sel.output) setAmbientBackdrop(sel.output.staged);
    }
  }

  function shortRoomCode(id) {
    return id.replace('_b', '').toUpperCase();
  }

  function openLightbox(id, mode) {
    const item = D.t8.briefs.find((b) => b.id === id && b.output);
    if (!item) return;
    state.baSelectedId = id;
    state.lightboxMode = mode === 'clean' ? 'clean' : 'board';
    const src = state.lightboxMode === 'clean' ? item.output.clean : item.output.board;
    const modeLabel = state.lightboxMode === 'clean' ? 'Ảnh sạch gửi khách' : 'Bảng so sánh Trước / Sau';
    $('#lightbox-img').src = src;
    $('#lightbox-img').alt = item.brand_industry;
    $('#lightbox-caption').textContent = `${shortRoomCode(item.id)} · ${item.brand_industry} — ${modeLabel} (${item.output.credits} cr)`;
    $('#lightbox').hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    $('#lightbox').hidden = true;
    $('#lightbox-img').src = '';
    document.body.style.overflow = '';
  }

  function stepLightbox(delta) {
    const list = D.t8.briefs.filter((b) => b.output);
    if (!list.length) return;
    const idx = Math.max(0, list.findIndex((b) => b.id === state.baSelectedId));
    const next = list[(idx + delta + list.length) % list.length];
    openLightbox(next.id, state.lightboxMode);
    renderT8();
    syncAmbientForState();
  }

  function formatT7Brief(b) {
    return [
      `Logo: ${b.logo}`,
      `Tên thương hiệu & ngành hàng: ${b.brand_industry}`,
      `Tiêu đề chính: ${b.headline}`,
      `3–5 con số chính:\n${b.metrics}`,
      `Màu thương hiệu: ${b.colors || '(để trống — tự rút từ logo)'}`,
      `Nguồn dữ liệu: ${b.source}`,
    ].join('\n\n');
  }

  function formatT8Brief(b) {
    return [
      `Ảnh phòng trống: ${b.room_image}`,
      `Logo: ${b.logo}`,
      `Tên thương hiệu & dự án: ${b.brand_industry}`,
      `Công năng & phong cách bày trí: ${b.staging_style}`,
      `Chi tiết kết cấu cần giữ nguyên: ${b.structure_lock}`,
      `Màu nhấn & ghi chú nhỏ: ${b.brand_color_note}`,
    ].join('\n\n');
  }

  function renderGlobalStats() {
    const t7Done = D.t7.briefs.filter((b) => b.output).length;
    const t8Done = D.t8.briefs.filter((b) => b.output).length;
    const totalDone = t7Done + t8Done;
    const totalAll = D.t7.briefs.length + D.t8.briefs.length;

    $('#global-status-text').textContent = `${totalDone}/${totalAll} lượt đã chạy thật`;
    $('#hero-stats').innerHTML = `
      <div class="stat-card">
        <div class="stat-label">Lượt đã chạy &amp; kiểm định</div>
        <div class="stat-value">${totalDone}/${totalAll}</div>
        <div class="stat-note">#7: ${t7Done}/9 · #8: ${t8Done}/9 (không giả lập)</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Chi phí thật mỗi lượt</div>
        <div class="stat-value">${D.t7.sampleCredits} / ${D.t8.sampleCredits}</div>
        <div class="stat-note">credit · #7 clip 10,5s / #8 bộ 2 ảnh</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Ngành thử nghiệm</div>
        <div class="stat-value">6 brand</div>
        <div class="stat-note">Xe điện · Trạm sạc · CNTT · BĐS · TTTM · Resort</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Ngưỡng giá trị đề bài</div>
        <div class="stat-value">≥ $1.000</div>
        <div class="stat-note">mỗi năm / thương hiệu (có bảng tính)</div>
      </div>
    `;
  }

  function renderPipeline(containerId, steps, cls) {
    $(containerId).innerHTML = steps.map((s) => `
      <article class="pipe-step ${cls}">
        <span class="pipe-index">${esc(s.id)}</span>
        <span class="pipe-type">${esc(s.type)}</span>
        <h3 class="pipe-title">${esc(s.title)}</h3>
        <p class="pipe-desc">${esc(s.desc)}</p>
      </article>
    `).join('');
  }

  function renderT7() {
    renderPipeline('#t7-pipeline', D.t7.steps, 'accent-t7');

    const totalT7Done = D.t7.briefs.filter((x) => x.output).length;
    const allBtn = `
      <button class="brand-pill ${state.t7Brand === 'all' ? 'active' : ''}" type="button" data-t7-brand="all">
        <span>Tất cả 3 ngành</span>
        <span class="count-tag">${totalT7Done}/${D.t7.briefs.length}</span>
      </button>
    `;
    $('#t7-brands').innerHTML = allBtn + D.t7.brands.map((br) => {
      const list = D.t7.briefs.filter((x) => x.brand_key === br.key);
      const done = list.filter((x) => x.output).length;
      const active = state.t7Brand === br.key ? 'active' : '';
      return `
        <button class="brand-pill ${active}" type="button" data-t7-brand="${br.key}">
          <img src="assets/logos/${br.logo}" alt="${esc(br.name)}" />
          <span>${esc(br.name)}</span>
          <span class="count-tag">${done}/${list.length}</span>
        </button>
      `;
    }).join('');

    $$('[data-t7-brand]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.t7Brand = btn.dataset.t7Brand;
        renderT7();
        syncAmbientForState();
      });
    });

    const items = state.t7Brand === 'all'
      ? D.t7.briefs
      : D.t7.briefs.filter((x) => x.brand_key === state.t7Brand);

    const brandIndexCounter = {};
    $('#t7-cards').innerHTML = items.map((b) => {
      brandIndexCounter[b.brand_key] = (brandIndexCounter[b.brand_key] || 0) + 1;
      const idx = brandIndexCounter[b.brand_key];
      const brandObj = D.t7.brands.find((x) => x.key === b.brand_key);
      const rows = b.metrics.split('\n').map((line) => line.split('|').map((s) => s.trim()));
      const colors = b.colors ? b.colors.split(',').map((s) => s.trim()) : [];
      const isAutoColor = !b.colors;
      const barStyle = colors.length >= 2
        ? `background: linear-gradient(90deg, ${colors[0]}, ${colors[1]});`
        : 'background: linear-gradient(90deg, #0f172a, #475569);';

      const mediaBlock = b.output
        ? `
          <div class="media-916">
            <video controls playsinline preload="metadata" poster="${esc(b.output.poster)}">
              <source src="${esc(b.output.video)}" type="video/mp4" />
            </video>
          </div>
        `
        : `
          <div class="metric-preview">
            <div class="metric-accent-bar" style="${barStyle}"></div>
            <div class="metric-headline">${esc(b.headline)}</div>
            ${rows.map(([val, lbl, note]) => `
              <div class="metric-row">
                <div class="metric-val" style="color:${colors[0] || '#0f172a'}">${esc(val)}</div>
                <div class="metric-txt">
                  <strong>${esc(lbl)}</strong>
                  <span>${esc(note)}</span>
                </div>
              </div>
            `).join('')}
            <div class="metric-meta">
              <span>${rows.length} chỉ số · 10,5 giây</span>
              ${colors.length
                ? `<span class="hex-dots">${colors.map((c) => `<span class="hex-dot" style="background:${esc(c)}" title="${esc(c)}"></span>`).join('')}${esc(colors[0])}</span>`
                : '<span>Tự rút màu từ logo</span>'}
            </div>
          </div>
        `;

      const specs = (b.output
        ? b.output.specs.map((sp) => `<span class="spec-chip">${esc(sp)}</span>`).join('')
        : `<span class="spec-chip">${rows.length} chỉ số</span>`)
        + (isAutoColor ? '<span class="spec-chip auto-chip">✦ Tự rút màu logo</span>' : '');

      const rawBrief = formatT7Brief(b);
      return `
        <article class="brief-card ${b.output ? 'done' : ''}">
          <div class="card-head">
            <div class="card-brand">
              <img src="assets/logos/${brandObj.logo}" alt="${esc(brandObj.name)}" />
              <span>Brief ${idx}</span>
            </div>
            <div class="badge-stack">
              ${isAutoColor ? '<span class="badge badge-auto">✦ Tự rút màu</span>' : ''}
              <span class="badge ${b.output ? 'badge-done' : 'badge-wait'}">
                ${b.output ? '✓ Đã chạy thật' : 'Chờ chạy Dream'}
              </span>
            </div>
          </div>
          ${mediaBlock}
          <div class="card-body">
            <h3 class="card-title">${esc(b.headline)}</h3>
            <div class="spec-row">${specs}</div>
            <p class="card-note">${esc(b.output ? b.output.review : b.source)}</p>
            <details class="brief-drawer">
              <summary>Xem brief gốc đầy đủ ▾</summary>
              <pre>${esc(rawBrief)}</pre>
            </details>
            <div class="card-actions">
              <button class="btn btn-ghost btn-sm" type="button" data-copy-t7="${b.id}">Sao chép brief</button>
              <a class="btn btn-ghost btn-sm" href="assets/logos/${brandObj.logo}" download>Tải logo PNG</a>
            </div>
          </div>
        </article>
      `;
    }).join('');

    const t7Videos = $$('#panel-t7 video');
    t7Videos.forEach((vid) => {
      vid.addEventListener('play', () => {
        t7Videos.forEach((other) => {
          if (other !== vid && !other.paused) other.pause();
        });
      });
    });

    $$('[data-copy-t7]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const b = D.t7.briefs.find((x) => x.id === btn.dataset.copyT7);
        copyText(formatT7Brief(b), `brief ${b.id.toUpperCase()}`);
      });
    });

    renderRoi('#t7-roi', {
      id: 't7',
      unitLabel: 'clip số liệu',
      defaultCount: 4,
      minCount: 1,
      maxCount: 20,
      defaultPrice: 120,
      minPrice: 40,
      maxPrice: 300,
      creditPerUnit: D.t7.sampleCredits,
      notes: D.t7.roiNotes,
    });
  }

  function renderT8() {
    renderPipeline('#t8-pipeline', D.t8.steps, 'accent-t8');

    const featured = D.t8.briefs.find((b) => b.id === state.baSelectedId && b.output) || D.t8.briefs.find((b) => b.output);
    if (featured) {
      state.baSelectedId = featured.id;
      const o = featured.output;
      const bObj = D.t8.brands.find((x) => x.key === featured.brand_key) || D.t8.brands[0];
      const runCredits = o.credits || D.t8.sampleCredits;
      let stageHtml = '';
      if (state.baMode === 'slider') {
        stageHtml = `
          <div class="ba-slider" id="ba-slider">
            <img src="${esc(o.staged)}" alt="Ảnh sau bày nội thất ảo" />
            <div class="ba-before-wrap" id="ba-before-wrap">
              <img src="assets/rooms/${esc(featured.room_image)}" alt="Ảnh hiện trạng phòng trống" />
            </div>
            <div class="ba-handle" id="ba-handle"><div class="ba-knob">↔</div></div>
            <span class="ba-tag ba-tag-before">TRƯỚC · ẢNH GỐC</span>
            <span class="ba-tag ba-tag-after">SAU · BÀY ẢO AI</span>
            <input class="ba-range" id="ba-range" type="range" min="0" max="100" value="50" aria-label="Kéo để so sánh trước và sau" />
          </div>
        `;
      } else if (state.baMode === 'board') {
        stageHtml = `
          <div class="ba-zoom-wrap" data-open-lightbox="board" title="Bấm để phóng to 100%">
            <img class="ba-img-single" src="${esc(o.board)}" alt="Bảng so sánh Trước Sau do Dream đóng gói" />
            <span class="ba-zoom-hint">⤢ Phóng to 100%</span>
          </div>`;
      } else {
        stageHtml = `
          <div class="ba-zoom-wrap" data-open-lightbox="clean" title="Bấm để phóng to 100%">
            <img class="ba-img-single" src="${esc(o.clean)}" alt="Ảnh sau bày trí sạch có logo và nhãn minh bạch AI" />
            <span class="ba-zoom-hint">⤢ Phóng to 100%</span>
          </div>`;
      }

      const thumbsHtml = D.t8.briefs.filter((x) => x.output).map((item) => `
        <button class="ba-thumb ${item.id === featured.id ? 'active' : ''}" type="button" data-pick-thumb="${item.id}" title="${esc(item.brand_industry)}">
          <img src="${esc(item.output.staged)}" alt="${esc(shortRoomCode(item.id))}" />
          <span>${esc(shortRoomCode(item.id))}</span>
        </button>
      `).join('');

      $('#t8-featured').innerHTML = `
        <div class="featured-ba">
          <div class="featured-top">
            <div class="card-brand">
              <img class="${bObj.darkLogo ? 'dark-pill' : ''}" src="assets/logos/${featured.logo}" alt="${esc(bObj.name)}" />
              <span>${esc(featured.brand_industry)}</span>
              <span class="badge badge-done">✓ Đã chạy thật · ${runCredits} cr</span>
            </div>
            <div class="view-modes" role="tablist" aria-label="Chế độ xem ảnh">
              <button class="mode-btn ${state.baMode === 'slider' ? 'active' : ''}" data-ba-mode="slider" type="button">Kéo Trước / Sau</button>
              <button class="mode-btn ${state.baMode === 'board' ? 'active' : ''}" data-ba-mode="board" type="button">Bảng đóng gói</button>
              <button class="mode-btn ${state.baMode === 'clean' ? 'active' : ''}" data-ba-mode="clean" type="button">Ảnh gửi khách</button>
            </div>
          </div>
          <div class="ba-grid">
            <div class="ba-stage">${stageHtml}</div>
            <div class="ba-info">
              <h3>Kiểm tra độ giữ nguyên kết cấu phòng</h3>
              <p class="card-note">${esc(o.review)}</p>
              <ul class="check-list">
                ${o.checks.map((c) => `<li class="${c.startsWith('Lưu ý') ? 'warn' : ''}">${esc(c)}</li>`).join('')}
              </ul>
              <div class="spec-row" style="margin-bottom:12px;">
                ${o.specs.map((sp) => `<span class="spec-chip">${esc(sp)}</span>`).join('')}
              </div>
              <details class="brief-drawer">
                <summary>Xem brief gốc ${esc(featured.id.toUpperCase())} ▾</summary>
                <pre>${esc(formatT8Brief(featured))}</pre>
              </details>
              <div class="card-actions" style="margin-top:12px;">
                <button class="btn btn-primary-t8 btn-sm" type="button" id="zoom-featured-t8">⤢ Phóng to</button>
                <button class="btn btn-ghost btn-sm" type="button" id="copy-featured-t8">Sao chép brief</button>
                <a class="btn btn-ghost btn-sm" href="${esc(o.board)}" download>Tải bảng so sánh</a>
                <a class="btn btn-ghost btn-sm" href="${esc(o.clean)}" download>Tải ảnh gửi khách</a>
              </div>
            </div>
          </div>
          <div class="ba-thumbs" aria-label="Chọn nhanh 9 không gian">${thumbsHtml}</div>
        </div>
      `;

      $$('[data-open-lightbox]').forEach((el) => {
        el.addEventListener('click', () => openLightbox(featured.id, el.dataset.openLightbox));
      });
      const zoomBtn = $('#zoom-featured-t8');
      if (zoomBtn) {
        zoomBtn.addEventListener('click', () => openLightbox(featured.id, state.baMode === 'clean' ? 'clean' : 'board'));
      }
      $$('[data-pick-thumb]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.baSelectedId = btn.dataset.pickThumb;
          renderT8();
          syncAmbientForState();
        });
      });

      $$('[data-ba-mode]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.baMode = btn.dataset.baMode;
          renderT8();
        });
      });

      const range = $('#ba-range');
      if (range) {
        const updateSplit = (val) => {
          $('#ba-before-wrap').style.clipPath = `inset(0 ${100 - val}% 0 0)`;
          $('#ba-handle').style.left = `${val}%`;
        };
        range.addEventListener('input', (e) => updateSplit(Number(e.target.value)));
        updateSplit(50);
      }
      const copyFeat = $('#copy-featured-t8');
      if (copyFeat) {
        copyFeat.addEventListener('click', () => copyText(formatT8Brief(featured), `brief ${featured.id.toUpperCase()}`));
      }
    }

    const totalT8Done = D.t8.briefs.filter((x) => x.output).length;
    const allT8Btn = `
      <button class="brand-pill ${state.t8Brand === 'all' ? 'active' : ''}" type="button" data-t8-brand="all">
        <span>Tất cả 3 ngành</span>
        <span class="count-tag">${totalT8Done}/${D.t8.briefs.length}</span>
      </button>
    `;
    $('#t8-brands').innerHTML = allT8Btn + D.t8.brands.map((br) => {
      const list = D.t8.briefs.filter((x) => x.brand_key === br.key);
      const done = list.filter((x) => x.output).length;
      const active = state.t8Brand === br.key ? 'active' : '';
      return `
        <button class="brand-pill ${active}" type="button" data-t8-brand="${br.key}">
          <img class="${br.darkLogo ? 'dark-pill' : ''}" src="assets/logos/${br.logo}" alt="${esc(br.name)}" />
          <span>${esc(br.name)}</span>
          <span class="count-tag">${done}/${list.length}</span>
        </button>
      `;
    }).join('');

    $$('[data-t8-brand]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.t8Brand = btn.dataset.t8Brand;
        if (state.t8Brand !== 'all') {
          const firstInBrand = D.t8.briefs.find((x) => x.brand_key === state.t8Brand && x.output);
          if (firstInBrand) state.baSelectedId = firstInBrand.id;
        }
        renderT8();
        syncAmbientForState();
      });
    });

    const items = state.t8Brand === 'all'
      ? D.t8.briefs
      : D.t8.briefs.filter((x) => x.brand_key === state.t8Brand);
    const t8IdxCounter = {};

    $('#t8-cards').innerHTML = items.map((b) => {
      t8IdxCounter[b.brand_key] = (t8IdxCounter[b.brand_key] || 0) + 1;
      const idx = t8IdxCounter[b.brand_key];
      const brandObj = D.t8.brands.find((x) => x.key === b.brand_key);
      const rawBrief = formatT8Brief(b);
      const imgSrc = b.output ? b.output.clean : `assets/rooms/${b.room_image}`;
      return `
        <article class="brief-card ${b.output ? 'done' : ''} ${b.id === state.baSelectedId ? 'is-selected' : ''}">
          <div class="card-head">
            <div class="card-brand">
              <img class="${brandObj.darkLogo ? 'dark-pill' : ''}" src="assets/logos/${brandObj.logo}" alt="${esc(brandObj.name)}" />
              <span>Brief ${idx}</span>
            </div>
            <span class="badge ${b.output ? 'badge-done' : 'badge-wait'}">
              ${b.output ? '✓ Đã chạy thật' : 'Ảnh gốc sẵn sàng'}
            </span>
          </div>
          <img class="room-thumb" src="${esc(imgSrc)}" alt="${esc(b.brand_industry)}" />
          <div class="card-body">
            <h3 class="card-title">${esc(b.brand_industry)}</h3>
            <p class="card-note">${esc(b.staging_style)}</p>
            <div class="spec-row">
              <span class="spec-chip">${b.output ? `${b.output.credits || D.t8.sampleCredits} cr` : b.room_image}</span>
              <span class="spec-chip">${b.output ? '2 bản ảnh sạch' : 'Khóa kết cấu gốc'}</span>
            </div>
            <details class="brief-drawer">
              <summary>Xem brief gốc &amp; điều kiện khóa kết cấu ▾</summary>
              <pre>${esc(rawBrief)}</pre>
            </details>
            <div class="card-actions">
              ${b.output ? `<button class="btn btn-primary-t8 btn-sm" type="button" data-select-ba="${b.id}">Soi Trước / Sau</button>` : ''}
              <button class="btn btn-ghost btn-sm" type="button" data-copy-t8="${b.id}">Sao chép brief</button>
              <a class="btn btn-ghost btn-sm" href="assets/rooms/${esc(b.room_image)}" download>Tải ảnh trống</a>
              <a class="btn btn-ghost btn-sm" href="assets/logos/${brandObj.logo}" download>Logo PNG</a>
            </div>
          </div>
        </article>
      `;
    }).join('');

    $$('[data-copy-t8]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const b = D.t8.briefs.find((x) => x.id === btn.dataset.copyT8);
        copyText(formatT8Brief(b), `brief ${b.id.toUpperCase()}`);
      });
    });

    $$('[data-select-ba]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.baSelectedId = btn.dataset.selectBa;
        state.baMode = 'slider';
        renderT8();
        syncAmbientForState();
        $('#t8-featured').scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    renderRoi('#t8-roi', {
      id: 't8',
      unitLabel: 'không gian',
      defaultCount: 3,
      minCount: 1,
      maxCount: 20,
      defaultPrice: 180,
      minPrice: 60,
      maxPrice: 400,
      creditPerUnit: D.t8.sampleCredits,
      notes: D.t8.roiNotes,
    });
  }

  function renderRoi(selector, cfg) {
    const el = $(selector);
    el.innerHTML = `
      <div class="roi-controls">
        <label for="${cfg.id}-count">Số ${esc(cfg.unitLabel)} mỗi tháng <span id="${cfg.id}-count-val">${cfg.defaultCount}</span></label>
        <input id="${cfg.id}-count" type="range" min="${cfg.minCount}" max="${cfg.maxCount}" value="${cfg.defaultCount}" />

        <label for="${cfg.id}-price">Chi phí thuê ngoài mỗi ${esc(cfg.unitLabel)} (USD) <span id="${cfg.id}-price-val">$${cfg.defaultPrice}</span></label>
        <input id="${cfg.id}-price" type="range" min="${cfg.minPrice}" max="${cfg.maxPrice}" step="10" value="${cfg.defaultPrice}" />

        <ul class="roi-notes">
          ${cfg.notes.map((n) => `<li>${n}</li>`).join('')}
        </ul>
      </div>
      <div class="roi-results">
        <div class="roi-row">
          <div>Khối lượng 1 năm</div>
          <div class="roi-num" id="${cfg.id}-yearly-qty">0</div>
        </div>
        <div class="roi-row">
          <div>Chi phí thuê ngoài / năm</div>
          <div class="roi-num" id="${cfg.id}-yearly-usd">$0</div>
        </div>
        <div class="roi-row">
          <div>Lượng credit ước tính trên Dream</div>
          <div class="roi-num" id="${cfg.id}-yearly-cr">0 cr</div>
        </div>
        <div class="roi-row">
          <div>Số ${esc(cfg.unitLabel)}/năm để chạm mốc $1.000</div>
          <div class="roi-num" id="${cfg.id}-breakeven">0</div>
        </div>
        <div class="roi-highlight">
          <strong id="${cfg.id}-verdict">Đủ cơ sở chi trả gói ≥ $1.000/năm</strong>
          <span id="${cfg.id}-verdict-sub">Dựa trên chi phí thật đo được ở lượt chạy đầu tiên (${cfg.creditPerUnit.toLocaleString('vi-VN')} credit/${esc(cfg.unitLabel)}).</span>
        </div>
      </div>
    `;

    const calc = () => {
      const count = Number($(`#${cfg.id}-count`).value);
      const price = Number($(`#${cfg.id}-price`).value);
      const yearlyQty = count * 12;
      const yearlyUsd = yearlyQty * price;
      const yearlyCr = yearlyQty * cfg.creditPerUnit;
      const breakeven = Math.ceil(1000 / price);

      $(`#${cfg.id}-count-val`).textContent = count;
      $(`#${cfg.id}-price-val`).textContent = `$${price}`;
      $(`#${cfg.id}-yearly-qty`).textContent = `${yearlyQty} ${cfg.unitLabel}`;
      $(`#${cfg.id}-yearly-usd`).textContent = fmtUSD(yearlyUsd);
      $(`#${cfg.id}-yearly-cr`).textContent = `${yearlyCr.toLocaleString('vi-VN')} cr`;
      $(`#${cfg.id}-breakeven`).textContent = `${breakeven} ${cfg.unitLabel}`;

      const ratio = (yearlyUsd / 1000).toFixed(1).replace('.', ',');
      $(`#${cfg.id}-verdict`).textContent = yearlyUsd >= 1000
        ? `Thay thế ${fmtUSD(yearlyUsd)}/năm — gấp ${ratio}× mốc $1.000`
        : `Đang dưới mốc $1.000/năm (${fmtUSD(yearlyUsd)})`;
      $(`#${cfg.id}-verdict-sub`).textContent = `Chỉ cần ${breakeven} ${cfg.unitLabel}/năm là đã bằng ngân sách thuê ngoài $1.000, chưa tính thời gian chờ sửa bản nháp. Mức tiêu dùng Dream đo thật: ${cfg.creditPerUnit.toLocaleString('vi-VN')} credit/${cfg.unitLabel}.`;
    };

    $(`#${cfg.id}-count`).addEventListener('input', calc);
    $(`#${cfg.id}-price`).addEventListener('input', calc);
    calc();
  }

  function setTab(tab) {
    state.tab = tab;
    document.body.dataset.theme = tab;
    $$('.tab-btn').forEach((b) => b.classList.toggle('active', b.dataset.tab === tab));
    $('#panel-t7').classList.toggle('active', tab === 't7');
    $('#panel-t8').classList.toggle('active', tab === 't8');
    const url = new URL(window.location.href);
    url.searchParams.set('tab', tab);
    history.replaceState(null, '', url.toString());
    syncAmbientForState();
  }

  $$('[data-jump]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const key = link.dataset.jump;
      const targetId = state.tab === 't8' ? `t8-${key}` : key;
      const el = document.getElementById(targetId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  $$('.tab-btn').forEach((b) => b.addEventListener('click', () => setTab(b.dataset.tab)));
  $('#copy-page-url').addEventListener('click', () => copyText(window.location.href, 'link trang Day 9'));

  // Lightbox controls
  $('#lightbox-close').addEventListener('click', closeLightbox);
  $('#lightbox-prev').addEventListener('click', () => stepLightbox(-1));
  $('#lightbox-next').addEventListener('click', () => stepLightbox(1));
  $('#lightbox').addEventListener('click', (e) => {
    if (e.target.id === 'lightbox') closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if ($('#lightbox').hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') stepLightbox(-1);
    if (e.key === 'ArrowRight') stepLightbox(1);
  });

  renderGlobalStats();
  renderT7();
  renderT8();
  setTab(state.tab);
})();
