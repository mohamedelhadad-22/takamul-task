import React from "react";
import { ServiceDetailsSection } from "@/types/service";

interface ServiceContentBlockProps {
  section: ServiceDetailsSection;
}

export default function ServiceContentBlock({
  section,
}: ServiceContentBlockProps) {
  if (!section) return null;

  return (
    <div className="mb-10 lg:mb-14">
      {section.title && (
        <h2 className="text-primary-dark font-bold text-base md:text-xl mb-6">
          {section.title}
        </h2>
      )}

      {section.blocks && section.blocks.length > 0 && (
        <div className="flex flex-col gap-6">
          {section.blocks.map((block, index) => (
            <div
              key={`block-${index}`}
              className="flex flex-col items-start ps-5 md:ps-8 border-s-2 border-gray-200"
            >
              {block.heading && (
                <div className="flex items-start gap-3 mb-2">
                  <span className="mt-1.5 w-3 h-3 bg-primary-dark flex-shrink-0 rounded-[2px]"></span>
                  <p className="text-gray-700 font-semibold text-sm md:text-base leading-relaxed">
                    {block.heading}
                  </p>
                </div>
              )}

              {block.bullets && block.bullets.length > 0 && (
                <div className="flex flex-col gap-3 mt-2 w-full ps-5">
                  {block.bullets.map((bullet, idx) => (
                    <p
                      key={`bullet-${idx}`}
                      className="text-gray-500 text-sm md:text-base flex items-start"
                    >
                      <span className="me-2 text-gray-400 font-medium">-</span>
                      <span className="leading-relaxed">{bullet}</span>
                    </p>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
