"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle, Clock, Shield, Zap } from "lucide-react";
import { AnimatedBackground } from "@/src/components/ui/AnimatedBackground";
import { Card } from "@/src/components/ui/Card";
import { Badge } from "@/src/components/ui/Badge";
import { Button } from "@/src/components/ui/Button";
import { SectionHeader } from "@/src/components/ui/SectionHeader";

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export default function ContactPage() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Nama harus diisi";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email harus diisi";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Email tidak valid";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Subjek harus diisi";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Pesan harus diisi";
    } else if (formData.message.length < 10) {
      newErrors.message = "Pesan minimal 10 karakter";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setSubmitted(true);
      setFormData({ name: "", email: "", subject: "", message: "" });

      setTimeout(() => {
        setSubmitted(false);
      }, 5000);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      value: "sulthon.alfarizky@email.com",
      href: "mailto:sulthon.alfarizky@email.com",
    },
    {
      icon: Phone,
      title: "Telepon",
      value: "+62 (Hubungi via Email)",
      href: "#",
    },
    {
      icon: MapPin,
      title: "Lokasi",
      value: "Indonesia",
      href: "#",
    },
  ];

  return (
    <>
      <AnimatedBackground />

      <div className="relative min-h-screen px-4 py-20">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <SectionHeader
            tag="Mari Berkomunikasi"
            title="Hubungi Saya"
            subtitle="Siap mendengarkan ide Anda dan membangun solusi web yang luar biasa bersama"
            icon={<Mail className="w-4 h-4" />}
          />

          <div className="grid gap-12 mt-20 lg:grid-cols-3">
            {/* Contact Information & Info Cards */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="space-y-6"
              >
                {contactInfo.map((info, idx) => (
                  <motion.a
                    key={idx}
                    href={info.href}
                    whileHover={{ y: -4 }}
                    className="block"
                  >
                    <Card hover>
                      <div className="flex items-start gap-4">
                        <div className="p-3 bg-teal-100 rounded-lg dark:bg-teal-500/10 shrink-0">
                          <info.icon className="w-6 h-6 text-teal-600 dark:text-teal-400" />
                        </div>
                        <div>
                          <h3 className="font-bold text-slate-900 dark:text-white">
                            {info.title}
                          </h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {info.value}
                          </p>
                        </div>
                      </div>
                    </Card>
                  </motion.a>
                ))}

                {/* Info Cards */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="space-y-4"
                >
                  <Card className="bg-linear-to-br! from-teal-60! to-teal-700! text-white! border-0 p-6">
                    <div className="flex items-start gap-3">
                      <Clock className="w-5 h-5 mt-1 shrink-0" />
                      <div>
                        <h4 className="mb-1 font-bold">Waktu Respons</h4>
                        <p className="text-sm text-teal-100">
                          Saya akan merespon dalam 24 jam kerja
                        </p>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-6">
                    <div className="flex items-start gap-3">
                      <Shield className="w-5 h-5 mt-1 text-teal-600 shrink-0 dark:text-teal-400" />
                      <div>
                        <h4 className="mb-1 font-bold text-slate-900 dark:text-white">Privacy</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Data Anda aman dan dijaga kerahasiaannya
                        </p>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-6">
                    <div className="flex items-start gap-3">
                      <Zap className="w-5 h-5 mt-1 text-teal-600 shrink-0 dark:text-teal-400" />
                      <div>
                        <h4 className="mb-1 font-bold text-slate-900 dark:text-white">Fast Action</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Diskusi langsung untuk memahami kebutuhan Anda
                        </p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              </motion.div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card className="p-8">
                <motion.form
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                  onSubmit={handleSubmit}
                >
                  {submitted && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="flex items-start gap-3 p-4 mb-6 border border-green-200 rounded-xl bg-green-50 dark:bg-green-950/30 dark:border-green-900/50"
                    >
                      <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="mb-1 font-bold text-green-900 dark:text-green-100">
                          Pesan Terkirim!
                        </h4>
                        <p className="text-sm text-green-700 dark:text-green-200">
                          Terima kasih atas pesan Anda. Saya akan segera menghubungi Anda.
                        </p>
                      </div>
                    </motion.div>
                  )}

                  <div className="space-y-6">
                    {/* Name Field */}
                    <div>
                      <label htmlFor="name" className="block mb-2 text-sm font-medium text-slate-900 dark:text-white">
                        Nama Lengkap
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-lg border bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-all focus:outline-none focus:ring-2 focus:ring-teal-500 ${
                          errors.name
                            ? "border-red-500 dark:border-red-500"
                            : "border-slate-200 dark:border-slate-600"
                        }`}
                        placeholder="Masukkan nama Anda"
                      />
                      {errors.name && (
                        <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email Field */}
                    <div>
                      <label htmlFor="email" className="block mb-2 text-sm font-medium text-slate-900 dark:text-white">
                        Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-lg border bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-all focus:outline-none focus:ring-2 focus:ring-teal-500 ${
                          errors.email
                            ? "border-red-500 dark:border-red-500"
                            : "border-slate-200 dark:border-slate-600"
                        }`}
                        placeholder="your@email.com"
                      />
                      {errors.email && (
                        <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Subject Field */}
                    <div>
                      <label htmlFor="subject" className="block mb-2 text-sm font-medium text-slate-900 dark:text-white">
                        Subjek
                      </label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-lg border bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-all focus:outline-none focus:ring-2 focus:ring-teal-500 ${
                          errors.subject
                            ? "border-red-500 dark:border-red-500"
                            : "border-slate-200 dark:border-slate-600"
                        }`}
                        placeholder="Tentang apa pesan ini?"
                      />
                      {errors.subject && (
                        <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                          {errors.subject}
                        </p>
                      )}
                    </div>

                    {/* Message Field */}
                    <div>
                      <label htmlFor="message" className="block mb-2 text-sm font-medium text-slate-900 dark:text-white">
                        Pesan
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={5}
                        className={`w-full px-4 py-3 rounded-lg border bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-all focus:outline-none focus:ring-2 focus:ring-teal-500 resize-none ${
                          errors.message
                            ? "border-red-500 dark:border-red-500"
                            : "border-slate-200 dark:border-slate-600"
                        }`}
                        placeholder="Deskripsikan kebutuhan Anda..."
                      />
                      {errors.message && (
                        <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    {/* Submit Button */}
                    <motion.button
                      type="submit"
                      disabled={loading}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex items-center justify-center w-full gap-2 px-6 py-3 font-semibold text-white transition-all rounded-lg bg-linear-to-r from-teal-600 to-teal-700 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {loading ? (
                        <>
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity }}
                            className="w-5 h-5 border-2 border-white rounded-full border-t-transparent"
                          />
                          Mengirim...
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5" />
                          Kirim Pesan
                        </>
                      )}
                    </motion.button>
                  </div>
                </motion.form>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
