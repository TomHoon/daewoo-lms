'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();
  useEffect(() => { router.replace('/intranet'); }, [router]);

  return <p className="root-redirect">인트라넷으로 이동 중입니다. <Link href="/intranet">바로가기</Link></p>;
}
