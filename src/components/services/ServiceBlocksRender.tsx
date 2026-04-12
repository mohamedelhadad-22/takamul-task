"use client";

import React from "react";

interface ServiceBlocksRenderProps {
  content: any[];
}

export default function ServiceBlocksRender({ content }: ServiceBlocksRenderProps) {
  if (!content || !Array.isArray(content)) return null;

  const extractText = (node: any): string => {
    if (node.type === "text") return node.text || "";
    if (node.children) return node.children.map(extractText).join("");
    return "";
  };

  const sections: { title: string | null; lines: { text: string; isExplicitList: boolean }[] }[] = [];
  let currentSection = { title: null as string | null, lines: [] as { text: string; isExplicitList: boolean }[] };

  const pushLines = (node: any) => {
    if (node.type === "heading" && node.level === 2) {
      if (currentSection.title || currentSection.lines.length > 0) {
        sections.push(currentSection);
      }
      currentSection = { title: extractText(node), lines: [] };
      return;
    }

    if (node.type === "list") {
      node.children.forEach((li: any) => {
        currentSection.lines.push({ text: extractText(li), isExplicitList: true });
      });
      return;
    }

    const text = extractText(node).trim();
    if (text) {
      const splits = text.split('\n').map(s => s.trim()).filter(s => s);
      splits.forEach(s => {
        currentSection.lines.push({ text: s, isExplicitList: false });
      });
    }
  };

  content.forEach(pushLines);
  if (currentSection.title || currentSection.lines.length > 0) {
    sections.push(currentSection);
  }

  return (
    <div className="w-full flex flex-col pt-2">
      {sections.map((section, sIndex) => {
        const hasContent = section.lines.length > 0;

        return (
          <div key={sIndex} className="mb-10 lg:mb-14">
            {section.title && (
              <h2 className="text-primary-dark font-bold text-base md:text-xl mb-6">
                {section.title}
              </h2>
            )}

            {hasContent && (
              <div className="flex flex-col items-start ps-5 md:ps-8 border-s-2 border-gray-200">
                {section.lines.map((lineObj, lIndex) => {
                  const line = lineObj.text;
                  const isList = lineObj.isExplicitList || line.startsWith("-") || line.startsWith("•");
                  const cleanText = line.replace(/^[-•]\s*/, "");

                  if (isList) {
                    return (
                      <p key={lIndex} className="text-gray-500 text-sm md:text-base flex items-start mb-3 w-full ps-5">
                        <span className="me-2 text-gray-400 font-medium">-</span>
                        <span className="leading-relaxed">{cleanText}</span>
                      </p>
                    );
                  }

                  if (lIndex === 0) {
                    return (
                      <div key={lIndex} className="flex items-start gap-3 mb-4">
                        <span className="mt-1.5 w-3 h-3 block bg-primary-dark flex-shrink-0 rounded-[2px]" />
                        <p className="text-gray-700 font-semibold text-sm md:text-base leading-relaxed">
                          {cleanText}
                        </p>
                      </div>
                    );
                  }

                  return (
                    <p key={lIndex} className="text-gray-600 font-medium text-sm md:text-base leading-relaxed mb-4">
                      {cleanText}
                    </p>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
