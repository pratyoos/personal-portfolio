"use client";

import { useRef, useState } from "react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Mail, Phone, MapPin } from "lucide-react";
import {
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaTwitter,
  FaDiscord,
} from "react-icons/fa";

export default function ContactPage() {
  const formRef = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = formRef.current;
    if (!form) return;

    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    try {
      setLoading(true);
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        throw new Error("Failed to submit form");
      }

      form.reset();
      toast.success("Form submitted successfully!");
    } catch (error) {
      toast.error("Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white py-16 px-4 sm:px-6 md:px-24 flex flex-col gap-20">
      {/* Get in Touch Section */}
      <section className="text-center min-h-[350px] flex flex-col justify-center">
        <h1 className="text-5xl font-bold text-black mb-6">Get In Touch</h1>
        <p className="text-lg text-gray-500 max-w-3xl mx-auto leading-relaxed">
          I'm always open to new opportunities, collaborations, or just a
          friendly chat. Feel free to reach out via the form below or through my
          social media profiles.
        </p>
      </section>

      <Separator />

      {/* Contact Form Section */}
      <section className="flex justify-center">
        <Card className="w-full max-w-xl shadow-lg">
          <CardHeader>
            <CardTitle className="text-xl">Send Me a Message</CardTitle>
            <CardDescription className="text-md">
              Fill out the form and I will get back to you as soon as possible.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="flex flex-col gap-6"
            >
              <div className="flex flex-col space-y-1">
                <Label htmlFor="name" className="text-md">
                  Name
                </Label>
                <Input
                  id="name"
                  name="name"
                  placeholder="Name"
                  className="text-md py-5"
                  required
                />
              </div>

              <div className="flex flex-col space-y-1">
                <Label htmlFor="email" className="text-md">
                  Email
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="mail@email.com"
                  className="text-md py-5"
                  required
                />
              </div>

              <div className="flex flex-col space-y-1">
                <Label htmlFor="subject" className="text-md">
                  Subject
                </Label>
                <Input
                  id="subject"
                  name="subject"
                  placeholder="Subject"
                  className="text-md py-5"
                  required
                />
              </div>

              <div className="flex flex-col space-y-1">
                <Label htmlFor="message" className="text-md">
                  Message
                </Label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="Write your message..."
                  className="text-md py-5"
                  required
                />
              </div>

              <Button
                type="submit"
                disabled={loading}
                className="mt-4 text-md py-3 bg-black text-white rounded-md hover:scale-105 cursor-pointer transition-transform disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? "Sending..." : "Send Message"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </section>

      <Separator />

      {/* Social Links Section */}
      <section className="text-center flex flex-col gap-6">
        <h2 className="text-3xl font-semibold text-black">Connect With Me</h2>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-5">
          <div className="flex items-center gap-3">
            <Mail className="w-5 h-5 text-black" />
            <a
              href="mailto:pratyoospanta@gmail.com"
              className="text-black text-md hover:text-blue-500 transition"
            >
              pratyoospanta@gmail.com
            </a>
          </div>

          <div className="flex items-center gap-3">
            <Phone className="w-5 h-5 text-black" />
            <a
              href="tel:+9779863481055"
              className="text-black text-md hover:text-blue-500 transition"
            >
              +977 9863481055
            </a>
          </div>

          <div className="flex items-center gap-3">
            <MapPin className="w-5 h-5 text-black" />
            <a
              href="https://maps.app.goo.gl/L1QyKpPdajY9HxPX9"
              className="text-black text-md hover:text-blue-500 transition"
              target="_blank"
              rel="noopener noreferrer"
            >
              Chandragiri-14, Kathmandu
            </a>
          </div>
        </div>

        <div className="flex justify-center gap-6 mt-4 text-lg">
          <a
            href="https://github.com/pratyoos"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hover:text-blue-500 transition transform hover:scale-110"
          >
            <FaGithub className="w-6 h-6" />
          </a>
          <a
            href="https://www.linkedin.com/in/pratyoos"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="hover:text-blue-500 transition transform hover:scale-110"
          >
            <FaLinkedin className="w-6 h-6" />
          </a>
          <a
            href="https://x.com/praty00s"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Twitter"
            className="hover:text-blue-500 transition transform hover:scale-110"
          >
            <FaTwitter className="w-6 h-6" />
          </a>
          <a
            href="https://instagram.com/praty00s"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="hover:text-blue-500 transition transform hover:scale-110"
          >
            <FaInstagram className="w-6 h-6" />
          </a>
          <a
            href="https://discord.com/users/pratyoos"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Discord"
            className="hover:text-blue-500 transition transform hover:scale-110"
          >
            <FaDiscord className="w-6 h-6" />
          </a>
        </div>
      </section>
    </div>
  );
}