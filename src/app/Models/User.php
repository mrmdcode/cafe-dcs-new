<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;
use Spatie\Permission\Traits\HasRoles;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable,softDeletes,HasRoles;

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'name',
        'email',
        'password',
        'family',
        'age',
        'state',
        'address',
        'city',
        'company_id',
        'phone_number',
        'national_id',
        'telegram_phone',
        'telegram_id',
        'static_ip',
        'work_status',
        'position'
    ];


    /** Staff positions a cafe manager can hire (the manager account itself is created by the admin). */
    public const STAFF_POSITIONS = [
        'cashier'         => 'صندوقدار',
        'order_recipient' => 'سفارش‌گیرنده',
        'preparation'     => 'آشپز / باریستا',
        'waiter'          => 'گارسون',
    ];

    public const WORK_STATUSES = [
        'permanent_employment' => 'استخدام دائم',
        'temporary_employment' => 'استخدام موقت',
        'contract'             => 'قراردادی',
        'contractor'           => 'پیمانکار',
        'suspension'           => 'معلق',
        'dismissal'            => 'اخراج',
    ];

    /** Work statuses that may not sign in. */
    public const BLOCKED_WORK_STATUSES = ['suspension', 'dismissal'];

    public function isBlocked(): bool
    {
        return in_array(trim((string) $this->work_status), self::BLOCKED_WORK_STATUSES, true);
    }

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var array<int, string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'email_verified_at' => 'datetime',
    ];

    public function company()
    {
        return $this->belongsTo(Company::class);
    }

    public function order_action()
    {
        return $this->hasMany(Order::class);
    }

}

