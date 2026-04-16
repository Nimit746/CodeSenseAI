import Image from "next/image";
import Link from "next/link";
import React from "react";

const Footer = () => {
  const footerSections = [
    {
      title: "Product",
      links: [
        { label: "Explorer", href: "/explore" },
        { label: "Integrations", href: "/integrations" },
        { label: "Enterprise", href: "/enterprise" },
        { label: "Pricing", href: "/pricing" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "Security", href: "/security" },
        { label: "Privacy Policy", href: "/privacy" },
        { label: "Terms of Service", href: "/terms" },
        { label: "API Status", href: "/status" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "Changelog", href: "/changelog" },
        { label: "Community", href: "/community" },
        { label: "Documentation", href: "/docs" },
        { label: "Open Source", href: "/os" },
      ],
    },
  ];

  return (
    <footer className="bg-[#050816] text-white pt-20 pb-10 px-10 border-t border-gray-900">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
        {/* Brand Column */}
        <div className="md:col-span-4 flex flex-col gap-6">
          <div className="flex items-center gap-2">
            <Image src="/logo.png" alt="Logo" width={32} height={32} />
            <h2 className="text-xl font-bold">Digital Obsidian</h2>
          </div>
          <p className="text-gray-400 max-w-xs leading-relaxed">
            Automating high-performance engineering with the world&apos;s most advanced code reviewer engine.
          </p>
        </div>

        {/* Link Columns */}
        <div className="md:col-span-8 grid grid-cols-2 md:grid-cols-3 gap-8">
          {footerSections.map((section) => (
            <div key={section.title} className="flex flex-col gap-5">
              <h3 className="text-sm font-semibold text-gray-200 uppercase tracking-wider">
                {section.title}
              </h3>
              <ul className="flex flex-col gap-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-gray-400 hover:text-[#a78bf9] transition-colors text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Area */}
      <div className="pt-8 border-t border-gray-900 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
        <p>© 2024 Digital CodeSenseAI. All rights reserved. Built for high performance engineering teams.</p>
        <div className="flex gap-6">
          <Link href="#" className="hover:text-white">Twitter</Link>
          <Link href="#" className="hover:text-white">GitHub</Link>
          <Link href="#" className="hover:text-white">Discord</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;