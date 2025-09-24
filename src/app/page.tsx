// app/wikipedia/page.tsx
"use client";

import React from "react";

export const SITE_CONFIG = {
  siteKey: "wikipedia",
  title: "Wikipedia — Hassan",
  heroTitle: "Welcome to Hassan's Encyclopedia",
  sections: [
    {
      title: "Introduction",
      content:
        "Hassan is a passionate educator, developer, and writer. He is known for building modern applications with Next.js and crafting engaging content."
    },
    {
      title: "Early Life",
      content:
        "Hassan developed an interest in technology and literature during his early academic years, earning accolades for essay writing and teaching."
    },
    {
      title: "Career",
      content:
        "Hassan has taught at prestigious institutions and is currently focused on creating innovative web projects and helping students achieve success."
    },
    {
      title: "Contributions",
      content:
        "Hassan contributes to the fields of web development, education, and UI/UX design, making knowledge accessible to learners worldwide."
    }
  ]
};

const Sidebar: React.FC = () => (
  <aside className="w-64 bg-gray-100 p-4 hidden md:block border-r min-h-screen">
    <h2 className="font-bold text-lg mb-4">Contents</h2>
    <ul className="space-y-2 text-blue-600">
      {SITE_CONFIG.sections.map((s, i) => (
        <li key={i}>
          <a href={`#${s.title.toLowerCase()}`}>{s.title}</a>
        </li>
      ))}
    </ul>
  </aside>
);

const Header: React.FC = () => (
  <header className="border-b bg-white sticky top-0 z-50">
    <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-3">
      <h1 className="text-2xl font-bold">Wikipedia Hassan</h1>
      <input
        type="text"
        placeholder="Search Hassan articles..."
        className="px-3 py-2 border rounded-md"
      />
    </div>
  </header>
);

const Article: React.FC<{ config: typeof SITE_CONFIG }> = ({ config }) => (
  <main className="flex-1 px-8 py-10">
    <h2 className="text-3xl font-bold mb-6">{config.heroTitle}</h2>
    {config.sections.map((s, i) => (
      <section key={i} id={s.title.toLowerCase()} className="mb-8">
        <h3 className="text-2xl font-semibold mb-3">{s.title}</h3>
        <p className="text-gray-700 leading-relaxed">{s.content}</p>
      </section>
    ))}
  </main>
);

const Footer: React.FC = () => (
  <footer className="border-t bg-gray-50">
    <div className="max-w-7xl mx-auto px-6 py-4 text-sm text-gray-600">
      © {new Date().getFullYear()} Hassan’s Wikipedia — All rights reserved.
    </div>
  </footer>
);

export default function Page() {
  const config = SITE_CONFIG;
  return (
    <div className="min-h-screen flex bg-white text-black">
      <Sidebar />
      <div className="flex flex-col flex-1">
        <Header />
        <Article config={config} />
        <Footer />
      </div>
    </div>
  );
}
