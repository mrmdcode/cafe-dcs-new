/*
 * Invoice renderer: turns an order + a layout (list of blocks) into receipt HTML.
 * Used by the invoice designer (live preview) and by the cashier / manager
 * order screen (printing through QZ Tray), so the preview matches the print.
 *
 * Only inline styles are used: the HTML is printed by QZ Tray outside the page.
 */
(function (global) {
    'use strict';

    var PAPER_PX = { 58: 200, 80: 280 };   // printable width in CSS px

    function esc(value) {
        return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }

    function money(n) {
        return Number(n || 0).toLocaleString('fa-IR');
    }

    function faDate(d) {
        return d.toLocaleDateString('fa-IR', { timeZone: 'Asia/Tehran' });
    }

    function faTime(d) {
        return d.toLocaleTimeString('fa-IR', { timeZone: 'Asia/Tehran', hour: '2-digit', minute: '2-digit' });
    }

    function has(list, key) {
        return Array.isArray(list) && list.indexOf(key) !== -1;
    }

    function textAlign(block) {
        return block.align === 'left' ? 'left' : (block.align === 'right' ? 'right' : 'center');
    }

    function flexJustify(block) {
        return block.align === 'left' ? 'flex-end' : (block.align === 'right' ? 'flex-start' : 'center');
    }

    function row(label, value, size, bold) {
        return '<div style="display:flex;justify-content:space-between;gap:6px;font-size:' + size + 'px;' +
            (bold ? 'font-weight:bold;' : '') + '"><span>' + label + '</span><span>' + value + '</span></div>';
    }

    function qrSvg(text, size) {
        if (!text || typeof global.qrcode !== 'function') return '';
        try {
            var qr = global.qrcode(0, 'M');
            qr.addData(text);
            qr.make();
            var count = qr.getModuleCount();
            var cell = size / (count + 2);
            var rects = '';
            for (var r = 0; r < count; r++) {
                for (var c = 0; c < count; c++) {
                    if (qr.isDark(r, c)) {
                        rects += '<rect x="' + ((c + 1) * cell).toFixed(2) + '" y="' + ((r + 1) * cell).toFixed(2) +
                            '" width="' + (cell + 0.05).toFixed(2) + '" height="' + (cell + 0.05).toFixed(2) + '"/>';
                    }
                }
            }
            return '<svg xmlns="http://www.w3.org/2000/svg" width="' + size + '" height="' + size + '" viewBox="0 0 ' +
                size + ' ' + size + '"><rect width="100%" height="100%" fill="#fff"/><g fill="#000">' + rects + '</g></svg>';
        } catch (e) {
            return '';
        }
    }

    /* ---------- order totals ---------- */
    function computeTotals(order) {
        var items = order.menu_item || [];
        var subtotal = 0;
        items.forEach(function (item) {
            var pivot = item.pivot || {};
            subtotal += Number(pivot.per || 0) * Number(pivot.qty || 0);
        });
        var discount = Number(order.discount || 0);
        var tax = Number(order.tax || 0);
        return { subtotal: subtotal, discount: discount, tax: tax, total: subtotal - discount + tax };
    }

    /* ---------- blocks ---------- */
    // ctx = { order, assets, now, editor }
    var BLOCKS = {
        logo: function (b, ctx) {
            var url = ctx.assets && ctx.assets.logo_url;
            if (!url) {
                return ctx.editor
                    ? '<div style="display:flex;justify-content:' + flexJustify(b) + ';"><div style="width:' + b.size + 'px;height:' + b.size +
                      'px;border:1px dashed #999;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:10px;color:#888;">لوگو</div></div>'
                    : '';
            }
            return '<div style="text-align:' + textAlign(b) + ';"><img src="' + esc(url) + '" style="max-width:' + b.size +
                'px;max-height:' + b.size + 'px;" alt=""></div>';
        },

        company_name: function (b, ctx) {
            var name = (ctx.order.company && ctx.order.company.name) || '';
            return '<div style="text-align:' + textAlign(b) + ';font-size:' + b.font_size + 'px;' +
                (b.bold ? 'font-weight:bold;' : '') + '">' + esc(name) + '</div>';
        },

        company_info: function (b, ctx) {
            var c = ctx.order.company || {};
            var lines = [];
            (b.fields || []).forEach(function (f) {
                if (f === 'address' && c.address) lines.push(esc(c.address));
                if (f === 'phone' && c.phone) lines.push('تلفن: ' + esc(c.phone));
                if (f === 'instagram' && c.sm_instagram) lines.push('اینستاگرام: ' + esc(c.sm_instagram));
                if (f === 'website' && c.sm_website) lines.push(esc(c.sm_website));
            });
            if (!lines.length) return '';
            return '<div style="text-align:' + textAlign(b) + ';font-size:' + b.font_size + 'px;line-height:1.6;">' + lines.join('<br>') + '</div>';
        },

        title: function (b) {
            if (!b.content) return '';
            return '<div style="text-align:' + textAlign(b) + ';font-size:' + b.font_size + 'px;' +
                (b.bold ? 'font-weight:bold;' : '') + '">' + esc(b.content) + '</div>';
        },

        order_number: function (b, ctx) {
            var id = Number(ctx.order.id);
            var number = isNaN(id) ? esc(ctx.order.id) : id.toLocaleString('fa-IR', { useGrouping: false });
            var label = b.label ? '<div style="font-size:' + Math.max(9, Math.round(b.font_size / 2.2)) + 'px;">' + esc(b.label) + '</div>' : '';
            var box = b.boxed ? 'border:2px solid #000;border-radius:6px;padding:4px 10px;display:inline-block;' : 'display:inline-block;';
            return '<div style="text-align:' + textAlign(b) + ';"><div style="' + box + 'text-align:center;">' + label +
                '<div style="font-size:' + b.font_size + 'px;font-weight:bold;line-height:1.2;">' + number + '</div></div></div>';
        },

        order_meta: function (b, ctx) {
            var o = ctx.order;
            var parts = [];
            (b.fields || []).forEach(function (f) {
                if (f === 'table') parts.push('میز: ' + esc(o.table ? o.table.name : 'بدون میز'));
                if (f === 'customer' && o.customer && o.customer.name) parts.push('مشتری: ' + esc(o.customer.name));
                if (f === 'customer_phone' && o.customer && o.customer.phone) parts.push('تلفن مشتری: ' + esc(o.customer.phone));
                if (f === 'order_recipient' && o.order_recipient) parts.push('سفارشگیر: ' + esc(o.order_recipient.name));
            });
            if (!parts.length) return '';
            return '<div style="text-align:' + textAlign(b) + ';font-size:' + b.font_size + 'px;line-height:1.6;">' + parts.join('<br>') + '</div>';
        },

        datetime: function (b, ctx) {
            var created = ctx.order.created_at ? new Date(ctx.order.created_at) : ctx.now;
            var lines = [];
            // "۱۴۰۵/۹/۱۴، ساعت ۱۴:۰۵": reads well and wraps cleanly in half-width blocks
            var stamp = function (d) {
                return '<span style="white-space:nowrap;">' + faDate(d) + '،</span> <span style="white-space:nowrap;">ساعت ' + faTime(d) + '</span>';
            };
            if (has(b.fields, 'created')) lines.push('ثبت: ' + stamp(created));
            if (has(b.fields, 'printed')) lines.push('چاپ: ' + stamp(ctx.now));
            if (!lines.length) return '';
            return '<div style="text-align:' + textAlign(b) + ';font-size:' + b.font_size + 'px;line-height:1.6;">' + lines.join('<br>') + '</div>';
        },

        items: function (b, ctx) {
            var items = ctx.order.menu_item || [];
            var cols = b.columns || [];
            var cell = 'padding:2px 3px;' + (b.borders ? 'border:1px solid #000;' : 'border-bottom:1px dotted #999;');
            var head = '<tr style="background:#f0f0f0;">' +
                (has(cols, 'index') ? '<th style="' + cell + '">#</th>' : '') +
                '<th style="' + cell + 'text-align:right;">آیتم</th>' +
                (has(cols, 'qty') ? '<th style="' + cell + '">تعداد</th>' : '') +
                (has(cols, 'price') ? '<th style="' + cell + '">قیمت</th>' : '') +
                (has(cols, 'total') ? '<th style="' + cell + '">جمع</th>' : '') + '</tr>';
            var body = items.map(function (item, i) {
                var p = item.pivot || {};
                var per = Number(p.per || 0), qty = Number(p.qty || 0);
                var note = (b.show_notes && p.description) ? '<div style="font-size:' + Math.max(8, b.font_size - 2) + 'px;color:#444;">' + esc(p.description) + '</div>' : '';
                return '<tr>' +
                    (has(cols, 'index') ? '<td style="' + cell + 'text-align:center;">' + (i + 1).toLocaleString('fa-IR') + '</td>' : '') +
                    '<td style="' + cell + 'text-align:right;">' + esc(item.name) + note + '</td>' +
                    (has(cols, 'qty') ? '<td style="' + cell + 'text-align:center;">' + qty.toLocaleString('fa-IR') + '</td>' : '') +
                    (has(cols, 'price') ? '<td style="' + cell + 'text-align:left;">' + money(per) + '</td>' : '') +
                    (has(cols, 'total') ? '<td style="' + cell + 'text-align:left;">' + money(per * qty) + '</td>' : '') + '</tr>';
            }).join('');
            return '<table style="width:100%;border-collapse:collapse;font-size:' + b.font_size + 'px;"><thead>' + head + '</thead><tbody>' + body + '</tbody></table>';
        },

        totals: function (b, ctx) {
            var t = computeTotals(ctx.order);
            var s = b.font_size;
            var out = '';
            if (has(b.fields, 'subtotal')) out += row('جمع اقلام:', money(t.subtotal), s);
            if (has(b.fields, 'discount')) out += row('تخفیف:', money(t.discount), s);
            if (has(b.fields, 'tax')) out += row('مالیات:', money(t.tax), s);
            if (has(b.fields, 'total')) out += row('مبلغ کل (تومان):', money(t.total), s + 2, true);
            return out;
        },

        text: function (b) {
            if (!b.content) return '';
            return '<div style="text-align:' + textAlign(b) + ';font-size:' + b.font_size + 'px;white-space:pre-line;' +
                (b.bold ? 'font-weight:bold;' : '') + '">' + esc(b.content) + '</div>';
        },

        qr: function (b, ctx) {
            var url = b.source === 'custom' ? b.url : (ctx.assets && ctx.assets.menu_url);
            var svg = qrSvg(url, b.size);
            if (!svg) {
                if (!ctx.editor) return '';
                svg = '<div style="width:' + b.size + 'px;height:' + b.size + 'px;border:1px dashed #999;display:flex;align-items:center;justify-content:center;font-size:10px;color:#888;text-align:center;">' +
                    (b.source === 'custom' ? 'آدرس QR را وارد کنید' : 'آدرس منوی آنلاین تنظیم نشده') + '</div>';
            }
            var caption = b.caption ? '<div style="font-size:10px;margin-top:2px;">' + esc(b.caption) + '</div>' : '';
            return '<div style="display:flex;flex-direction:column;align-items:' +
                (b.align === 'left' ? 'flex-end' : (b.align === 'right' ? 'flex-start' : 'center')) + ';">' + svg + caption + '</div>';
        },

        divider: function (b) {
            var style = b.style === 'double' ? 'border-top:3px double #000;' : 'border-top:1px ' + b.style + ' #000;';
            return '<div style="' + style + 'height:0;"></div>';
        },

        spacer: function (b) {
            return '<div style="height:' + b.height + 'px;"></div>';
        }
    };

    function renderBlock(block, ctx) {
        var fn = BLOCKS[block.type];
        return fn ? fn(block, ctx) : '';
    }

    function fontFace(layout, baseUrl) {
        if (layout.font_family !== 'Vazirmatn' || !baseUrl) return '';
        return '<style>@font-face{font-family:Vazirmatn;src:url(' + baseUrl + '/assets/fonts/webfonts/Vazirmatn-RD-FD-Regular.woff2) format("woff2");font-weight:normal;}' +
            '@font-face{font-family:Vazirmatn;src:url(' + baseUrl + '/assets/fonts/webfonts/Vazirmatn-RD-FD-Bold.woff2) format("woff2");font-weight:bold;}</style>';
    }

    function pageStyle(layout) {
        return 'width:' + (PAPER_PX[layout.paper_width] || PAPER_PX[80]) + 'px;direction:rtl;box-sizing:border-box;' +
            'padding:' + layout.padding + 'px;font-family:' + layout.font_family + ',Tahoma,sans-serif;font-size:12px;color:#000;background:#fff;';
    }

    function blockWrapStyle(block) {
        return 'display:inline-block;vertical-align:top;box-sizing:border-box;width:' + (block.width === 'half' ? '50%' : '100%') +
            ';margin-bottom:' + block.margin + 'px;';
    }

    /** Full receipt HTML for printing. */
    function render(order, layout, assets, options) {
        options = options || {};
        var ctx = { order: order || {}, assets: assets || {}, now: options.now || new Date(), editor: false };
        var html = (layout.blocks || []).map(function (block) {
            if (block.hidden) return '';
            var inner = renderBlock(block, ctx);
            if (!inner) return '';
            return '<div style="' + blockWrapStyle(block) + '">' + inner + '</div>';
        }).join('');

        return fontFace(layout, options.baseUrl) + '<div style="' + pageStyle(layout) + 'font-size:0;">' +
            '<div style="font-size:12px;">' + html + '</div></div>';
    }

    /** Sample order for the designer preview. */
    function sampleOrder(company) {
        return {
            id: 128,
            created_at: new Date(Date.now() - 12 * 60000).toISOString(),
            discount: 20000,
            company: company || { name: 'کافه' },
            table: { name: '۴' },
            customer: { name: 'سارا محمدی', phone: '09120000000' },
            order_recipient: { name: 'علی' },
            menu_item: [
                { name: 'اسپرسو دبل', pivot: { qty: 2, per: 85000, description: 'کم‌شکر' } },
                { name: 'کاپوچینو', pivot: { qty: 1, per: 120000, description: '' } },
                { name: 'چیزکیک نیویورکی', pivot: { qty: 1, per: 160000, description: '' } }
            ]
        };
    }

    global.InvoiceRenderer = {
        render: render,
        renderBlock: renderBlock,
        blockWrapStyle: blockWrapStyle,
        pageStyle: pageStyle,
        fontFace: fontFace,
        sampleOrder: sampleOrder,
        esc: esc
    };
}(window));
