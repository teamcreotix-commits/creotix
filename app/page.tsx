"use client";

import { Link2, Mail, Loader2, Send, Instagram, MessageCircle, Sun, Moon } from "lucide-react";
import { useState, useEffect } from "react";
import Image from "next/image";

export default function Home() {
  const [darkMode, setDarkMode] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{ type: 'success' | 'error' | null; message: string }>({ type: null, message: '' });

  useEffect(() => {
    // Check for saved theme preference or default to light mode
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const shouldBeDark = savedTheme === 'dark' || (!savedTheme && prefersDark);
    
    setDarkMode(shouldBeDark);
    if (shouldBeDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    if (newDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: '' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setSubmitStatus({
          type: 'success',
          message: data.message || 'Message sent successfully!',
        });
        setFormData({ name: '', contact: '', message: '' });
      } else {
        setSubmitStatus({
          type: 'error',
          message: data.error || 'Failed to send message. Please try again.',
        });
      }
    } catch (error) {
      setSubmitStatus({
        type: 'error',
        message: 'Failed to send message. Please try again later.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-200">
      <div className="max-w-2xl mx-auto px-4 py-8 md:py-12">
        {/* Dark Mode Toggle Button */}
        <div className="flex justify-end mb-4">
          <button
            onClick={toggleDarkMode}
            className="p-3 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            aria-label="Toggle dark mode"
          >
            {darkMode ? (
              <Sun className="w-5 h-5 text-gray-700 dark:text-gray-300" />
            ) : (
              <Moon className="w-5 h-5 text-gray-700 dark:text-gray-300" />
            )}
          </button>
        </div>

        {/* HEADER / PROFILE SECTION */}
        <div className="flex flex-col items-center mb-8 md:mb-12">
          {/* Creotix Logo */}
          <div className="mb-4">
            <Image
              src="/creotix-logo.svg"
              alt="Creotix Logo"
              width={180}
              height={50}
              className="w-40 h-auto md:w-52"
              priority
            />
          </div>

          {/* Brand Name */}
          <h1 className="text-2xl md:text-3xl font-semibold text-gray-900 dark:text-white mb-2">
            Creotix.in
          </h1>

          {/* Subtitle */}
          <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 mb-6">
            Web Development | Designing | Agency
          </p>

          {/* Social Media Buttons */}
          <div className="flex items-center gap-4">
            <a
              href="https://www.instagram.com/creotix.official/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5 md:w-6 md:h-6 text-gray-700 dark:text-gray-300" />
            </a>
            <a
              href="https://wa.me/qr/KGZT5HQNH3ZLG1"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              aria-label="WhatsApp"
            >
              <MessageCircle className="w-5 h-5 md:w-6 md:h-6 text-gray-700 dark:text-gray-300" />
            </a>
          </div>
        </div>

        {/* HERO / FEATURE CARD */}
        <div className="mb-8 md:mb-12">
          <div className="relative rounded-2xl overflow-hidden shadow-lg aspect-video md:aspect-[16/9] flex items-center justify-center">
            {/* Tech Background Image */}
            <Image
              src="/tech-background.svg"
              alt="Tech Background"
              fill
              className="object-cover"
              priority
            />
            
            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

            {/* Loading Spinner */}
            <div className="absolute inset-0 flex items-center justify-center">
              <Loader2 className="w-8 h-8 md:w-10 md:h-10 text-white/30 animate-spin" />
            </div>

            {/* Text Overlay */}
            <div className="absolute bottom-4 left-4 md:bottom-6 md:left-6 z-10">
              <a
                href="https://creotix.framer.website"
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:opacity-90 transition-opacity"
              >
                <h2 className="text-xl md:text-2xl font-semibold text-white mb-1 cursor-pointer">
                  Digital Agency
                </h2>
              </a>
              <p className="text-sm md:text-base text-white/80">
                Bridging Design, Code, and AI
              </p>
            </div>
          </div>
        </div>

        {/* LINK SECTIONS */}
        <div className="mb-8 md:mb-12 space-y-4">
          {/* Creotix Link */}
          <a
            href="https://creotix.framer.website"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors border border-gray-100 dark:border-gray-800"
          >
            <div className="mt-0.5">
              <Link2 className="w-5 h-5 md:w-6 md:h-6 text-gray-700 dark:text-gray-300" />
            </div>
            <div className="flex-1">
              <div className="font-medium text-gray-900 dark:text-white mb-1">Creotix</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">
                Contact us | Website
              </div>
            </div>
          </a>

          {/* Framer Templates Link */}
          <a
            href="#"
            className="flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors border border-gray-100 dark:border-gray-800"
          >
            <div className="mt-0.5">
              <Mail className="w-5 h-5 md:w-6 md:h-6 text-gray-700 dark:text-gray-300" />
            </div>
            <div className="flex-1">
              <div className="font-medium text-gray-900 dark:text-white mb-1">
                Framer Templates
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400">
                Discover high quality Framer templates
              </div>
            </div>
          </a>
        </div>

        {/* CONTACT FORM SECTION */}
        <div className="mb-8 md:mb-12">
          <h2 className="text-xl md:text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            Drop a line
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-900 dark:focus:ring-gray-400 focus:border-transparent transition-all text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
              />
            </div>

            <div>
              <input
                type="text"
                name="contact"
                placeholder="Contact Info"
                value={formData.contact}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-900 dark:focus:ring-gray-400 focus:border-transparent transition-all text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
              />
            </div>

            <div>
              <textarea
                name="message"
                placeholder="Leave a message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={4}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-900 dark:focus:ring-gray-400 focus:border-transparent transition-all text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 resize-none"
              />
            </div>

            {submitStatus.type && (
              <div
                className={`p-4 rounded-xl ${
                  submitStatus.type === 'success'
                    ? 'bg-green-50 dark:bg-green-900/20 text-green-800 dark:text-green-400'
                    : 'bg-red-50 dark:bg-red-900/20 text-red-800 dark:text-red-400'
                }`}
              >
                {submitStatus.message}
              </div>
            )}

            <div className="flex justify-center pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-8 py-3 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-xl font-medium hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors shadow-sm hover:shadow-md flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Send message
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* FOOTER CTA */}
        <div className="pt-6 border-t border-gray-200 dark:border-gray-800">
          <a
            href="https://wa.me/qr/KGZT5HQNH3ZLG1"
            target="_blank"
            rel="noopener noreferrer"
            className="block text-center p-6 rounded-xl bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            <div className="font-medium text-gray-900 dark:text-white mb-1">
              Consultation | Contact
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Get professional advice from us
            </div>
          </a>
        </div>
      </div>
    </div>
  );
}
