
interface LogoProps {
  className?: string;
}

export function DanfoOneLogo({ className = 'h-9 w-9' }: LogoProps) {
  return (
    <img
      src="/DanfoOnelogoTRans.png"
      alt="DanfoOne Logo"
      className={`${className} object-contain`}
    />
  );
}

export function DanfoOneLogoFull({ className = '' }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <DanfoOneLogo />
      <span className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
        Danfo<span className="text-yellow-400">One</span>
      </span>
    </span>
  );
}
