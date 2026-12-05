{{-- Add / edit employee. One modal for both: the script fills it for editing. --}}
@php
    $editingId = old('_employee_id');
@endphp
<div class="modal fade mp-modal" id="employee-modal" tabindex="-1" aria-labelledby="employee-modal-title" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered modal-lg modal-dialog-scrollable">
        <form class="modal-content" method="post" id="employee-form"
              action="{{ $editingId ? route('company.employee.update', $editingId) : route('company.employee.store') }}"
              data-store-url="{{ route('company.employee.store') }}"
              data-update-url="{{ route('company.employee.update', '__ID__') }}">
            @csrf
            <input type="hidden" name="_method" value="PUT" id="employee-method" @unless ($editingId) disabled @endunless>
            <input type="hidden" name="_employee_id" id="employee-id" value="{{ $editingId }}">

            <div class="modal-header">
                <div>
                    <h5 class="modal-title" id="employee-modal-title">{{ $editingId ? 'ویرایش پرسنل' : 'افزودن پرسنل' }}</h5>
                    <small class="text-muted" id="employee-modal-hint">{{ $editingId ? '' : 'ایمیل و رمز ورود بعد از ذخیره ساخته و نمایش داده می‌شود.' }}</small>
                </div>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="بستن"></button>
            </div>

            <div class="modal-body">
                @if ($errors->any())
                    <div class="mp-alert mp-alert--error mb-3"><i class="ri-error-warning-line"></i><span>چند مورد نیاز به اصلاح دارد.</span></div>
                @endif

                <h6 class="mp-form-section">اطلاعات اصلی</h6>
                <div class="row g-3">
                    <div class="col-md-6">
                        <label class="mp-label" for="ef-name">نام <span class="text-danger">*</span></label>
                        <input class="form-control mp-input @error('name') is-invalid @enderror" id="ef-name" name="name" value="{{ old('name') }}" required maxlength="60">
                        @error('name')<div class="invalid-feedback">{{ $message }}</div>@enderror
                    </div>
                    <div class="col-md-6">
                        <label class="mp-label" for="ef-family">نام خانوادگی <span class="text-danger">*</span></label>
                        <input class="form-control mp-input @error('family') is-invalid @enderror" id="ef-family" name="family" value="{{ old('family') }}" required maxlength="60">
                        @error('family')<div class="invalid-feedback">{{ $message }}</div>@enderror
                    </div>
                    <div class="col-md-6">
                        <label class="mp-label" for="ef-position">سمت <span class="text-danger">*</span></label>
                        <select class="form-select mp-input @error('position') is-invalid @enderror" id="ef-position" name="position" required>
                            @foreach (\App\Models\User::STAFF_POSITIONS as $key => $label)
                                <option value="{{ $key }}" @selected(old('position') === $key)>{{ $label }}</option>
                            @endforeach
                        </select>
                        @error('position')<div class="invalid-feedback">{{ $message }}</div>@enderror
                    </div>
                    <div class="col-md-6">
                        <label class="mp-label" for="ef-work_status">نوع همکاری <span class="text-danger">*</span></label>
                        <select class="form-select mp-input @error('work_status') is-invalid @enderror" id="ef-work_status" name="work_status" required>
                            @foreach (\App\Models\User::WORK_STATUSES as $key => $label)
                                @continue($key === 'dismissal')
                                <option value="{{ $key }}" @selected(old('work_status', 'contract') === $key)>{{ $label }}</option>
                            @endforeach
                        </select>
                        @error('work_status')<div class="invalid-feedback">{{ $message }}</div>@enderror
                    </div>
                    <div class="col-md-6">
                        <label class="mp-label" for="ef-national_id">کد ملی <span class="text-danger">*</span></label>
                        <input class="form-control mp-input @error('national_id') is-invalid @enderror" id="ef-national_id" name="national_id" value="{{ old('national_id') }}" required inputmode="numeric" maxlength="10" dir="ltr">
                        @error('national_id')<div class="invalid-feedback">{{ $message }}</div>@enderror
                    </div>
                    <div class="col-md-6">
                        <label class="mp-label" for="ef-phone_number">موبایل <small class="text-muted">(رمز ورود پیامک می‌شود)</small></label>
                        <input class="form-control mp-input @error('phone_number') is-invalid @enderror" id="ef-phone_number" name="phone_number" value="{{ old('phone_number') }}" inputmode="tel" maxlength="11" placeholder="09121234567" dir="ltr">
                        @error('phone_number')<div class="invalid-feedback">{{ $message }}</div>@enderror
                    </div>
                </div>

                <details class="mp-more" @if ($errors->hasAny(['age', 'state', 'city', 'address', 'telegram_phone', 'telegram_id', 'static_ip'])) open @endif>
                    <summary><i class="ri-arrow-down-s-line"></i> اطلاعات تکمیلی <small class="text-muted">(اختیاری)</small></summary>
                    <div class="row g-3 pt-2">
                        <div class="col-md-4">
                            <label class="mp-label" for="ef-age">سن</label>
                            <input class="form-control mp-input @error('age') is-invalid @enderror" id="ef-age" name="age" value="{{ old('age') }}" inputmode="numeric" maxlength="2" dir="ltr">
                            @error('age')<div class="invalid-feedback">{{ $message }}</div>@enderror
                        </div>
                        <div class="col-md-4">
                            <label class="mp-label" for="ef-state">استان</label>
                            <input class="form-control mp-input @error('state') is-invalid @enderror" id="ef-state" name="state" value="{{ old('state') }}">
                            @error('state')<div class="invalid-feedback">{{ $message }}</div>@enderror
                        </div>
                        <div class="col-md-4">
                            <label class="mp-label" for="ef-city">شهر</label>
                            <input class="form-control mp-input @error('city') is-invalid @enderror" id="ef-city" name="city" value="{{ old('city') }}">
                            @error('city')<div class="invalid-feedback">{{ $message }}</div>@enderror
                        </div>
                        <div class="col-12">
                            <label class="mp-label" for="ef-address">آدرس</label>
                            <input class="form-control mp-input @error('address') is-invalid @enderror" id="ef-address" name="address" value="{{ old('address') }}">
                            @error('address')<div class="invalid-feedback">{{ $message }}</div>@enderror
                        </div>
                        <div class="col-md-4">
                            <label class="mp-label" for="ef-telegram_phone">شماره تلگرام</label>
                            <input class="form-control mp-input @error('telegram_phone') is-invalid @enderror" id="ef-telegram_phone" name="telegram_phone" value="{{ old('telegram_phone') }}" dir="ltr">
                            @error('telegram_phone')<div class="invalid-feedback">{{ $message }}</div>@enderror
                        </div>
                        <div class="col-md-4">
                            <label class="mp-label" for="ef-telegram_id">آیدی تلگرام</label>
                            <input class="form-control mp-input @error('telegram_id') is-invalid @enderror" id="ef-telegram_id" name="telegram_id" value="{{ old('telegram_id') }}" dir="ltr">
                            @error('telegram_id')<div class="invalid-feedback">{{ $message }}</div>@enderror
                        </div>
                        <div class="col-md-4">
                            <label class="mp-label" for="ef-static_ip">آی‌پی ورود</label>
                            <input class="form-control mp-input @error('static_ip') is-invalid @enderror" id="ef-static_ip" name="static_ip" value="{{ old('static_ip') }}" dir="ltr" placeholder="مثلاً 192.168.1.10">
                            @error('static_ip')<div class="invalid-feedback">{{ $message }}</div>@enderror
                        </div>
                    </div>
                </details>
            </div>

            <div class="modal-footer">
                <button type="button" class="mp-btn mp-btn--ghost" data-bs-dismiss="modal">انصراف</button>
                <button type="submit" class="mp-btn mp-btn--primary" id="employee-submit"><i class="ri-save-3-line"></i> <span>{{ $editingId ? 'ذخیره تغییرات' : 'افزودن' }}</span></button>
            </div>
        </form>
    </div>
