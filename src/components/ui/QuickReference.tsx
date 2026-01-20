import React from 'react';
import { Check } from 'lucide-react';

export function QuickReferenceGuide() {
  return (
    <div className="space-y-6">
      {/* Spacing Quick Reference */}
      <section className="bg-white rounded-xl p-6">
        <h3 className="font-semibold mb-4">8pt Spacing Reference</h3>
        <div className="space-y-2 text-sm">
          <CodeLine code="gap-2, p-2" result="8px" usage="Compact" />
          <CodeLine code="gap-3, p-3" result="12px" usage="Small" />
          <CodeLine code="gap-4, p-4" result="16px" usage="Default" />
          <CodeLine code="gap-6, p-6" result="24px" usage="Sections" />
          <CodeLine code="gap-8, p-8" result="32px" usage="Large" />
          <CodeLine code="gap-12, p-12" result="48px" usage="XL" />
        </div>
      </section>

      {/* Component Checklist */}
      <section className="bg-white rounded-xl p-6">
        <h3 className="font-semibold mb-4">Component Development Checklist</h3>
        <div className="space-y-3">
          <CheckItem text="All interactive elements ≥ 44x44px" />
          <CheckItem text="Includes default, hover, active, disabled states" />
          <CheckItem text="Loading and error states implemented" />
          <CheckItem text="ARIA labels for accessibility" />
          <CheckItem text="Keyboard navigation support" />
          <CheckItem text="Color contrast meets WCAG AA (4.5:1)" />
          <CheckItem text="Uses 8pt spacing system" />
          <CheckItem text="Responsive on 320px - 428px width" />
        </div>
      </section>

      {/* Common Patterns */}
      <section className="bg-white rounded-xl p-6">
        <h3 className="font-semibold mb-4">Common Patterns</h3>
        <div className="space-y-4">
          <PatternExample
            title="Screen Container"
            code='<div className="min-h-screen bg-gray-50">'
          />
          <PatternExample
            title="Content Padding"
            code='<div className="px-6 py-6">'
          />
          <PatternExample
            title="Vertical Spacing"
            code='<div className="space-y-6">'
          />
          <PatternExample
            title="Icon Button (44x44)"
            code='<button className="w-11 h-11 flex items-center justify-center rounded-full">'
          />
          <PatternExample
            title="Card Padding"
            code='<Card padding="lg"> {/* 24px */}'
          />
        </div>
      </section>

      {/* Color Contrast Reference */}
      <section className="bg-white rounded-xl p-6">
        <h3 className="font-semibold mb-4">WCAG AA Contrast Ratios</h3>
        <div className="space-y-2 text-sm">
          <ContrastRow 
            fg="Gray 900 (#111827)" 
            bg="White" 
            ratio="15.8:1" 
            grade="AAA" 
          />
          <ContrastRow 
            fg="Gray 700 (#374151)" 
            bg="White" 
            ratio="8.6:1" 
            grade="AAA" 
          />
          <ContrastRow 
            fg="Primary (#2D3648)" 
            bg="White" 
            ratio="11.2:1" 
            grade="AAA" 
          />
          <ContrastRow 
            fg="Success (#059669)" 
            bg="White" 
            ratio="4.5:1" 
            grade="AA" 
          />
          <ContrastRow 
            fg="Error (#DC2626)" 
            bg="White" 
            ratio="5.9:1" 
            grade="AA" 
          />
        </div>
      </section>
    </div>
  );
}

function CodeLine({ code, result, usage }: { code: string; result: string; usage: string }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
      <code className="text-xs bg-gray-100 px-2 py-1 rounded font-mono">{code}</code>
      <span className="text-gray-600">{result}</span>
      <span className="text-xs text-gray-500">{usage}</span>
    </div>
  );
}

function CheckItem({ text }: { text: string }) {
  return (
    <div className="flex items-start gap-2">
      <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
        <Check className="w-3 h-3 text-green-600" />
      </div>
      <span className="text-sm text-gray-700">{text}</span>
    </div>
  );
}

function PatternExample({ title, code }: { title: string; code: string }) {
  return (
    <div>
      <div className="text-sm font-medium text-gray-700 mb-1">{title}</div>
      <code className="block text-xs bg-gray-100 px-3 py-2 rounded-lg font-mono text-gray-800 overflow-x-auto">
        {code}
      </code>
    </div>
  );
}

function ContrastRow({ fg, bg, ratio, grade }: { 
  fg: string; 
  bg: string; 
  ratio: string;
  grade: string;
}) {
  const gradeColor = grade === 'AAA' ? 'text-green-600' : 'text-blue-600';
  
  return (
    <div className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
      <div className="flex-1">
        <div className="text-xs font-medium text-gray-900">{fg}</div>
        <div className="text-xs text-gray-500">on {bg}</div>
      </div>
      <div className="text-sm font-medium text-gray-700">{ratio}</div>
      <div className={`text-xs font-bold ${gradeColor} w-12 text-right`}>{grade}</div>
    </div>
  );
}
