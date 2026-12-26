<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Email verification code
    |--------------------------------------------------------------------------
    |
    | Everything about the code that is mailed on registration: how long it
    | is, how long it lives, how many wrong tries it survives, and how often
    | a new one may be requested.
    |
    */

    'length' => (int) env('EMAIL_VERIFICATION_CODE_LENGTH', 6),

    'expiry_minutes' => (int) env('EMAIL_VERIFICATION_EXPIRY_MINUTES', 10),

    'max_attempts' => (int) env('EMAIL_VERIFICATION_MAX_ATTEMPTS', 5),

    'resend_cooldown_seconds' => (int) env('EMAIL_VERIFICATION_RESEND_COOLDOWN', 60),

    'max_resends_per_hour' => (int) env('EMAIL_VERIFICATION_MAX_RESENDS_PER_HOUR', 5),

    'max_verifies_per_hour' => (int) env('EMAIL_VERIFICATION_MAX_VERIFIES_PER_HOUR', 15),

];
