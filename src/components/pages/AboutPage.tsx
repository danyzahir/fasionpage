import React, { useState } from 'react';
import { ShieldCheck, Award, HeartHandshake, Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';

export const AboutPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-slate-50 py-12 min-h-screen">
      <div className="container space-y-16">
        
        {/* Brand Hero */}
        <div className="bg-white rounded-3xl p-8 md:p-14 border border-slate-200 shadow-md grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6 text-left">
            <span className="text-xs font-bold text-[#0275d8] uppercase tracking-wider">About Our Store</span>
            <h1 className="text-3xl md:text-5xl font-extrabold font-serif text-slate-900 leading-tight">
              Redefining Modern Fashion & Luxury Quality
            </h1>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed">
              Founded with a passion for timeless style, PressMart brings together premium leathercraft, high-grade textiles, and modern aesthetic designs to craft apparel and accessories built to last.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-4 border-t border-slate-100">
              <div>
                <span className="text-3xl font-black text-[#0275d8]">150k+</span>
                <p className="text-xs text-slate-500 font-medium">Happy Customers</p>
              </div>
              <div>
                <span className="text-3xl font-black text-[#0275d8]">24+</span>
                <p className="text-xs text-slate-500 font-medium">Countries Shipped</p>
              </div>
              <div>
                <span className="text-3xl font-black text-[#0275d8]">99.8%</span>
                <p className="text-xs text-slate-500 font-medium">Satisfaction Rate</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 aspect-square rounded-2xl overflow-hidden shadow-xl border-4 border-white">
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80"
              alt="PressMart Storefront"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* 3 Core Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm text-left space-y-4">
            <div className="w-12 h-12 rounded-xl bg-sky-50 text-[#0275d8] flex items-center justify-center">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Uncompromised Quality</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Every stitch, zipper, and fabric choice is rigorously field-tested to ensure top-tier longevity and comfort.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm text-left space-y-4">
            <div className="w-12 h-12 rounded-xl bg-sky-50 text-[#0275d8] flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Ethical Craftsmanship</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              We partner directly with certified workshops and sustainable tanneries adhering to fair labor practices.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm text-left space-y-4">
            <div className="w-12 h-12 rounded-xl bg-sky-50 text-[#0275d8] flex items-center justify-center">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">24/7 Dedicated Support</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Our customer success team is available around the clock to assist you with sizing, orders, and returns.
            </p>
          </div>
        </div>

        {/* Contact Form Section */}
        <div className="bg-white rounded-3xl p-8 md:p-12 border border-slate-200 shadow-md grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-6 text-left">
            <span className="text-xs font-bold text-[#0275d8] uppercase tracking-wider">Get in Touch</span>
            <h2 className="text-3xl font-extrabold font-serif text-slate-900">We'd Love to Hear From You</h2>
            <p className="text-xs text-slate-500 leading-relaxed">
              Have questions about an order, wholesale inquiries, or general feedback? Send us a message!
            </p>

            <div className="space-y-4 text-xs">
              <div className="flex items-center gap-3 text-slate-700">
                <MapPin className="w-5 h-5 text-[#0275d8] shrink-0" />
                <span>123 Fashion Street, Fifth Avenue, New York, NY 10001</span>
              </div>
              <div className="flex items-center gap-3 text-slate-700">
                <Phone className="w-5 h-5 text-[#0275d8] shrink-0" />
                <span>+(05) 4567 890</span>
              </div>
              <div className="flex items-center gap-3 text-slate-700">
                <Mail className="w-5 h-5 text-[#0275d8] shrink-0" />
                <span>support@pressmart.com</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-slate-50 p-6 md:p-8 rounded-2xl border border-slate-200 text-left">
            {submitted ? (
              <div className="text-center py-12 space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
                <h3 className="text-lg font-bold text-slate-900">Message Sent Successfully!</h3>
                <p className="text-xs text-slate-500">Thank you for reaching out. Our team will get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">Your Name</label>
                    <input type="text" className="w-full p-2.5 bg-white border border-slate-200 rounded-lg text-xs" required />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">Email Address</label>
                    <input type="email" className="w-full p-2.5 bg-white border border-slate-200 rounded-lg text-xs" required />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Subject</label>
                  <input type="text" className="w-full p-2.5 bg-white border border-slate-200 rounded-lg text-xs" required />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Message</label>
                  <textarea rows={4} className="w-full p-2.5 bg-white border border-slate-200 rounded-lg text-xs" required />
                </div>
                <button type="submit" className="bg-[#0275d8] text-white px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-wider hover:bg-sky-700 transition-colors flex items-center gap-2 shadow-md">
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
