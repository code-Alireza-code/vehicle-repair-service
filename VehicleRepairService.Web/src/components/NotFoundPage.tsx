import { Link, useRouter } from "@tanstack/react-router";

export function NotFoundPage() {
  const router = useRouter();

  return (
    <main
      dir="rtl"
      className="flex min-h-svh items-center justify-center px-4 py-12"
    >
      <div className="flex w-full max-w-2xl flex-col items-center text-center">
        <img
          src="/404-illustration.png"
          alt="خودرو در مسیر اشتباه"
          className="mb-6 w-full max-w-lg object-contain"
        />

        <span className="text-6xl font-bold tracking-tight text-primary">
          404
        </span>

        <h1 className="mt-4 text-2xl font-bold tracking-tight">
          صفحه مورد نظر پیدا نشد!
        </h1>

        <p className="mt-3 max-w-md text-sm leading-7 text-muted-foreground">
          متأسفانه صفحه‌ای که به دنبال آن هستید وجود ندارد یا ممکن است آدرس آن
          تغییر کرده باشد.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => router.history.back()}
            className="inline-flex h-10 items-center justify-center rounded-md border border-input bg-background px-6 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            بازگشت به صفحه قبل
          </button>

          <Link
            to="/"
            replace
            className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            بازگشت به صفحه اصلی
          </Link>
        </div>
      </div>
    </main>
  );
}
