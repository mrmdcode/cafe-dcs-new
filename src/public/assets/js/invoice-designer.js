/*
 * Invoice designer (manager panel): drag & drop receipt layout editor.
 *
 * State is a plain layout object { paper_width, font_family, padding, blocks[] }
 * that matches App\Support\InvoiceLayout on the server. Every change goes
 * through commit(), which records undo history and re-renders.
 */
(function () {
    'use strict';

    var cfg = window.INVOICE_DESIGNER;
    var R = window.InvoiceRenderer;
    var esc = R.esc;

    /* ---------- labels ---------- */
    var BLOCK_INFO = {
        logo:         { label: 'لوگو',              icon: 'ri-image-line' },
        company_name: { label: 'نام کافه',          icon: 'ri-store-2-line' },
        company_info: { label: 'آدرس و تماس',       icon: 'ri-map-pin-line' },
        title:        { label: 'عنوان',             icon: 'ri-heading' },
        order_number: { label: 'شماره سفارش',       icon: 'ri-hashtag' },
        order_meta:   { label: 'میز و مشتری',       icon: 'ri-user-line' },
        datetime:     { label: 'تاریخ و ساعت',      icon: 'ri-time-line' },
        items:        { label: 'جدول آیتم‌ها',      icon: 'ri-table-line' },
        totals:       { label: 'جمع و مبلغ کل',     icon: 'ri-money-dollar-circle-line' },
        text:         { label: 'متن دلخواه',        icon: 'ri-text' },
        qr:           { label: 'QR کد',             icon: 'ri-qr-code-line' },
        divider:      { label: 'خط جداکننده',       icon: 'ri-separator' },
        spacer:       { label: 'فاصله خالی',        icon: 'ri-space' }
    };

    var PROP_LABELS = {
        width: 'عرض', align: 'تراز', hidden: 'مخفی', margin: 'فاصله تا بلوک بعد',
        size: 'اندازه', font_size: 'اندازه فونت', bold: 'ضخیم', fields: 'نمایش', columns: 'ستون‌ها',
        content: 'متن', label: 'برچسب', boxed: 'داخل کادر', show_notes: 'نمایش توضیحات آیتم',
        borders: 'خطوط جدول', source: 'محتوای QR', url: 'آدرس', caption: 'زیرنویس', style: 'نوع خط', height: 'ارتفاع'
    };

    var OPTION_LABELS = {
        full: 'کامل', half: 'نصف',
        right: 'راست', center: 'وسط', left: 'چپ',
        address: 'آدرس', phone: 'تلفن', instagram: 'اینستاگرام', website: 'وب‌سایت',
        table: 'میز', customer: 'نام مشتری', customer_phone: 'تلفن مشتری', order_recipient: 'سفارشگیر',
        created: 'زمان ثبت', printed: 'زمان چاپ',
        index: 'ردیف', qty: 'تعداد', price: 'قیمت واحد', total: 'جمع',
        subtotal: 'جمع اقلام', discount: 'تخفیف', tax: 'مالیات',
        menu: 'لینک منوی آنلاین', custom: 'آدرس دلخواه',
        dashed: 'خط‌چین', solid: 'صاف', dotted: 'نقطه‌چین', double: 'دوخطی'
    };

    var ALIGN_ICONS = { right: 'ri-align-right', center: 'ri-align-center', left: 'ri-align-left' };

    // settings shown in this order in the properties panel
    var PROP_ORDER = ['content', 'label', 'source', 'url', 'caption', 'fields', 'columns', 'style',
        'font_size', 'size', 'height', 'bold', 'boxed', 'show_notes', 'borders', 'align', 'width', 'margin', 'hidden'];

    /* ---------- state ---------- */
    var state = clone(cfg.layout);
    var savedSnapshot = JSON.stringify(state);
    var history = [], future = [];
    var selectedId = null;
    var zoom = 1.5;
    var previewOrder = R.sampleOrder(cfg.company);
    var uid = Date.now() % 100000;

    var $ = function (sel) { return document.querySelector(sel); };
    var canvas = $('#ie-paper-canvas');
    var layersEl = $('#ie-layers');
    var paletteEl = $('#ie-palette');
    var propsEl = $('#ie-props');

    function clone(v) { return JSON.parse(JSON.stringify(v)); }
    function fa(n) { return Number(n).toLocaleString('fa-IR'); }
    function findIndex(id) { return state.blocks.findIndex(function (b) { return b.id === id; }); }
    function findBlock(id) { return state.blocks[findIndex(id)] || null; }
    function newId() { uid += 1; return 'n' + uid; }

    function blockDefaults(type) {
        var block = { id: newId(), type: type };
        var common = cfg.schema.common, own = cfg.schema.blocks[type];
        Object.keys(common).forEach(function (k) { block[k] = clone(common[k][1]); });
        Object.keys(own).forEach(function (k) { block[k] = clone(own[k][1]); });
        return block;
    }

    /* ---------- history ---------- */
    // Group rapid changes (typing, sliders) into one undo step.
    var lastCommitKey = null, lastCommitAt = 0;

    function commit(mutator, groupKey) {
        var now = Date.now();
        var grouped = groupKey && groupKey === lastCommitKey && now - lastCommitAt < 800;
        if (!grouped) {
            history.push(JSON.stringify(state));
            if (history.length > 100) history.shift();
        }
        lastCommitKey = groupKey || null;
        lastCommitAt = now;
        future = [];
        mutator();
        renderAll();
    }

    function undo() {
        if (!history.length) return;
        future.push(JSON.stringify(state));
        state = JSON.parse(history.pop());
        lastCommitKey = null;
        if (selectedId && !findBlock(selectedId)) selectedId = null;
        renderAll();
    }

    function redo() {
        if (!future.length) return;
        history.push(JSON.stringify(state));
        state = JSON.parse(future.pop());
        lastCommitKey = null;
        if (selectedId && !findBlock(selectedId)) selectedId = null;
        renderAll();
    }

    /* ---------- block actions ---------- */
    function addBlock(type, index) {
        if (state.blocks.length >= cfg.schema.max_blocks) {
            toast('error', 'حداکثر ' + fa(cfg.schema.max_blocks) + ' بلوک مجاز است.');
            return;
        }
        var block = blockDefaults(type);
        commit(function () {
            var at = (index == null || index < 0) ? state.blocks.length : index;
            state.blocks.splice(at, 0, block);
            selectedId = block.id;
        });
        flash(block.id);
    }

    function removeBlock(id) {
        commit(function () {
            var i = findIndex(id);
            if (i === -1) return;
            state.blocks.splice(i, 1);
            if (selectedId === id) selectedId = (state.blocks[i] || state.blocks[i - 1] || {}).id || null;
        });
    }

    function duplicateBlock(id) {
        var i = findIndex(id);
        if (i === -1) return;
        if (state.blocks.length >= cfg.schema.max_blocks) {
            toast('error', 'حداکثر ' + fa(cfg.schema.max_blocks) + ' بلوک مجاز است.');
            return;
        }
        var copy = clone(state.blocks[i]);
        copy.id = newId();
        commit(function () {
            state.blocks.splice(i + 1, 0, copy);
            selectedId = copy.id;
        });
        flash(copy.id);
    }

    function toggleHidden(id) {
        commit(function () {
            var b = findBlock(id);
            if (b) b.hidden = !b.hidden;
        });
    }

    function moveBlock(id, delta) {
        var i = findIndex(id), j = i + delta;
        if (i === -1 || j < 0 || j >= state.blocks.length) return;
        commit(function () {
            var b = state.blocks.splice(i, 1)[0];
            state.blocks.splice(j, 0, b);
        });
    }

    function reorder(oldIndex, newIndex) {
        if (oldIndex === newIndex) return;
        commit(function () {
            var b = state.blocks.splice(oldIndex, 1)[0];
            state.blocks.splice(newIndex, 0, b);
        });
    }

    function setProp(id, key, value, groupKey) {
        commit(function () {
            var b = id === '__page' ? state : findBlock(id);
            if (b) b[key] = value;
        }, groupKey);
    }

    function select(id) {
        selectedId = id;
        renderCanvasSelection();
        renderLayers();
        renderProps();
    }

    /* ---------- rendering ---------- */
    function renderAll() {
        renderToolbar();
        renderCanvas();
        renderLayers();
        renderProps();
        renderStatus();
    }

    function renderToolbar() {
        document.querySelectorAll('#ie-paper button').forEach(function (btn) {
            btn.classList.toggle('active', Number(btn.dataset.value) === Number(state.paper_width));
        });
        $('#ie-font').value = state.font_family;
        $('#ie-padding').value = state.padding;
        $('#ie-undo').disabled = !history.length;
        $('#ie-redo').disabled = !future.length;
    }

    function renderStatus() {
        var dirty = JSON.stringify(state) !== savedSnapshot;
        var el = $('#ie-status');
        el.textContent = dirty ? 'تغییرات ذخیره نشده' : 'ذخیره شده';
        el.classList.toggle('is-dirty', dirty);
    }

    var ctx = function () {
        return { order: previewOrder, assets: cfg.assets, now: new Date(), editor: true };
    };

    function renderCanvas() {
        var c = ctx();
        canvas.setAttribute('style', R.pageStyle(state) + 'transform:scale(' + zoom + ');');
        canvas.innerHTML = state.blocks.map(function (b) {
            var inner = R.renderBlock(b, c) || '<div class="ie-empty">' + esc(BLOCK_INFO[b.type].label) + ' (خالی)</div>';
            return '<div class="ie-block' + (b.hidden ? ' is-hidden' : '') + (b.id === selectedId ? ' is-selected' : '') + '"' +
                ' data-id="' + esc(b.id) + '" style="' + R.blockWrapStyle(b) + '">' +
                '<div class="ie-block__tag"><i class="' + BLOCK_INFO[b.type].icon + '"></i> ' + esc(BLOCK_INFO[b.type].label) +
                (b.hidden ? ' · مخفی' : '') + '</div>' +
                '<div class="ie-block__tools">' +
                '<button type="button" data-act="up" title="بالا"><i class="ri-arrow-up-s-line"></i></button>' +
                '<button type="button" data-act="down" title="پایین"><i class="ri-arrow-down-s-line"></i></button>' +
                '<button type="button" data-act="dup" title="تکثیر (Ctrl+D)"><i class="ri-file-copy-line"></i></button>' +
                '<button type="button" data-act="hide" title="' + (b.hidden ? 'نمایش' : 'مخفی کردن') + '"><i class="' + (b.hidden ? 'ri-eye-line' : 'ri-eye-off-line') + '"></i></button>' +
                '<button type="button" data-act="del" title="حذف (Delete)"><i class="ri-delete-bin-6-line"></i></button>' +
                '</div>' +
                '<div class="ie-block__body">' + inner + '</div></div>';
        }).join('') || '<div class="ie-canvas-empty"><i class="ri-drag-drop-line"></i><br>بلوک‌ها را از سمت راست به اینجا بکشید</div>';

        var wrap = document.querySelector('.ie-paper-wrap');
        wrap.style.width = (canvas.offsetWidth * zoom) + 'px';
        wrap.style.height = (canvas.offsetHeight * zoom) + 'px';
        $('#ie-zoom-label').textContent = fa(Math.round(zoom * 100)) + '٪';
    }

    function renderCanvasSelection() {
        canvas.querySelectorAll('.ie-block').forEach(function (el) {
            el.classList.toggle('is-selected', el.dataset.id === selectedId);
        });
    }

    function renderLayers() {
        layersEl.innerHTML = state.blocks.map(function (b) {
            return '<li class="ie-layer' + (b.id === selectedId ? ' is-selected' : '') + (b.hidden ? ' is-hidden' : '') + '" data-id="' + esc(b.id) + '">' +
                '<i class="ri-draggable ie-layer__handle"></i>' +
                '<i class="' + BLOCK_INFO[b.type].icon + '"></i>' +
                '<span>' + esc(BLOCK_INFO[b.type].label) + (b.width === 'half' ? ' <small>(نصف)</small>' : '') + '</span>' +
                '<button type="button" data-act="hide" title="' + (b.hidden ? 'نمایش' : 'مخفی کردن') + '"><i class="' + (b.hidden ? 'ri-eye-off-line' : 'ri-eye-line') + '"></i></button>' +
                '</li>';
        }).join('');
    }

    function renderPalette() {
        paletteEl.innerHTML = Object.keys(BLOCK_INFO).map(function (type) {
            return '<button type="button" class="ie-palette__item" data-type="' + type + '">' +
                '<i class="' + BLOCK_INFO[type].icon + '"></i><span>' + BLOCK_INFO[type].label + '</span></button>';
        }).join('');
    }

    /* ---------- properties panel ---------- */
    function control(targetId, key, def, value) {
        var kind = def[0], id = 'ie-p-' + key;
        var label = '<label class="ie-field__label" for="' + id + '">' + (PROP_LABELS[key] || key) + '</label>';
        var html = '';

        if (key === 'align') {
            html = '<div class="ie-seg ie-seg--icons" data-key="align">' + def[2].map(function (opt) {
                return '<button type="button" data-value="' + opt + '" class="' + (value === opt ? 'active' : '') + '" title="' + OPTION_LABELS[opt] + '"><i class="' + ALIGN_ICONS[opt] + '"></i></button>';
            }).join('') + '</div>';
        } else if (kind === 'enum') {
            html = '<div class="ie-seg" data-key="' + key + '">' + def[2].map(function (opt) {
                return '<button type="button" data-value="' + opt + '" class="' + (String(value) === String(opt) ? 'active' : '') + '">' + (OPTION_LABELS[opt] || opt) + '</button>';
            }).join('') + '</div>';
        } else if (kind === 'int') {
            html = '<div class="ie-range-row"><input type="range" id="' + id + '" data-key="' + key + '" min="' + def[2] + '" max="' + def[3] + '" value="' + value + '">' +
                '<input type="number" class="ie-num" data-key="' + key + '" min="' + def[2] + '" max="' + def[3] + '" value="' + value + '"></div>';
        } else if (kind === 'bool') {
            return '<div class="ie-field ie-field--switch"><label class="ie-switch"><input type="checkbox" id="' + id + '" data-key="' + key + '"' + (value ? ' checked' : '') + '><span></span></label>' +
                '<label for="' + id + '">' + (PROP_LABELS[key] || key) + '</label></div>';
        } else if (kind === 'text') {
            var multiline = def[2] > 80;
            html = multiline
                ? '<textarea id="' + id + '" class="ie-input" rows="3" maxlength="' + def[2] + '" data-key="' + key + '">' + esc(value) + '</textarea>'
                : '<input type="text" id="' + id + '" class="ie-input" maxlength="' + def[2] + '" data-key="' + key + '" value="' + esc(value) + '"' + (key === 'url' ? ' dir="ltr" placeholder="https://"' : '') + '>';
        } else if (kind === 'set') {
            html = '<div class="ie-chips" data-key="' + key + '">' + def[2].map(function (opt) {
                return '<button type="button" data-value="' + opt + '" class="' + ((value || []).indexOf(opt) !== -1 ? 'active' : '') + '">' + (OPTION_LABELS[opt] || opt) + '</button>';
            }).join('') + '</div>';
        }
        return '<div class="ie-field">' + label + html + '</div>';
    }

    function renderProps() {
        var block = findBlock(selectedId);
        if (!block) {
            propsEl.innerHTML = '<div class="ie-props-empty"><i class="ri-cursor-line"></i><p>روی یک بلوک در فاکتور کلیک کنید تا تنظیماتش اینجا نمایش داده شود.</p>' +
                '<p class="ie-tips"><b>میان‌برها</b><br><kbd>Delete</kbd> حذف · <kbd>Ctrl+D</kbd> تکثیر<br><kbd>Alt+↑ / ↓</kbd> جابجایی · <kbd>Ctrl+Z</kbd> واگرد</p></div>';
            return;
        }

        var defs = Object.assign({}, cfg.schema.blocks[block.type], cfg.schema.common);
        var keys = PROP_ORDER.filter(function (k) { return defs[k]; });
        if (block.type === 'qr' && block.source !== 'custom') keys = keys.filter(function (k) { return k !== 'url'; });
        if (block.type === 'spacer' || block.type === 'divider') keys = keys.filter(function (k) { return k !== 'align'; });

        propsEl.innerHTML =
            '<div class="ie-props-head"><span><i class="' + BLOCK_INFO[block.type].icon + '"></i> ' + BLOCK_INFO[block.type].label + '</span>' +
            '<div><button type="button" class="ie-icon-btn" data-act="dup" title="تکثیر"><i class="ri-file-copy-line"></i></button>' +
            '<button type="button" class="ie-icon-btn ie-icon-btn--danger" data-act="del" title="حذف"><i class="ri-delete-bin-6-line"></i></button></div></div>' +
            (block.type === 'qr' && block.source === 'menu' && !cfg.assets.menu_url ? '<div class="ie-note">آدرس منوی آنلاین روی سرور تنظیم نشده؛ QR در چاپ نمایش داده نمی‌شود. می‌توانید «آدرس دلخواه» را انتخاب کنید.</div>' : '') +
            (block.type === 'logo' && !cfg.assets.logo_url ? '<div class="ie-note">برای کافه لوگویی ثبت نشده؛ این بلوک در چاپ نمایش داده نمی‌شود.</div>' : '') +
            keys.map(function (k) { return control(block.id, k, defs[k], block[k]); }).join('');
    }

    /* ---------- events ---------- */
    function bindEvents() {
        // canvas: select + block tools
        canvas.addEventListener('click', function (e) {
            var blockEl = e.target.closest('.ie-block');
            if (!blockEl) { select(null); return; }
            var act = e.target.closest('[data-act]');
            var id = blockEl.dataset.id;
            if (act) {
                e.stopPropagation();
                ({ up: function () { moveBlock(id, -1); }, down: function () { moveBlock(id, 1); }, dup: function () { duplicateBlock(id); },
                   hide: function () { toggleHidden(id); }, del: function () { removeBlock(id); } })[act.dataset.act]();
                return;
            }
            select(id);
        });
        $('#ie-stage').addEventListener('click', function (e) {
            if (e.target.id === 'ie-stage' || e.target.classList.contains('ie-paper-wrap')) select(null);
        });

        // layers
        layersEl.addEventListener('click', function (e) {
            var li = e.target.closest('.ie-layer');
            if (!li) return;
            if (e.target.closest('[data-act="hide"]')) { toggleHidden(li.dataset.id); return; }
            select(li.dataset.id);
            var el = canvas.querySelector('.ie-block[data-id="' + CSS.escape(li.dataset.id) + '"]');
            if (el) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        });

        // palette click = append (or insert after selection)
        paletteEl.addEventListener('click', function (e) {
            var item = e.target.closest('.ie-palette__item');
            if (!item) return;
            var i = findIndex(selectedId);
            addBlock(item.dataset.type, i === -1 ? null : i + 1);
        });

        // properties
        propsEl.addEventListener('click', function (e) {
            var block = findBlock(selectedId);
            if (!block) return;
            var act = e.target.closest('[data-act]');
            if (act) { act.dataset.act === 'dup' ? duplicateBlock(block.id) : removeBlock(block.id); return; }

            var segBtn = e.target.closest('.ie-seg button');
            if (segBtn) {
                var key = segBtn.parentElement.dataset.key;
                var def = (cfg.schema.blocks[block.type][key] || cfg.schema.common[key]);
                var val = def[2].find(function (o) { return String(o) === segBtn.dataset.value; });
                setProp(block.id, key, val);
                return;
            }
            var chip = e.target.closest('.ie-chips button');
            if (chip) {
                var setKey = chip.parentElement.dataset.key;
                var options = cfg.schema.blocks[block.type][setKey][2];
                var current = (block[setKey] || []).slice();
                var at = current.indexOf(chip.dataset.value);
                at === -1 ? current.push(chip.dataset.value) : current.splice(at, 1);
                // keep the schema's order
                setProp(block.id, setKey, options.filter(function (o) { return current.indexOf(o) !== -1; }));
            }
        });

        propsEl.addEventListener('input', function (e) {
            var block = findBlock(selectedId);
            var key = e.target.dataset.key;
            if (!block || !key) return;
            var t = e.target;
            if (t.type === 'checkbox') return;
            var value = (t.type === 'range' || t.type === 'number') ? Number(t.value) : t.value;
            if (t.type === 'number') {
                var def = (cfg.schema.blocks[block.type][key] || cfg.schema.common[key]);
                if (isNaN(value)) return;
                value = Math.max(def[2], Math.min(def[3], value));
            }
            // keep focus while typing: update state without rebuilding the panel
            commitSilentProp(block.id, key, value, t);
        });

        propsEl.addEventListener('change', function (e) {
            var block = findBlock(selectedId);
            var key = e.target.dataset.key;
            if (!block || !key) return;
            if (e.target.type === 'checkbox') setProp(block.id, key, e.target.checked);
        });

        // toolbar
        $('#ie-paper').addEventListener('click', function (e) {
            var btn = e.target.closest('button');
            if (btn) setProp('__page', 'paper_width', Number(btn.dataset.value));
        });
        $('#ie-font').addEventListener('change', function (e) { setProp('__page', 'font_family', e.target.value); });
        $('#ie-padding').addEventListener('input', function (e) { setProp('__page', 'padding', Number(e.target.value), 'page-padding'); });
        $('#ie-undo').addEventListener('click', undo);
        $('#ie-redo').addEventListener('click', redo);
        $('#ie-save').addEventListener('click', save);
        $('#ie-reset').addEventListener('click', resetToDefault);
        $('#ie-test-print').addEventListener('click', testPrint);
        $('#ie-zoom-in').addEventListener('click', function () { setZoom(zoom + 0.25); });
        $('#ie-zoom-out').addEventListener('click', function () { setZoom(zoom - 0.25); });

        // keyboard shortcuts
        document.addEventListener('keydown', function (e) {
            var typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
            var mod = e.ctrlKey || e.metaKey;
            if (mod && e.key.toLowerCase() === 's') { e.preventDefault(); save(); return; }
            if (typing) return;
            if (mod && e.key.toLowerCase() === 'z' && !e.shiftKey) { e.preventDefault(); undo(); }
            else if (mod && (e.key.toLowerCase() === 'y' || (e.key.toLowerCase() === 'z' && e.shiftKey))) { e.preventDefault(); redo(); }
            else if (!selectedId) return;
            else if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); removeBlock(selectedId); }
            else if (mod && e.key.toLowerCase() === 'd') { e.preventDefault(); duplicateBlock(selectedId); }
            else if (e.altKey && e.key === 'ArrowUp') { e.preventDefault(); moveBlock(selectedId, -1); }
            else if (e.altKey && e.key === 'ArrowDown') { e.preventDefault(); moveBlock(selectedId, 1); }
            else if (e.key === 'Escape') { select(null); }
        });

        window.addEventListener('beforeunload', function (e) {
            if (JSON.stringify(state) !== savedSnapshot) { e.preventDefault(); e.returnValue = ''; }
        });
    }

    // Text/slider edits: update state + preview, but don't rebuild the panel
    // (so the input keeps focus and the cursor position).
    function commitSilentProp(id, key, value, sourceInput) {
        var groupKey = id + ':' + key;
        var now = Date.now();
        if (!(groupKey === lastCommitKey && now - lastCommitAt < 800)) {
            history.push(JSON.stringify(state));
            if (history.length > 100) history.shift();
        }
        lastCommitKey = groupKey;
        lastCommitAt = now;
        future = [];
        var b = findBlock(id);
        if (!b) return;
        b[key] = value;
        // keep the paired range/number input in sync
        propsEl.querySelectorAll('[data-key="' + key + '"]').forEach(function (el) {
            if (el !== sourceInput && (el.type === 'range' || el.type === 'number')) el.value = value;
        });
        renderToolbar();
        renderCanvas();
        renderLayers();
        renderStatus();
    }

    function setZoom(z) {
        zoom = Math.max(0.75, Math.min(2.5, z));
        renderCanvas();
    }

    /* ---------- drag & drop ---------- */
    function initSortable() {
        // palette -> paper (copy)
        Sortable.create(paletteEl, {
            group: { name: 'invoice', pull: 'clone', put: false },
            sort: false,
            animation: 150,
            onEnd: function (evt) {
                if (evt.to !== canvas) return;
                var type = evt.item.dataset.type;
                // position = number of real blocks before the dropped element
                var index = 0, node = evt.item.previousElementSibling;
                while (node) {
                    if (node.classList.contains('ie-block')) index++;
                    node = node.previousElementSibling;
                }
                evt.item.parentNode && evt.item.parentNode.removeChild(evt.item);
                renderPalette();
                addBlock(type, index);
            }
        });

        // paper: reorder blocks directly on the receipt
        Sortable.create(canvas, {
            group: { name: 'invoice', pull: false, put: true },
            animation: 180,
            draggable: '.ie-block',
            filter: '.ie-block__tools button',
            preventOnFilter: false,
            ghostClass: 'ie-ghost',
            chosenClass: 'ie-chosen',
            dragClass: 'ie-drag',
            onEnd: function (evt) {
                if (evt.from === canvas && evt.to === canvas) reorder(evt.oldDraggableIndex, evt.newDraggableIndex);
            }
        });

        // layers list
        Sortable.create(layersEl, {
            animation: 150,
            handle: '.ie-layer__handle',
            ghostClass: 'ie-ghost',
            onEnd: function (evt) { reorder(evt.oldIndex, evt.newIndex); }
        });
    }

    /* ---------- save / reset / print ---------- */
    function csrf() {
        var meta = document.querySelector('meta[name="x-csrf-token"]');
        return meta ? meta.getAttribute('content') : '';
    }

    function toast(icon, title) {
        if (window.Swal) {
            Swal.fire({ toast: true, position: 'bottom-start', icon: icon, title: title, showConfirmButton: false, timer: 2200 });
        } else {
            alert(title);
        }
    }

    function request(url, body) {
        return fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json', 'X-CSRF-TOKEN': csrf() },
            credentials: 'same-origin',
            body: JSON.stringify(body || {})
        }).then(function (r) {
            return r.json().catch(function () { return {}; }).then(function (json) {
                if (!r.ok) {
                    var msg = json.message || 'خطا در ذخیره.';
                    if (json.errors) msg = Object.values(json.errors)[0][0];
                    throw new Error(msg);
                }
                return json;
            });
        });
    }

    function save() {
        var btn = $('#ie-save');
        btn.disabled = true;
        request(cfg.saveUrl, { layout: state }).then(function (json) {
            // server-normalized layout is the source of truth
            state = json.layout;
            savedSnapshot = JSON.stringify(state);
            renderAll();
            toast('success', json.message);
        }).catch(function (e) {
            toast('error', e.message);
        }).finally(function () { btn.disabled = false; });
    }

    function resetToDefault() {
        var go = function () {
            request(cfg.resetUrl).then(function (json) {
                commit(function () { state = json.layout; selectedId = null; });
                savedSnapshot = JSON.stringify(state);
                renderStatus();
                toast('success', json.message);
            }).catch(function (e) { toast('error', e.message); });
        };
        if (window.Swal) {
            Swal.fire({ title: 'بازگشت به قالب پیش‌فرض؟', text: 'قالب ذخیره‌شدهٔ فعلی حذف می‌شود.', icon: 'warning',
                showCancelButton: true, confirmButtonText: 'بله، برگردان', cancelButtonText: 'انصراف' })
                .then(function (r) { if (r.isConfirmed) go(); });
        } else if (confirm('بازگشت به قالب پیش‌فرض؟')) {
            go();
        }
    }

    function testPrint() {
        if (!window.QZPrinter || !window.qz) {
            toast('error', 'سرویس چاپ (QZ Tray) در دسترس نیست.');
            return;
        }
        var html = R.render(previewOrder, state, cfg.assets, { baseUrl: cfg.baseUrl });
        window.QZPrinter.getConnection().then(function (printerName) {
            return qz.print(qz.configs.create(printerName), [{ type: 'pixel', format: 'html', flavor: 'plain', data: html }]);
        }).then(function () {
            toast('success', 'چاپ آزمایشی ارسال شد.');
        }).catch(function (e) {
            toast('error', 'خطا در چاپ: ' + e);
        });
    }

    function flash(id) {
        requestAnimationFrame(function () {
            var el = canvas.querySelector('.ie-block[data-id="' + CSS.escape(id) + '"]');
            if (!el) return;
            el.classList.add('ie-flash');
            el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
            setTimeout(function () { el.classList.remove('ie-flash'); }, 900);
        });
    }

    /* ---------- boot ---------- */
    renderPalette();
    bindEvents();
    initSortable();
    renderAll();
}());
