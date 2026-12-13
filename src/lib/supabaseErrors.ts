import type { AuthError } from "@supabase/supabase-js";

const errorMessages: Record<string, string> = {
  invalid_credentials: "ایمیل یا رمز عبور اشتباه است.",
  email_not_confirmed: "ایمیل شما هنوز تأیید نشده است.",
  validation_failed: "اطلاعات واردشده معتبر نیست.",
  over_request_rate_limit:
    "تعداد درخواست‌ها بیش از حد مجاز است. کمی بعد تلاش کنید.",
    
};

export function getErrorMessage(error: AuthError): string {
  return (
    errorMessages[error.code ?? ""] ?? "خطایی رخ داد. لطفاً دوباره تلاش کنید."
  );
}
