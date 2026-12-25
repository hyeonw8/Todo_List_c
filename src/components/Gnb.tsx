import Image from 'next/image';
import Link from 'next/link';
import { Container } from './Container';

export const Gnb = () => {
  return (
    <header className="h-15 w-full border-b border-slate-200 bg-white">
      <Container className="flex h-full items-center">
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
      </Container>
    </header>
  );
};
