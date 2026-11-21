'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { clsx } from 'clsx';

const LOGO_SRC = {
  full: '/images/aa-logo-full.png',
  symbol: '/images/aa-favicon-a.png',
  wordmark: '/images/aa-wordmark.png',
} as const;

interface LogoProps {
  variant?: 'full' | 'symbol' | 'wordmark' | 'footer' | 'blog' | 'watermark' | '404';
  size?:
    | 'sm'
    | 'md'
    | 'lg'
    | 'xl'
    | 'navbar'
    | 'footer'
    | 'blog'
    | 'watermark'
    | '404';
  className?: string;
  href?: string;
  showLink?: boolean;
  withDarkBackground?: boolean;
}

function resolveSrc(
  variant: NonNullable<LogoProps['variant']>
): (typeof LOGO_SRC)[keyof typeof LOGO_SRC] {
  if (variant === 'symbol' || variant === 'watermark') return LOGO_SRC.symbol;
  if (variant === 'wordmark') return LOGO_SRC.wordmark;
  return LOGO_SRC.full;
}

export function Logo({
  variant = 'full',
  size = 'md',
  className,
  href = '/',
  showLink = true,
  withDarkBackground = false,
}: LogoProps) {
  const sizeClasses = {
    sm: 'h-12',
    md: 'h-20',
    lg: 'h-24',
    xl: 'h-28',
    navbar: 'h-24',
    footer: 'h-20',
    blog: 'h-16',
    watermark: 'h-56',
    '404': 'h-40',
  };

  const src = resolveSrc(variant);
  const isSymbol = src === LOGO_SRC.symbol;

  const logoContent = (
    <div className={clsx('relative', sizeClasses[size], className)}>
      <Image
        src={src}
        alt="Agent Analytics"
        width={isSymbol ? 96 : 300}
        height={isSymbol ? 96 : 96}
        className="h-full w-auto object-contain"
        priority
      />
    </div>
  );

  const wrappedContent = withDarkBackground ? (
    <div className="rounded-lg bg-[#101c37] px-3 py-2 shadow-lg ring-1 ring-white/10">
      {logoContent}
    </div>
  ) : (
    logoContent
  );

  if (!showLink) {
    return wrappedContent;
  }

  return (
    <Link href={href} className="inline-block transition-opacity duration-200 hover:opacity-90">
      {wrappedContent}
    </Link>
  );
}
