let ordersItem = [];
let menus = [];

// Escape text before putting it into HTML (item names, notes, customer data).
const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const toast = (icon, title) => Swal.fire({
    position: "bottom-start",
    icon: icon,
    title: title,
    showConfirmButton: false,
    timer: 2000
});

const errorMessage = (xhr, fallback) => {
    const json = xhr && xhr.responseJSON;
    if (json && json.errors) {
        const first = Object.values(json.errors)[0];
        if (first && first[0]) return first[0];
    }
    return (json && json.message) || fallback || 'خطا در ارتباط با سرور.';
};

// Bring the order modal back to a clean "new order" state.
const resetOrderForm = () => {
    ordersItem = [];
    $('#customer_name').val('').prop('disabled', false);
    $('#customer_phone').val('').prop('disabled', false);
    $('#subscription_code').val('');
    $('#send_btn').text('ثبت');
};

// Look up a customer by subscription code (debounced: one request after typing stops).
let subscriptionCodeTimer = null;
const handler_subscription_code = (subscription_code_value) => {
    clearTimeout(subscriptionCodeTimer);
    if (!(subscription_code_value > 0)) {
        return;
    }
    subscriptionCodeTimer = setTimeout(() => {
        $.ajax({
            url: '/order_recipient/subscription_code',
            method: 'post',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'X-CSRF-Token': $('meta[name="X-CSRF-TOKEN"]').attr('content')
            },
            data: JSON.stringify({
                subscription_code_value: subscription_code_value,
            }),
            success: function (response) {
                $('#customer_name').val(response.name);
                if (response.phone) {
                    $('#customer_phone').val(response.phone);
                }
            },
            error: function (xhr) {
                toast('error', errorMessage(xhr));
            }
        });
    }, 400);
}
const tableSelect = (data) => {
    const tableId = data.getAttribute('table-id');
    resetOrderForm();
    $('#order_register_label ').text('سفارشات '+(data.getAttribute('data-title') || data.innerText));
    $('#send_btn ').attr('onclick', tableId ? "send(" + Number(tableId) + ")" : "send(null)");
    ordersref();
    $('#order_register').modal('show');
}
const initTableSelector = (tables) => {
    $('#customer_name').val('')
    $('#customer_phone').val('')
    $('#tables').html(`<div class="col-md-12 py-3 ">
                <button class="ot-no-table w-100" data-title="بدون میز" onclick="tableSelect(this)">بدون میز</button>
            </div>`);
    tables.map((item)=>{
        if (item.orders !== null && item.orders.length > 0) {
            // اگر سفارش وجود دارد و وضعیت سفارش "registration" است
            if (item.orders[0].status === "registration") {
                $('#tables').append(`
                        <div class="col-6 col-md-4 col-xl-3">
                            <button class="ot-table ot-table--busy w-100" table-id='${item.id}' onclick="edit(this.getAttribute('table-id'))">
                                <span class="ot-table__name">میز ${esc(item.name)}</span>
                                <span class="ot-table__status">سفارش ثبت‌شده</span>
                            </button>
                        </div>
                    `);
            }
            else if (item.orders[0].status === "edit") {
                $('#tables').append(`
                        <div class="col-6 col-md-4 col-xl-3">
                            <button class="ot-table ot-table--edited w-100" table-id='${item.id}' onclick="edit(this.getAttribute('table-id'))">
                                <span class="ot-table__name">میز ${esc(item.name)}</span>
                                <span class="ot-table__status">ویرایش‌شده</span>
                            </button>
                        </div>
                    `);
            }
        } else {
            // اگر سفارش وجود ندارد
            $('#tables').append(`
        <div class="col-6 col-md-4 col-xl-3">
            <button class="ot-table ot-table--free w-100" table-id='${item.id}' data-title="میز ${esc(item.name)}" onclick="tableSelect(this)">
                <span class="ot-table__name">میز ${esc(item.name)}</span>
                <span class="ot-table__status">آزاد</span>
            </button>
        </div>
    `);
        }

    })
}
const initMenus = (menus) => {
    $('#menus').html('');
    menus.map((item,i)=>{
        $('#menus').append(`<button type="button" class="ot-tab" onclick="initMenusItem(${i})">${esc(item.name)}</button>`);
    });
    if (menus.length > 0) {
        initMenusItem(0);
    } else {
        $('#menu_items').html('');
    }
}
const initMenusItem = (index) => {
    $('#menu_items').html('');
    $('#menus .ot-tab').removeClass('active').eq(index).addClass('active');
    menus[index].menu_item.map((item)=>{
        $('#menu_items').append(`<button type="button" class="ot-item w-100" onclick="addItemToOrder(${Number(item.id)})">
            <span class="ot-item__name">${esc(item.name)}</span>
            ${item.description ? `<span class="ot-item__desc">${esc(item.description.slice(0,25))}</span>` : ''}
            ${item.price ? `<span class="ot-item__price">${Number(item.price).toLocaleString('fa-IR')} تومان</span>` : ''}
        </button>`);
    });
}
const findMenuItemName = (id) => {
    for (const menu of menus) {
        const found = (menu.menu_item || []).find((item) => item.id == id);
        if (found) return found.name;
    }
    return '';
};
const addItemToOrder = (id, name = findMenuItemName(id)) => {
    if(!!ordersItem.filter((item)=>{
        return item.id == id ;
    })[0]){
        ordersItem.map((item)=>{
            if (item.id == id){
                item.qty += 1
            }
        });
    }
    else{
        ordersItem.push({id : id ,name:name,description:'',qty:1})
    }

    ordersref();
}
const ordersref = () => {
    $('#order_items').html('');
    if (ordersItem.length === 0) {
        $('#order_items').html(`<div class="ot-cart__empty">هنوز آیتمی انتخاب نشده.<br><small>از لیست کنار، آیتم‌ها را اضافه کنید.</small></div>`);
    }
    ordersItem.map((item)=>{
        $('#order_items').append(  `<div class="row ot-cart-row align-items-center">
                    <span class="name col-4">${esc(item.name)}</span>
                    <span class="col-4 p-2"><input type="text" placeholder="توضیحات" oninput="addDescription(this.value,${item.id})" class="ot-cart-note w-100" value="${esc(item.description)}" ></span>
                    <span class="qty col-4 d-flex ot-qty">
                        <button type="button" class="ot-qty__btn" onclick="qtyMinus(${item.id})">-</button>
                        <input class="ot-qty__input" type="number" min="1" id="qty_${item.id}" value="${item.qty}" onchange="setQty(${item.id}, this.value)">
                        <button type="button" class="ot-qty__btn" onclick="qtyPlus(${item.id})">+</button>
                    </span>
                </div>`);
    })
}
const addDescription = (des,id) => {
    ordersItem.map((item)=>{
        if (item.id == id){
            item.description = des;
        }
    });
}
const setQty = (id, value) => {
    const qty = parseInt(value, 10);
    ordersItem.map((item) => {
        if (item.id == id) {
            item.qty = qty > 0 ? qty : 1;
        }
    });
    ordersref();
}
const qtyPlus = (id) => {
    ordersItem.map((item)=>{
        if (item.id == id){
            item.qty += 1
        }
    });
    ordersref();
}
const qtyMinus = (id) => {
    ordersItem.map((item,i)=>{
        if (item.id == id){
            if (item.qty >1){
                item.qty -= 1
            }
            else{
                ordersItem.splice(i,1);
            }
        }
    });
    ordersref()
}
const initPage = async () => {
    try {
        let response = await fetch('/order_recipient/indexData', { headers: { 'Accept': 'application/json' } });
        if (!response.ok) throw new Error(response.status);
        let responseJson = await response.json();
        menus = responseJson.menus || [];
        initTableSelector(responseJson.tables || []);
        initMenus(menus);
    } catch (e) {
        toast('error', 'دریافت اطلاعات میزها و منو ناموفق بود. صفحه را دوباره بارگذاری کنید.');
    }
}
document.addEventListener('DOMContentLoaded',initPage)
const send = async (table_id) => {



    if ($('#customer_name').val() === null || $('#customer_name').val() == ''){
        Swal.fire({
            position: "bottom-start",
            icon: "error",
            title: "نام مشتری را وارد کنید .",
            showConfirmButton: false,
            timer: 1500
        });
    }
    else if($('#customer_phone').val() === null || $('#customer_phone').val() == ''){
        Swal.fire({
            position: "bottom-start",
            icon: "error",
            title: "شماره مشتری را وارد کنید .",
            showConfirmButton: false,
            timer: 1500
        });
    }
    else if(ordersItem.length === 0 ){
        Swal.fire({
            position: "bottom-start",
            icon: "error",
            title: "سفارش مشتری را وارد کنید .",
            showConfirmButton: false,
            timer: 1500
        });
    }
    else {
        // Modal stays open under the loader; it closes only after a successful save.
        $("#loader").css('display', 'flex');

        $.ajax({
            url: '/order_recipient',
            method: 'post',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'X-CSRF-Token': $('meta[name="X-CSRF-TOKEN"]').attr('content')
            },
            data: JSON.stringify({
                customer_phone: $('#customer_phone').val(),
                customer_name: $('#customer_name').val(),
                tableSelected: table_id,
                ordersItem: ordersItem,
            }),
            success: function (response) {
                $("#loader").css('display', 'none');
                $('#order_register').modal('hide');
                resetOrderForm();
                initPage();
                ordersref();
                toast('success', response.message);
            },
            error: function (xhr) {
                // Keep what was typed so the order taker can fix it and retry.
                $("#loader").css('display', 'none');
                toast('error', errorMessage(xhr));
            }
        });

    }




}
const edit = async (id) => {
    $.ajax({
        url: '/order_recipient/'+id,
        method: 'get',
        headers:{
            'Content-Type' : 'application/json',
            'Accept' : 'application/json',
        },
        success: function(response)
        {
            ordersItem = [];
            response.menu_item.map((item)=>{
                // console.log(item)
                ordersItem.push({
                    id:item.id,
                    name:item.name,
                    qty:item.pivot.qty,
                    description:item.pivot.description
                })
            });
            // Orders may have no customer; don't crash on a null customer.
            const customer = response.customer || {};
            $('#customer_name').val(customer.name || '').prop('disabled', true);
            $('#customer_phone').val(customer.phone || '').prop('disabled', true);
            $('#subscription_code').val('');

            const orderKey = response.id + '-' + response.unique_key;
            $('#order_register_label ').text('ویرایش سفارشات ' + orderKey);
            $('#send_btn ').attr('onclick', "update('" + encodeURIComponent(orderKey) + "')").text("بروزرسانی");
            $('#order_register').modal('show');
            ordersref()
        },

        error: function(xhr) {
            toast('error', errorMessage(xhr, 'دریافت سفارش این میز ناموفق بود.'));
            initPage();
        }
    });
}
const update = (url) => {
    if (ordersItem.length === 0) {
        toast('error', 'سفارش مشتری را وارد کنید .');
    }
    else {
        // Modal stays open under the loader; it closes only after a successful save.
        $("#loader").css('display', 'flex');

        $.ajax({
            url: '/order_recipient/update/'+url,
            method: 'post',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'X-CSRF-Token': $('meta[name="X-CSRF-TOKEN"]').attr('content')
            },
            data: JSON.stringify({
                ordersItem: ordersItem,
            }),
            success: function (response) {
                $("#loader").css('display', 'none');
                $('#order_register').modal('hide');
                resetOrderForm();
                initPage();
                ordersref();
                toast('success', response.message);
            },
            error: function (xhr) {
                // Keep what was typed so the order taker can fix it and retry.
                $("#loader").css('display', 'none');
                toast('error', errorMessage(xhr));
            }
        });

    }
}
