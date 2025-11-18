"use client";

import { motion } from "framer-motion";
import { useActionState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle, Clock, Shield, Zap, AlertCircle } from "lucide-react";
import { AnimatedBackground } from "@/src/components/ui/AnimatedBackground";
import { Card } from "@/src/components/ui/Card";
import { Badge } from "@/src/components/ui/Badge";
import { Button } from "@/src/components/ui/Button";
import { SectionHeader } from "@/src/components/ui/SectionHeader";
import { submitContactForm } from "../actions/contact";

export default function ContactPage() {
  // Use React 19's useActionState for progressive enhancement
  const [state, formAction, isPending] = useActionState(submitContactForm, null);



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
                  action={formAction}
                >
                  {/* Success Message */}
                  {state?.success && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex items-start gap-3 p-4 mb-6 border border-green-200 rounded-xl bg-green-50 dark:bg-green-950/30 dark:border-green-900/50"
                    >
                      <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="mb-1 font-bold text-green-900 dark:text-green-100">
                          Pesan Terkirim!
                        </h4>
                        <p className="text-sm text-green-700 dark:text-green-200">
                          {state.message}
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {/* Error Message */}
                  {state?.errors?._form && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex items-start gap-3 p-4 mb-6 border border-red-200 rounded-xl bg-red-50 dark:bg-red-950/30 dark:border-red-900/50"
                    >
                      <AlertCircle className="w-6 h-6 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="mb-1 font-bold text-red-900 dark:text-red-100">
                          Error
                        </h4>
                        <p className="text-sm text-red-700 dark:text-red-200">
                          {state.errors._form[0]}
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
                        required
                        minLength={2}
                        maxLength={100}
                        className={`w-full px-4 py-3 rounded-lg border bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-all focus:outline-none focus:ring-2 focus:ring-teal-500 ${
                          state?.errors?.name
                            ? "border-red-500 dark:border-red-500"
                            : "border-slate-200 dark:border-slate-600"
                        }`}
                        placeholder="Masukkan nama Anda"
                        aria-invalid={state?.errors?.name ? 'true' : 'false'}
                        aria-describedby={state?.errors?.name ? 'name-error' : undefined}
                      />
                      {state?.errors?.name && (
                        <p id="name-error" className="mt-1 text-sm text-red-600 dark:text-red-400">
                          {state.errors.name[0]}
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
                        required
                        maxLength={255}
                        className={`w-full px-4 py-3 rounded-lg border bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-all focus:outline-none focus:ring-2 focus:ring-teal-500 ${
                          state?.errors?.email
                            ? "border-red-500 dark:border-red-500"
                            : "border-slate-200 dark:border-slate-600"
                        }`}
                        placeholder="your@email.com"
                        aria-invalid={state?.errors?.email ? 'true' : 'false'}
                        aria-describedby={state?.errors?.email ? 'email-error' : undefined}
                      />
                      {state?.errors?.email && (
                        <p id="email-error" className="mt-1 text-sm text-red-600 dark:text-red-400">
                          {state.errors.email[0]}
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
                        required
                        minLength={5}
                        maxLength={200}
                        className={`w-full px-4 py-3 rounded-lg border bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-all focus:outline-none focus:ring-2 focus:ring-teal-500 ${
                          state?.errors?.subject
                            ? "border-red-500 dark:border-red-500"
                            : "border-slate-200 dark:border-slate-600"
                        }`}
                        placeholder="Tentang apa pesan ini?"
                        aria-invalid={state?.errors?.subject ? 'true' : 'false'}
                        aria-describedby={state?.errors?.subject ? 'subject-error' : undefined}
                      />
                      {state?.errors?.subject && (
                        <p id="subject-error" className="mt-1 text-sm text-red-600 dark:text-red-400">
                          {state.errors.subject[0]}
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
                        required
                        minLength={10}
                        maxLength={5000}
                        rows={5}
                        className={`w-full px-4 py-3 rounded-lg border bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-all focus:outline-none focus:ring-2 focus:ring-teal-500 resize-none ${
                          state?.errors?.message
                            ? "border-red-500 dark:border-red-500"
                            : "border-slate-200 dark:border-slate-600"
                        }`}
                        placeholder="Deskripsikan kebutuhan Anda..."
                        aria-invalid={state?.errors?.message ? 'true' : 'false'}
                        aria-describedby={state?.errors?.message ? 'message-error' : undefined}
                      />
                      {state?.errors?.message && (
                        <p id="message-error" className="mt-1 text-sm text-red-600 dark:text-red-400">
                          {state.errors.message[0]}
                        </p>
                      )}
                    </div>

                    {/* Submit Button */}
                    <motion.button
                      type="submit"
                      disabled={isPending}
                      whileHover={{ scale: isPending ? 1 : 1.02 }}
                      whileTap={{ scale: isPending ? 1 : 0.98 }}
                      className="flex items-center justify-center w-full gap-2 px-6 py-3 font-semibold text-white transition-all rounded-lg bg-linear-to-r from-teal-600 to-teal-700 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2"
                      aria-busy={isPending}
                    >
                      {isPending ? (
                        <>
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            className="w-5 h-5 border-2 border-white rounded-full border-t-transparent"
                            aria-hidden="true"
                          />
                          <span>Mengirim...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5" aria-hidden="true" />
                          <span>Kirim Pesan</span>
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
