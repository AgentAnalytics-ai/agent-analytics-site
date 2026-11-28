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
    sm: 'h-8',
    md: 'h-10',
    lg: 'h-12',
    xl: 'h-14',
    /** Image height only — navbar plate is sized separately below */
    navbar: 'h-8 md:h-9',
    footer: 'h-11',
    blog: 'h-8',
    watermark: 'h-40',
    '404': 'h-28',
  };

  const src = resolveSrc(variant);
  const isSymbol = src === LOGO_SRC.symbol;

  /** Navbar: plate height is fixed to the bar; mark scales inside — never clips. */
  if (size === 'navbar') {
    const mark = (
      <Image
        src={src}
        alt="Agent Analytics"
        width={isSymbol ? 64 : 160}
        height={isSymbol ? 64 : 48}
        className="h-9 w-auto object-contain object-left md:h-10"
        sizes="200px"
        priority
      />
    );

    const plate = withDarkBackground ? (
      <span
        className={clsx(
          'inline-flex h-12 shrink-0 items-center rounded-xl bg-[#101c37] px-3 shadow-sm ring-1 ring-white/10 md:h-[3.25rem] md:px-3.5',
          className,
        )}
      >
        {mark}
      </span>
    ) : (
      <span className={clsx('inline-flex h-12 shrink-0 items-center md:h-[3.25rem]', className)}>
        {mark}
      </span>
    );

    if (!showLink) return plate;

    return (
      <Link
        href={href}
        className="inline-flex shrink-0 items-center transition-opacity duration-200 hover:opacity-90"
      >
        {plate}
      </Link>
    );
  }

  const logoContent = (
    <div className={clsx('relative flex items-center', sizeClasses[size], className)}>
      <Image
        src={src}
        alt="Agent Analytics"
        width={isSymbol ? 96 : 320}
        height={isSymbol ? 96 : 96}
        className="h-full w-auto max-w-none object-contain object-left"
        priority
      />
    </div>
  );

  const wrappedContent = withDarkBackground ? (
    <div
      className={clsx(
        'inline-flex items-center justify-center rounded-xl bg-[#101c37] px-3 py-2 shadow-sm ring-1 ring-white/10',
      )}
    >
      {logoContent}
    </div>
  ) : (
    logoContent
  );

  if (!showLink) {
    return wrappedContent;
  }

  return (
    <Link
      href={href}
      className="inline-flex max-h-full shrink-0 items-center transition-opacity duration-200 hover:opacity-90"
    >
      {wrappedContent}
    </Link>
  );
}