</div>

<script>
document.addEventListener('DOMContentLoaded', function () {
    const modalEl = document.getElementById('employee-modal');
    const modal = bootstrap.Modal.getOrCreateInstance(modalEl);
    const form = document.getElementById('employee-form');
    const method = document.getElementById('employee-method');
    const idInput = document.getElementById('employee-id');
    const fields = ['name', 'family', 'position', 'work_status', 'national_id', 'phone_number', 'age', 'state', 'city', 'address', 'telegram_phone', 'telegram_id', 'static_ip'];

    function clearErrors() {
        form.querySelectorAll('.is-invalid').forEach(el => el.classList.remove('is-invalid'));
        form.querySelectorAll('.invalid-feedback, .modal-body > .mp-alert').forEach(el => el.remove());
    }

    function open(employee) {
        clearErrors();
        const editing = !!employee;
        form.reset();
        fields.forEach(f => {
            const el = form.elements[f];
            if (!el) return;
            el.value = editing ? (employee[f] ?? '') : (f === 'work_status' ? 'contract' : (f === 'position' ? el.options[0].value : ''));
        });
        const status = form.elements.work_status;
        if (!status.value) status.value = 'contract'; // employee with no status recorded yet

        form.action = editing ? form.dataset.updateUrl.replace('__ID__', employee.id) : form.dataset.storeUrl;
        method.disabled = !editing;
        idInput.value = editing ? employee.id : '';
        document.getElementById('employee-modal-title').textContent = editing ? 'ویرایش ' + [employee.name, employee.family].filter(Boolean).join(' ') : 'افزودن پرسنل';
        document.getElementById('employee-modal-hint').textContent = editing ? '' : 'ایمیل و رمز ورود بعد از ذخیره ساخته و نمایش داده می‌شود.';
        document.querySelector('#employee-submit span').textContent = editing ? 'ذخیره تغییرات' : 'افزودن';
        modal.show();
    }

    document.querySelectorAll('[data-employee-new]').forEach(b => b.addEventListener('click', () => open(null)));
    document.querySelectorAll('[data-employee-edit]').forEach(b => b.addEventListener('click', () => open(JSON.parse(b.dataset.employeeEdit))));
    modalEl.addEventListener('shown.bs.modal', () => form.elements.name.focus());
    form.addEventListener('submit', () => { document.getElementById('employee-submit').disabled = true; });

    @if ($errors->any())
        modal.show(); // came back with validation errors: keep the form and its values open
    @endif
});
</script>
