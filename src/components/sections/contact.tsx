"use client";

import * as React from "react";
import { Camera, Globe, Music2, Play } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { MotionInView } from "@/components/ui/motion-wrapper";

export interface SocialLinkItem {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

/**
 * Social media links rendered via .map() in the contact section.
 * Uses standard lucide-react icons since brand icons were removed in lucide-react v1.
 */
const SOCIAL_LINKS: SocialLinkItem[] = [
  { name: "Twitter", href: "https://twitter.com", icon: Globe },
  { name: "Instagram", href: "https://instagram.com", icon: Camera },
  { name: "TikTok", href: "https://tiktok.com", icon: Music2 },
  { name: "YouTube", href: "https://youtube.com", icon: Play },
];

/**
 * Contact section featuring social media links, a responsive Google Map embed,
 * and an inquiry form.
 */
export function Contact() {
  const [submitted, setSubmitted] = React.useState(false);

  /**
   * Handle form submission without reloading the page.
   */
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  }

  return (
    <section
      id="contact-us"
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-20 lg:px-8"
    >
      <MotionInView className="mb-8 text-center">
        <h2 className="text-2xl font-bold tracking-tight text-brand-primary sm:text-3xl">
          Contact Us
        </h2>
        <p className="mt-2 text-sm text-brand-primary/80 sm:text-base">
          Reach out to schedule a private viewing or connect with our advisors.
        </p>
      </MotionInView>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Left column: Social media + responsive Google Map */}
        <MotionInView className="flex flex-col gap-6">
          <Card className="border-brand-cream/50 bg-brand-cream/25 text-brand-primary shadow-lg shadow-brand-primary/10">
            <CardHeader>
              <CardTitle className="text-lg text-brand-primary">
                Follow Us
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-3">
              {SOCIAL_LINKS.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.name}
                    className="inline-flex items-center gap-2 rounded-xl border border-brand-cream/50 bg-brand-cream/30 px-4 py-2 text-sm font-medium text-brand-primary backdrop-blur-md transition-colors hover:bg-brand-primary hover:text-brand-cream"
                  >
                    <Icon className="h-4 w-4" />
                    <span>{social.name}</span>
                  </a>
                );
              })}
            </CardContent>
          </Card>

          {/* Responsive Google Map embed */}
          <Card className="grow overflow-hidden border-brand-cream/50 bg-brand-cream/25 p-2 shadow-lg shadow-brand-primary/10">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126646.25766436303!2d112.63028272176079!3d-7.275441719815496!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd7fbf8381ac47f%3A0x3027a76e352be40!2sSurabaya%2C%20East%20Java!5e0!3m2!1sen!2sid!4v1798604128323!5m2!1sen!2sid"
              className="h-72 w-full rounded-xl border-0 md:h-full md:min-h-80"
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              title="Lumina Estate Location Map"
            />
          </Card>
        </MotionInView>

        {/* Right column: Contact form */}
        <MotionInView delay={0.1}>
          <Card className="h-full border-brand-cream/50 bg-brand-cream/25 text-brand-primary shadow-lg shadow-brand-primary/10">
            <CardHeader>
              <CardTitle className="text-lg text-brand-primary">
                Send a Message
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-name"
                    className="text-sm font-medium text-brand-primary"
                  >
                    Name
                  </label>
                  <Input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="Your full name"
                    required
                    size="medium"
                    className="border-brand-cream/60 bg-brand-cream/35 text-brand-primary placeholder:text-brand-primary/50 focus-visible:border-brand-primary"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-phone"
                    className="text-sm font-medium text-brand-primary"
                  >
                    Phone Number
                  </label>
                  <Input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    placeholder="+62 812 3456 7890"
                    required
                    size="medium"
                    className="border-brand-cream/60 bg-brand-cream/35 text-brand-primary placeholder:text-brand-primary/50 focus-visible:border-brand-primary"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-message"
                    className="text-sm font-medium text-brand-primary"
                  >
                    Message
                  </label>
                  <Textarea
                    id="contact-message"
                    name="message"
                    placeholder="Tell us about the property you are looking for..."
                    required
                    size="medium"
                    className="border-brand-cream/60 bg-brand-cream/35 text-brand-primary placeholder:text-brand-primary/50 focus-visible:border-brand-primary"
                  />
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="large"
                  className="mt-2 w-full bg-brand-primary text-brand-cream border-brand-cream/40 hover:bg-brand-pink"
                >
                  Send Message
                </Button>

                {submitted && (
                  <p className="text-center text-sm font-medium text-brand-primary">
                    Thank you! Your message has been sent.
                  </p>
                )}
              </form>
            </CardContent>
          </Card>
        </MotionInView>
      </div>
    </section>
  );
}
