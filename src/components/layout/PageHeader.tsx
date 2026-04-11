import React from "react";
import Image from "next/image";

interface PageHeaderProps {
  title?: string;
}

export default function PageHeader({ title }: PageHeaderProps) {
  return (
    <div className="relative w-full h-[300px] md:h-[400px] lg:h-[500px] bg-black overflow-hidden flex items-center justify-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/assets/43dec344438e46d54ce4c7044facbd2f7368c3ad.jpg"
          alt="Cityscape Header Background"
          fill
          priority
          className="object-cover object-center"
        />
        {/* Dark Brown Sepia Overlay matches image 1 */}
        <div className="absolute inset-0 bg-[#3D2517]/80 mix-blend-multiply" />
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 md:px-8 relative z-10 text-center">
        {title && (
          <h1 className="text-3xl md:text-5xl font-bold text-white tracking-wide drop-shadow-md">
            {title}
          </h1>
        )}
      </div>
    </div>
  );
}
