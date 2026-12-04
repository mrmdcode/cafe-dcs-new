let ordersItem = [];

const handler_subscription_code = (subscription_code_value) => {
    console.log(subscription_code_value)
    if (subscription_code_value >0 && subscription_code_value != ''){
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

            },
            error: function (xhr, status, error) {
                console.log(xhr.responseJSON.message)
                Swal.fire({
                    position: "bottom-start",
                    icon: "error",
                    title: xhr.responseJSON.message,
                    showConfirmButton: false,
                    timer: 1500
                });
            }
        });
    }
}
const tableSelect = (data) => {
    console.log(data.getAttribute('table-id'))

    $('#order_register_label ').text('سفارشات '+(data.getAttribute('data-title') || data.innerText));
    $('#send_btn ').attr('onclick',"send("+data.getAttribute('table-id')+")");
    ordersref();
    $('#order_register').modal('show');
}
const initTableSelector = (tables) => {
    $('#customer_name').val('')
    $('#customer_phone').val('')
    $('#tables').html(`<div class="col-md-12 py-3 ">
                <button class="ot-no-table w-100" >بدون میز</button>
            </div>`);
    tables.map((item)=>{
        console.log(item)
        if (item.orders !== null && item.orders.length > 0) {
            // اگر سفارش وجود دارد و وضعیت سفارش "registration" است
            if (item.orders[0].status === "registration") {
                $('#tables').append(`
                        <div class="col-6 col-md-4 col-xl-3">
                            <button class="ot-table ot-table--busy w-100" table-id='${item.id}' onclick="edit(this.getAttribute('table-id'))">
                                <span class="ot-table__name">میز ${item.name}</span>
                                <span class="ot-table__status">سفارش ثبت‌شده</span>
                            </button>
                        </div>
                    `);
            }
            else if (item.orders[0].status === "edit") {
                $('#tables').append(`
                        <div class="col-6 col-md-4 col-xl-3">
                            <button class="ot-table ot-table--edited w-100" table-id='${item.id}' onclick="edit(this.getAttribute('table-id'))">
                                <span class="ot-table__name">میز ${item.name}</span>
                                <span class="ot-table__status">ویرایش‌شده</span>
                            </button>
                        </div>
                    `);
            }
        } else {
            // اگر سفارش وجود ندارد
            $('#tables').append(`
        <div class="col-6 col-md-4 col-xl-3">
            <button class="ot-table ot-table--free w-100" table-id='${item.id}' data-title="میز ${item.name}" onclick="tableSelect(this)">
                <span class="ot-table__name">میز ${item.name}</span>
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
        $('#menus').append(`<button type="button" class="ot-tab" onclick="initMenusItem(${i})">${item.name}</button>`);
    });
    initMenusItem(0);
}
const initMenusItem = (index) => {
    console.log(index)
    $('#menu_items').html('');
    $('#menus .ot-tab').removeClass('active').eq(index).addClass('active');
    menus[index].menu_item.map((item)=>{
        $('#menu_items').append(`<button type="button" class="ot-item w-100" onclick="addItemToOrder(${item.id},'${item.name}')">
            <span class="ot-item__name">${item.name}</span>
            ${item.description ? `<span class="ot-item__desc">${item.description.slice(0,25)}</span>` : ''}
            ${item.price ? `<span class="ot-item__price">${Number(item.price).toLocaleString('fa-IR')} تومان</span>` : ''}
        </button>`);
    });
}
const addItemToOrder = (id,name) => {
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
                    <span class="name col-4">${item.name}</span>
                    <span class="col-4 p-2"><input type="text" placeholder="توضیحات" onkeyup="addDescription(this.value,${item.id})" class="ot-cart-note w-100" value="${item.description}" ></span>
                    <span class="qty col-4 d-flex ot-qty">
                        <button type="button" class="ot-qty__btn" onclick="qtyMinus(${item.id})">-</button>
                        <input class="ot-qty__input" type="number" id="qty_${item.id}" value="${item.qty}">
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
    console.log(ordersItem)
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
    let response = await fetch('/order_recipient/indexData')
    let responseJson = await response.json();
    console.log(responseJson)
    let tables = await responseJson.tables;
    let menu =await responseJson.menus;
    menus = menu;
    await initTableSelector(tables)
    await initMenus(menu);
}
document.addEventListener('DOMContentLoaded',initPage)
const send = async (table_id) => {

    console.log($('#customer_name').val(), $('#customer_phone').val() , table_id , ordersItem , $('meta[name="X-CSRF-TOKEN"]').attr('content'))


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
    else if(ordersItem === [] ){
        Swal.fire({
            position: "bottom-start",
            icon: "error",
            title: "سفارش مشتری را وارد کنید .",
            showConfirmButton: false,
            timer: 1500
        });
    }
    else {
        $("#loader").css('display', 'flex');
        $('#order_register').modal('hide');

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
                console.log(response)
                $("#loader").css('display', 'none');
                //after send
                $('#customer_name').val('')
                $('#customer_phone').val('')
                ordersItem = [];
                initPage();
                ordersref();
                Swal.fire({
                    position: "bottom-start",
                    icon: "success",
                    title: response.message,
                    showConfirmButton: false,
                    timer: 1500
                });
            },
            error: function (xhr, status, error) {

                $("#loader").css('display', 'none');
                //after send
                $('#customer_name').val('')
                $('#customer_phone').val('')
                ordersItem = [];
                initPage();
                ordersref();
                Swal.fire({
                    position: "bottom-start",
                    icon: "error",
                    title: xhr.responseJSON.message,
                    showConfirmButton: false,
                    timer: 1500
                });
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
            console.log(response)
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
            $('#customer_name').val(response.customer.name).attr('disabled','disabled');
            $('#customer_phone').val(response.customer.phone).attr('disabled','disabled');


            $('#order_register_label ').text('ویرایش سفارشات '+response.id+'-'+response.unique_key);
            $('#send_btn ').attr('onclick',"update('"+response.id+'-'+response.unique_key+"'),this.getAttribute('table-id')").text("بروزرسانی");
            $('#order_register').modal('show');
            ordersref()
        },

        error: function(xhr, status, error) {
            // Handle errors here
            console.error(status, error);
        }
    });
}
const update = (url,table_id) => {
    console.log($('#customer_name').val(), $('#customer_phone').val() , table_id , ordersItem , $('meta[name="X-CSRF-TOKEN"]').attr('content'))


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
    else if(ordersItem === [] ){
        Swal.fire({
            position: "bottom-start",
            icon: "error",
            title: "سفارش مشتری را وارد کنید .",
            showConfirmButton: false,
            timer: 1500
        });
    }
    else {
        $("#loader").css('display', 'flex');
        $('#order_register').modal('hide');

        $.ajax({
            url: '/order_recipient/update/'+url,
            method: 'post',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'X-CSRF-Token': $('meta[name="X-CSRF-TOKEN"]').attr('content')
            },
            data: JSON.stringify({
                // customer_phone: $('#customer_phone').val(),
                // customer_name: $('#customer_name').val(),
                tableSelected: table_id,
                ordersItem: ordersItem,
            }),
            success: function (response) {
                console.log(response)
                $("#loader").css('display', 'none');
                //after send
                $('#customer_name').val('')
                $('#customer_phone').val('')
                ordersItem = [];
                initPage();
                ordersref();
                Swal.fire({
                    position: "bottom-start",
                    icon: "success",
                    title: response.message,
                    showConfirmButton: false,
                    timer: 1500
                });
            },
            error: function (xhr, status, error) {
                console.log(xhr.responseJSON.message)
                $("#loader").css('display', 'none');
                //after send
                $('#customer_name').val('')
                $('#customer_phone').val('')
                ordersItem = [];
                initPage();
                ordersref();
                Swal.fire({
                    position: "bottom-start",
                    icon: "error",
                    title: xhr.responseJSON.message,
                    showConfirmButton: false,
                    timer: 1500
                });
            }
        });

    }
}
