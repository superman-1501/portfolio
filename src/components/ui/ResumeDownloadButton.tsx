"use client";

import { useState } from "react";
import { Download, Check } from "lucide-react";

interface ResumeDownloadButtonProps {
  href: string;
  variant?: "pill" | "nav" | "drawer";
  className?: string;
}

export function ResumeDownloadButton({
  href,
  variant = "pill",
  className = "",
}: ResumeDownloadButtonProps) {
  const [downloaded, setDownloaded] = useState(false);

  function handleDownloadFeedback() {
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2400);
  }

  if (variant === "nav") {
    return (
      <a
        href={href}
        download="Prem_Mule_Resume.pdf"
        onClick={handleDownloadFeedback}
        className={`inline-flex items-center gap-1.5 rounded-full border border-ivory/15 bg-ivory/[0.04] px-3.5 py-1.5 text-[12px] font-medium tracking-wide text-ivory transition-colors hover:border-ivory/35 hover:bg-ivory/[0.09] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-blue ${className}`}
      >
        {downloaded ? (
          <Check className="h-3.5 w-3.5 text-accent-blue" aria-hidden="true" />
        ) : (
          <Download className="h-3.5 w-3.5 text-pale-blue" aria-hidden="true" />
        )}
        <span>{downloaded ? "Saved" : "Resume"}</span>
      </a>
    );
  }

  if (variant === "drawer") {
    return (
      <a
        href={href}
        download="Prem_Mule_Resume.pdf"
        onClick={handleDownloadFeedback}
        className={`inline-flex items-center gap-2.5 rounded-full border border-ivory/20 bg-ivory/[0.06] px-5 py-3 text-sm font-medium text-ivory transition-colors hover:border-ivory/40 hover:bg-ivory/[0.12] ${className}`}
      >
        {downloaded ? (
          <Check className="h-4 w-4 text-accent-blue" aria-hidden="true" />
        ) : (
          <Download className="h-4 w-4 text-pale-blue" aria-hidden="true" />
        )}
        <span>{downloaded ? "Resume Downloaded" : "Download Resume"}</span>
      </a>
    );
  }

  return (
    <a
      href={href}
      download="Prem_Mule_Resume.pdf"
      onClick={handleDownloadFeedback}
      className={`group inline-flex items-center gap-2.5 rounded-full border border-ivory/18 bg-ivory/[0.04] px-5 py-2.5 text-[13px] font-medium text-ivory/90 backdrop-blur-sm transition-all duration-300 hover:border-ivory/40 hover:bg-ivory/[0.09] hover:text-ivory focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-blue ${className}`}
    >
      {downloaded ? (
        <Check className="h-3.5 w-3.5 text-accent-blue" aria-hidden="true" />
      ) : (
        <Download
          className="h-3.5 w-3.5 text-pale-blue transition-transform duration-300 group-hover:translate-y-0.5"
          aria-hidden="true"
        />
      )}
      <span>{downloaded ? "Downloading PDF" : "Download Resume"}</span>
    </a>
  );
}
