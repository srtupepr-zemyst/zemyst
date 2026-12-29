"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function ContactForm() {
  const [enquiryType, setEnquiryType] = useState("general");

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-5 rounded-3xl border border-border bg-white p-6 sm:p-8"
      aria-label="Contact enquiry form"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block text-sm font-medium text-charcoal"
          >
            Name
          </label>
          <Input
            id="contact-name"
            name="name"
            type="text"
            placeholder="Your full name"
            autoComplete="name"
            className="bg-ivory/60"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block text-sm font-medium text-charcoal"
          >
            Email
          </label>
          <Input
            id="contact-email"
            name="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            className="bg-ivory/60"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-company"
            className="mb-1.5 block text-sm font-medium text-charcoal"
          >
            Company <span className="text-muted-foreground">(optional)</span>
          </label>
          <Input
            id="contact-company"
            name="company"
            type="text"
            placeholder="Organization name"
            autoComplete="organization"
            className="bg-ivory/60"
          />
        </div>

        <div>
          <label
            htmlFor="contact-enquiry-type"
            className="mb-1.5 block text-sm font-medium text-charcoal"
          >
            Enquiry Type
          </label>
          <Select
            value={enquiryType}
            onValueChange={(value) => setEnquiryType(value ?? "general")}
          >
            <SelectTrigger id="contact-enquiry-type" className="w-full bg-ivory/60">
              <SelectValue placeholder="Select enquiry type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="general">General</SelectItem>
              <SelectItem value="product">Product</SelectItem>
              <SelectItem value="partnership">Partnership</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-subject"
          className="mb-1.5 block text-sm font-medium text-charcoal"
        >
          Subject
        </label>
        <Input
          id="contact-subject"
          name="subject"
          type="text"
          placeholder="Brief topic of your message"
          className="bg-ivory/60"
        />
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-sm font-medium text-charcoal"
        >
          Message
        </label>
        <Textarea
          id="contact-message"
          name="message"
          rows={5}
          placeholder="Share details about your application, question, or material interest..."
          className="min-h-32 bg-ivory/60"
        />
      </div>

      <div className="flex flex-col items-start gap-1.5 pt-2">
        <Button
          type="button"
          disabled
          size="lg"
          aria-label="Available in Stage 5"
          className="w-full sm:w-auto"
        >
          Send Message
        </Button>
        <span className="text-xs text-muted-foreground">Coming in Stage 5</span>
      </div>
    </form>
  );
}
