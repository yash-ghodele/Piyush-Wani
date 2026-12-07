"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  FileDown,
  Mail,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

type ContactActionsProps = {
  email?: string;
  phone?: string;
  linkedinUrl?: string;
  resumeUrl?: string;
  orcidUrl?: string;
};

export function ContactActions({
  email,
  phone,
  linkedinUrl,
  resumeUrl,
  orcidUrl,
}: ContactActionsProps) {
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(
    null
  );

  const hasAnyLink = Boolean(
    email || phone || linkedinUrl || resumeUrl || orcidUrl
  );

  async function copyValue(field: "email" | "phone", value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => {
        setCopiedField((current) => (current === field ? null : current));
      }, 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts; direct mailto/tel links remain active
    }
  }

  if (!hasAnyLink) {
    return (
      <div className="space-y-3">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-stone">
          <ShieldCheck className="h-4 w-4" aria-hidden="true" />
          <span>Direct Links Pending Confirmation</span>
        </div>
        <p className="text-sm leading-relaxed text-ivory/90">
          Verified public contact email, LinkedIn profile, and downloadable
          résumé will appear here once confirmed for publication.
        </p>
      </div>
    );
  }

  return (
    <TooltipProvider delayDuration={180}>
      <div className="space-y-3">
        {email ? (
          <div className="flex items-stretch gap-2">
            <Button
              asChild
              variant="ivory-solid"
              className="h-auto flex-1 justify-between rounded-xl px-4 py-3.5 sm:px-5"
            >
              <a href={`mailto:${email}`}>
                <span className="inline-flex min-w-0 items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">{email}</span>
                </span>
                <span className="ml-2 hidden shrink-0 font-mono text-[11px] uppercase tracking-wider text-teal-dark sm:inline">
                  Email
                </span>
              </a>
            </Button>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  type="button"
                  variant="navy-outline"
                  size="icon"
                  onClick={() => copyValue("email", email)}
                  aria-label="Copy email address"
                  className="h-auto w-12 shrink-0 rounded-xl"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {copiedField === "email" ? (
                      <motion.span
                        key="copied-email"
                        initial={{ scale: 0.7, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.7, opacity: 0 }}
                        transition={{ duration: 0.15 }}
                      >
                        <Check className="h-4 w-4 text-[#A7D3CD]" aria-hidden="true" />
                      </motion.span>
                    ) : (
                      <motion.span
                        key="copy-email"
                        initial={{ scale: 0.7, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.7, opacity: 0 }}
                        transition={{ duration: 0.15 }}
                      >
                        <Copy className="h-4 w-4" aria-hidden="true" />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                {copiedField === "email" ? "Copied!" : "Copy email"}
              </TooltipContent>
            </Tooltip>
          </div>
        ) : null}

        {phone ? (
          <div className="flex items-stretch gap-2">
            <Button
              asChild
              variant="navy-outline"
              className="h-auto flex-1 justify-between rounded-xl bg-transparent px-4 py-3.5 font-normal sm:px-5"
            >
              <a href={`tel:${phone.replace(/\s+/g, "")}`}>
                <span className="inline-flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{phone}</span>
                </span>
                <span className="hidden font-mono text-[11px] uppercase tracking-wider text-stone sm:inline">
                  Phone
                </span>
              </a>
            </Button>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  type="button"
                  variant="navy-outline"
                  size="icon"
                  onClick={() => copyValue("phone", phone)}
                  aria-label="Copy phone number"
                  className="h-auto w-12 shrink-0 rounded-xl"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {copiedField === "phone" ? (
                      <motion.span
                        key="copied-phone"
                        initial={{ scale: 0.7, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.7, opacity: 0 }}
                        transition={{ duration: 0.15 }}
                      >
                        <Check className="h-4 w-4 text-[#A7D3CD]" aria-hidden="true" />
                      </motion.span>
                    ) : (
                      <motion.span
                        key="copy-phone"
                        initial={{ scale: 0.7, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.7, opacity: 0 }}
                        transition={{ duration: 0.15 }}
                      >
                        <Copy className="h-4 w-4" aria-hidden="true" />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                {copiedField === "phone" ? "Copied!" : "Copy phone"}
              </TooltipContent>
            </Tooltip>
          </div>
        ) : null}

        {linkedinUrl ? (
          <Button
            asChild
            variant="navy-outline"
            className="group h-auto w-full justify-between rounded-xl bg-transparent px-4 py-3.5 font-normal sm:px-5"
          >
            <a href={linkedinUrl} target="_blank" rel="noopener noreferrer">
              <span className="inline-flex items-center gap-2.5">
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 shrink-0 fill-current"
                  aria-hidden="true"
                >
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                </svg>
                <span>LinkedIn Profile</span>
                <ArrowUpRight
                  className="h-4 w-4 opacity-85 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
                <span className="sr-only"> (opens in a new tab)</span>
              </span>
              <span className="hidden font-mono text-[11px] uppercase tracking-wider text-stone sm:inline">
                LinkedIn
              </span>
            </a>
          </Button>
        ) : null}

        {resumeUrl ? (
          <Button
            asChild
            variant="navy-outline"
            className="h-auto w-full justify-between rounded-xl bg-transparent px-4 py-3.5 font-normal sm:px-5"
          >
            <a href={resumeUrl} download="Piyush-Wani-Resume.pdf">
              <span className="inline-flex items-center gap-2.5">
                <FileDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Download Résumé</span>
              </span>
              <span className="hidden font-mono text-[11px] uppercase tracking-wider text-stone sm:inline">
                PDF
              </span>
            </a>
          </Button>
        ) : null}

        <p className="sr-only" aria-live="polite">
          {copiedField === "email"
            ? "Email address copied to clipboard."
            : copiedField === "phone"
              ? "Phone number copied to clipboard."
              : ""}
        </p>
      </div>
    </TooltipProvider>
  );
}
