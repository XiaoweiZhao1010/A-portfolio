"use client";

import Image from "next/image";
import { useState } from "react";

export default function HeroPhoto() {
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div className="flex h-[320px] w-full max-w-[320px] items-center justify-center rounded-2xl bg-gradient-to-br from-accent/30 to-terracotta/30 sm:max-w-[380px]">
        <span className="text-5xl font-bold text-accent/60">XZ</span>
      </div>
    );
  }

  return (
    <Image
      src="/xiaowei.jpg"
      alt="Xiaowei Zhao"
      width={400}
      height={400}
      className="h-auto w-full max-w-[320px] object-cover sm:max-w-[380px]"
      priority
      unoptimized
      onError={() => setError(true)}
    />
  );
}
