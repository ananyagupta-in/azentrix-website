import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { MotionProvider } from "@/components/motion/Reveal";
import { BusinessEnquiryCta } from "@/components/sections/BusinessEnquiryCta";

export const metadata: Metadata = {
  title: "Contact | Azentrix",
  description:
    "Start a conversation with Azentrix regarding AI, data engineering, custom software development, automation, or DPDP privacy technology.",
};

export default function ContactPage() {
  return (
    <MotionProvider>
      <div className="flex min-h-screen flex-col bg-white text-ink">
        <SiteHeader />
        <main className="flex-1">
          <PageHero
            eyebrow="Contact Azentrix"
            title="Start an engineering conversation."
            description="Share your project context, technical goals, or privacy-engineering requirements."
          />
          <BusinessEnquiryCta />
        </main>
        <SiteFooter />
      </div>
    </MotionProvider>
  );
}
