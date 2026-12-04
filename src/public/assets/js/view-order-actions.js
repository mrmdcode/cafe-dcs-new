(function () {
    'use strict';

    var currentOrder = null; // holds the last fetched order object

    // DOM refs (resolved after DOMContentLoaded)
    var modal, modalTitle, tbody, elDiscount, elTax, elTotal, btnPrint, btnPaid, btnFinish, btnDelete;

    //  Helpers
    function fmt(n) {
        return Number(n || 0).toLocaleString('fa-IR');
    }

    function esc(value) {
        return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }

    // Jalali date / time in Iran time, e.g. "۱۴۰۵/۹/۱۳" and "۱۴:۰۵"
    function faDate(d) {
        return d.toLocaleDateString('fa-IR', { timeZone: 'Asia/Tehran' });
    }
    function faTime(d) {
        return d.toLocaleTimeString('fa-IR', { timeZone: 'Asia/Tehran', hour: '2-digit', minute: '2-digit' });
    }

    function getCsrfToken() {
        var meta = document.querySelector('meta[name="x-csrf-token"]') ||
            document.querySelector('meta[name="X-CSRF-TOKEN"]');
        return meta ? meta.content : '';
    }

    // Populate modal with order data
    function populateModal(order) {
        currentOrder = order;

        // Title
        if (order.customer) {
            modalTitle.textContent = 'سفارش ' + order.customer.name + ' عزیز';
        } else if (order.table) {
            modalTitle.textContent = 'سفارش میز ' + order.table.name;
        } else {
            modalTitle.textContent = 'سفارش ' + order.id + '-' + order.unique_key;
        }

        // Items
        tbody.innerHTML = '';
        var items = order.menu_item || [];
        var itemTotal = 0;

        items.forEach(function (item, i) {
            var per = Number(item.pivot.per || 0);
            var qty = Number(item.pivot.qty || 0);
            var line = per * qty;
            itemTotal += line;

            var tr = document.createElement('tr');
            tr.innerHTML =
                '<td>' + (i + 1) + '</td>' +
                '<td>' + item.name + '</td>' +
                '<td>' + qty + '</td>' +
                '<td>' + fmt(per) + '</td>' +
                '<td>' + fmt(line) + '</td>';
            tbody.appendChild(tr);
        });

        // Totals
        var discount = Number(order.discount || 0);
        var tax = Number(order.tax || 0);
        var total = itemTotal - discount + tax;

        elDiscount.textContent = fmt(discount);
        elTax.textContent = fmt(tax);
        elTotal.textContent = fmt(total);

        // Button states based on order status
        var isPaid = order.status === 'paid';
        var isFinished = order.status === 'finish' || isPaid;

        btnPaid.disabled = isPaid;
        btnFinish.disabled = isFinished;
        btnDelete.disabled = isPaid;

        btnPaid.classList.toggle('disabled', isPaid);
        btnFinish.classList.toggle('disabled', isFinished);
        btnDelete.classList.toggle('disabled', isPaid);
    }

    // Build customer receipt HTML: the cafe's own design (invoice designer)
    // when available, otherwise the built-in receipt below.
    function buildReceipt(order) {
        if (window.InvoiceRenderer && order.invoice_layout) {
            return window.InvoiceRenderer.render(order, order.invoice_layout, order.invoice_assets, { baseUrl: window.location.origin });
        }
        return buildDefaultReceipt(order);
    }

    function buildDefaultReceipt(order) {
        var items = order.menu_item || [];
        var itemTotal = 0;

        var rows = items.map(function (item, i) {
            var per = Number(item.pivot.per || 0);
            var qty = Number(item.pivot.qty || 0);
            var line = per * qty;
            itemTotal += line;

            return '<tr>' +
                '<td style="border:1px solid #000;padding:2px 4px;">' + (i + 1) + '</td>' +
                '<td style="border:1px solid #000;padding:2px 4px;">' + esc(item.name) + '</td>' +
                '<td style="border:1px solid #000;padding:2px 4px;text-align:center;">' + qty + '</td>' +
                '<td style="border:1px solid #000;padding:2px 4px;text-align:left;">' + fmt(per) + '</td>' +
                '<td style="border:1px solid #000;padding:2px 4px;text-align:left;">' + fmt(line) + '</td>' +
                '</tr>';
        }).join('');

        var discount = Number(order.discount || 0);
        var tax = Number(order.tax || 0);
        var total = itemTotal - discount + tax;

        var now = new Date();
        var created = order.created_at ? new Date(order.created_at) : now;
        var companyName = (order.company && order.company.name) ? order.company.name : '';
        var tableName = (order.table ? order.table.name : 'بدون میز');
        var custName = (order.customer ? order.customer.name : '–');

        return '<div style="width:270px;direction:rtl;font-family:Tahoma,sans-serif;font-size:12px;">' +

            '<div style="text-align:center;border-bottom:1px dashed #000;padding-bottom:6px;margin-bottom:6px;">' +
            (companyName ? '<strong style="font-size:16px;">' + esc(companyName) + '</strong><br>' : '') +
            '<strong style="font-size:14px;">فاکتور مشتری</strong><br>' +
            'شماره سفارش : ' + esc(order.id) + '<br>' +
            'میز : ' + esc(tableName) + ' | مشتری : ' + esc(custName) + '<br>' +
            'ثبت سفارش : ' + faDate(created) + ' &nbsp; ' + faTime(created) + '<br>' +
            'چاپ : ' + faDate(now) + ' &nbsp; ' + faTime(now) +
            '</div>' +

            '<table style="width:100%;border-collapse:collapse;">' +
            '<thead>' +
            '<tr style="background:#f0f0f0;">' +
            '<th style="border:1px solid #000;padding:2px 4px;">#</th>' +
            '<th style="border:1px solid #000;padding:2px 4px;">آیتم</th>' +
            '<th style="border:1px solid #000;padding:2px 4px;">تعداد</th>' +
            '<th style="border:1px solid #000;padding:2px 4px;">قیمت</th>' +
            '<th style="border:1px solid #000;padding:2px 4px;">جمع</th>' +
            '</tr>' +
            '</thead>' +
            '<tbody>' + rows + '</tbody>' +
            '</table>' +

            '<div style="margin-top:8px;border-top:1px dashed #000;padding-top:6px;">' +
            '<div style="display:flex;justify-content:space-between;"><span>جمع اقلام :</span><span>' + fmt(itemTotal) + '</span></div>' +
            '<div style="display:flex;justify-content:space-between;"><span>تخفیف :</span><span>' + fmt(discount) + '</span></div>' +
            '<div style="display:flex;justify-content:space-between;"><span>مالیات :</span><span>' + fmt(tax) + '</span></div>' +
            '<div style="display:flex;justify-content:space-between;font-weight:bold;font-size:14px;margin-top:4px;">' +
            '<span>مبلغ کل :</span><span>' + fmt(total) + '</span>' +
            '</div>' +
            '</div>' +

            '<div style="text-align:center;margin-top:10px;font-size:11px;border-top:1px dashed #000;padding-top:6px;">' +
            'با تشکر از خرید شما' +
            '</div>' +
            '</div>';
    }

    // Print via QZ Tray
    function printOrder() {
        if (!currentOrder) return;

        btnPrint.disabled = true;
        btnPrint.textContent = 'در حال اتصال...';

        window.QZPrinter.getConnection()
            .then(function (printerName) {
                var config = qz.configs.create(printerName);
                var data = [{
                    type: 'pixel',
                    format: 'html',
                    flavor: 'plain',
                    data: buildReceipt(currentOrder),
                }];
                return qz.print(config, data);
            })
            .then(function () {
                btnPrint.textContent = 'پرینت شد ✓';
                setTimeout(function () {
                    btnPrint.disabled = false;
                    btnPrint.textContent = 'پرینت';
                }, 2000);
            })
            .catch(function (e) {
                alert('خطا در پرینت:\n' + e);
                btnPrint.disabled = false;
                btnPrint.textContent = 'پرینت';
            });
    }

    // Mark order as paid
    function paying() {
        if (!currentOrder) return;

        var id = currentOrder.id;
        var unique_key = currentOrder.unique_key;

        Swal.fire({
            title: 'آیا تمایل به تصویه فاکتور ' + unique_key + '-' + id + ' هستید .',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'تسویه !'
        }).then(function (result) {
            if (!result.isConfirmed) return;

            fetch('/api/company/orders/paying/' + id, {
                method: 'POST',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'X-CSRF-TOKEN': getCsrfToken()
                },
                body: JSON.stringify({ id: id })
            })
                .then(function (r) {
                    if (!r.ok) return r.json().then(function (d) { throw d; });
                    return r.json();
                })
                .then(function () {
                    Swal.fire({
                        position: 'top-end',
                        title: 'تسویه شد .',
                        icon: 'success',
                        showConfirmButton: false,
                        timer: 1500
                    }).then(function () {
                        location.reload();
                    });

                    // Reflect the new status locally so buttons update without a re-fetch
                    currentOrder.status = 'paid';
                    populateModal(currentOrder);
                })
                .catch(function (err) {
                    Swal.fire({
                        position: 'top-end',
                        icon: 'error',
                        title: (typeof err === 'string' ? err : (err.message || 'خطایی رخ داد')),
                        showConfirmButton: false,
                        timer: 1500
                    });
                });
        });
    }

    // Mark order as finished (ready / sent to table)
    function finishing() {
        if (!currentOrder) return;

        var id = currentOrder.id;
        var unique_key = currentOrder.unique_key;

        Swal.fire({
            title: 'فاکتور ' + unique_key + ' برای مشتری ارسال شد .',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'اتمام !'
        }).then(function (result) {
            if (!result.isConfirmed) return;

            fetch('/api/company/orders/finish/' + id, {
                method: 'POST',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'X-CSRF-TOKEN': getCsrfToken()
                }
            })
                .then(function (r) {
                    if (!r.ok) return r.json().then(function (d) { throw d; });
                    return r.json();
                })
                .then(function () {
                    Swal.fire({
                        position: 'top-end',
                        title: 'فاکتور ارسال شد .',
                        icon: 'success',
                        showConfirmButton: false,
                        timer: 1500
                    }).then(function () {
                        location.reload();
                    });

                    // Reflect new status locally
                    currentOrder.status = 'finish';
                    populateModal(currentOrder);
                })
                .catch(function (err) {
                    Swal.fire({
                        position: 'top-end',
                        icon: 'error',
                        title: (typeof err === 'string' ? err : (err.message || 'خطایی رخ داد')),
                        showConfirmButton: false,
                        timer: 1500
                    });
                });
        });
    }

    // Cancel (delete) the order
    function cancelOrder() {
        if (!currentOrder) return;

        var id = currentOrder.id;
        var unique_key = currentOrder.unique_key;

        Swal.fire({
            title: 'آیا از لغو فاکتور ' + unique_key + '-' + id + ' اطمینان دارید؟',
            input: 'text',
            inputPlaceholder: 'دلیل لغو (اختیاری)',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'لغو سفارش !',
            cancelButtonText: 'انصراف'
        }).then(function (result) {
            if (!result.isConfirmed) return;

            fetch('/api/company/orders/cancel/' + id, {
                method: 'POST',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'X-CSRF-TOKEN': getCsrfToken()
                },
                body: JSON.stringify({ reason: result.value || null })
            })
                .then(function (r) {
                    if (!r.ok) return r.json().then(function (d) { throw d; });
                    return r.json();
                })
                .then(function () {
                    Swal.fire({
                        position: 'top-end',
                        title: 'سفارش لغو شد .',
                        icon: 'success',
                        showConfirmButton: false,
                        timer: 1500
                    }).then(function () {
                        location.reload();
                    });
                })
                .catch(function (err) {
                    Swal.fire({
                        position: 'top-end',
                        icon: 'error',
                        title: (typeof err === 'string' ? err : (err.message || 'خطایی رخ داد')),
                        showConfirmButton: false,
                        timer: 1500
                    });
                });
        });
    }

    // Fetch order and open modal
    function openOrderModal(orderId) {
        fetch('/api/company/orders/' + orderId, {
            credentials: 'include',
            headers: {
                'Accept': 'application/json',
                'X-Requested-With': 'XMLHttpRequest',
                'X-CSRF-TOKEN': getCsrfToken()
            }
        })
            .then(function (r) {
                if (r.status === 401) throw new Error('خطای احراز هویت');
                if (!r.ok) throw new Error('خطا در دریافت اطلاعات سفارش');
                return r.json();
            })
            .then(function (order) {
                populateModal(order);
                bootstrap.Modal.getOrCreateInstance(modal).show();
            })
            .catch(function (e) {
                alert(e.message || e);
            });
    }

    // Boot
    document.addEventListener('DOMContentLoaded', function () {

        // Resolve DOM refs
        modal = document.getElementById('view_order_modal');
        modalTitle = document.getElementById('view_order_modal_label');
        tbody = modal.querySelector('tbody.items');
        elDiscount = document.getElementById('discount');
        elTax = document.getElementById('tax');
        elTotal = document.getElementById('total_all');
        btnPrint = document.getElementById('print');
        btnPaid = document.getElementById('paid');
        btnFinish = document.getElementById('finish');
        btnDelete = document.getElementById('delete');

        // Open modal on view button click
        document.addEventListener('click', function (e) {
            var btn = e.target.closest('.view-btn');
            if (!btn) return;
            openOrderModal(btn.dataset.id, btn.dataset.key);
        });

        // Button handlers
        btnPrint.addEventListener('click', printOrder);
        btnPaid.addEventListener('click', paying);
        btnFinish.addEventListener('click', finishing);
        btnDelete.addEventListener('click', cancelOrder);
    });

}());
