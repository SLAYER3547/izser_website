const GOOGLE_PLAY_URL =
  "https://play.google.com/store/apps/details?id=com.izser.app&pcampaignid=web_share";

const APP_STORE_URL =
  "https://apps.apple.com/tr/app/izser/id6808548100?l=tr";

type AppStoreButtonsProps = {
  compact?: boolean;
  className?: string;
};

export function AppStoreButtons({
  compact = false,
  className = "",
}: AppStoreButtonsProps) {
  return (
    <div
      className={`flex flex-col gap-3 sm:flex-row ${className}`.trim()}
    >
      <StoreLink
        href={GOOGLE_PLAY_URL}
        ariaLabel="izser'i Google Play'den indir"
        eyebrow="HEMEN İNDİR"
        label="Google Play"
        compact={compact}
        icon={<GooglePlayIcon />}
      />

      <StoreLink
        href={APP_STORE_URL}
        ariaLabel="izser'i App Store'dan indir"
        eyebrow="APP STORE'DAN"
        label="İndir"
        compact={compact}
        icon={<AppleIcon />}
      />
    </div>
  );
}

function StoreLink({
  href,
  ariaLabel,
  eyebrow,
  label,
  compact,
  icon,
}: {
  href: string;
  ariaLabel: string;
  eyebrow: string;
  label: string;
  compact: boolean;
  icon: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      className={`group inline-flex items-center gap-3 rounded-[14px] border border-[#343434] bg-[#0a0a0a] text-white shadow-[0_12px_35px_rgba(0,0,0,0.24)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#505050] hover:bg-[#111111] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white ${
        compact
          ? "min-h-12 px-4 py-2.5"
          : "min-h-[58px] min-w-[180px] px-4 py-3"
      }`}
    >
      <span
        className={`flex shrink-0 items-center justify-center ${
          compact
            ? "h-7 w-7"
            : "h-8 w-8"
        }`}
      >
        {icon}
      </span>

      <span className="text-left">
        <span className="block text-[7px] leading-none font-bold tracking-[0.12em] text-[#7f8388] transition-colors group-hover:text-[#aeb1b5]">
          {eyebrow}
        </span>

        <span
          className={`mt-1 block leading-none font-black tracking-[-0.02em] text-white ${
            compact
              ? "text-[12px]"
              : "text-[15px]"
          }`}
        >
          {label}
        </span>
      </span>

      <span className="ml-auto text-[15px] text-[#55595e] transition-all group-hover:translate-x-0.5 group-hover:text-white">
        ↗
      </span>
    </a>
  );
}

function GooglePlayIcon() {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      className="h-full w-full"
    >
      <path
        d="M3.7 2.8c-.45.5-.7 1.25-.7 2.2v22c0 .95.25 1.7.7 2.2L17.2 16 3.7 2.8Z"
        fill="#34A853"
      />

      <path
        d="m21.7 11.6-4.5 4.4 4.5 4.4 5.7-3.2c1.6-.9 1.6-2.3 0-3.2l-5.7-3.2Z"
        fill="#FBBC04"
      />

      <path
        d="M3.7 2.8 17.2 16l4.5-4.4L6.8 3.2c-1.3-.75-2.4-.78-3.1-.4Z"
        fill="#4285F4"
      />

      <path
        d="M3.7 29.2c.7.38 1.8.35 3.1-.4l14.9-8.4-4.5-4.4L3.7 29.2Z"
        fill="#EA4335"
      />
    </svg>
  );
}

function AppleIcon() {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      className="h-full w-full fill-white"
    >
      <path d="M22.65 17.05c.03 3.26 2.86 4.35 2.89 4.36-.02.08-.45 1.56-1.49 3.08-.9 1.31-1.84 2.62-3.31 2.65-1.44.03-1.91-.86-3.56-.86-1.66 0-2.18.83-3.54.89-1.42.05-2.51-1.43-3.42-2.74-1.86-2.7-3.28-7.62-1.37-10.95a5.31 5.31 0 0 1 4.51-2.74c1.4-.03 2.73.95 3.56.95.83 0 2.39-1.18 4.03-1.01.69.03 2.62.28 3.86 2.09-.1.06-2.3 1.34-2.16 4.28ZM19.88 8.94c.75-.91 1.26-2.18 1.12-3.44-1.08.04-2.39.72-3.16 1.63-.69.8-1.3 2.1-1.14 3.34 1.21.09 2.43-.61 3.18-1.53Z" />
    </svg>
  );
}