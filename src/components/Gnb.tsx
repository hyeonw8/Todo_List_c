import Image from 'next/image';
import Link from 'next/link';

export const Gnb = () => {
  return (
    <header className="h-15 w-full border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-full max-w-312 items-center px-4 md:px-6 lg:px-4">
        <Link href="/" aria-label="홈으로 이동">
          <Image
            src="/images/logo_small.svg"
            alt=""
            width={71}
            height={40}
            className="md:hidden"
            loading="eager"
          />

          <Image
            src="/images/logo_large.svg"
            alt=""
            width={151}
            height={40}
            className="hidden md:block"
            loading="eager"
          />
        </Link>
      </div>
    </header>
  );
};
