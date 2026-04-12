/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  ShoppingBag, 
  FileEdit, 
  Gift, 
  PartyPopper, 
  CheckCircle, 
  ArrowLeft, 
  ArrowRight, 
  Camera, 
  Quote 
} from "lucide-react";

export default function App() {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    initial: { opacity: 0 },
    whileInView: { opacity: 1 },
    viewport: { once: true },
    transition: { staggerChildren: 0.2 }
  };

  return (
    <div className="bg-surface text-on-surface font-body selection:bg-primary-container selection:text-on-primary-container min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-surface/70 backdrop-blur-md shadow-editorial flex justify-between items-center px-6 md:px-12 py-6 max-w-full mx-auto">
        <div className="font-headline font-black text-2xl tracking-tighter text-primary">The Junk Bug</div>
        <div className="hidden md:flex items-center gap-8">
          <a className="font-headline text-lg tracking-tight uppercase text-primary border-b border-primary pb-1 hover:text-primary transition-colors duration-300" href="#collections">Collections</a>
          <a className="font-headline text-lg tracking-tight uppercase text-primary-container hover:text-primary transition-colors duration-300" href="#story">Our Story</a>
          <a className="font-headline text-lg tracking-tight uppercase text-primary-container hover:text-primary transition-colors duration-300" href="#custom">Custom Orders</a>
        </div>
        <div className="flex items-center gap-6">
          <button className="relative group">
            <ShoppingBag className="text-primary scale-110" size={24} />
            <span className="absolute -top-2 -right-2 bg-tertiary text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">0</span>
          </button>
          <a className="hidden md:block bg-primary text-on-primary px-6 py-2 font-label text-sm uppercase tracking-widest hover:bg-primary-container transition-all active:scale-95 duration-200" href="#contact">Contact Us</a>
        </div>
      </nav>

      {/* Header */}
      <header className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 md:px-12 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
          <motion.div 
            className="w-full lg:w-1/2 z-10"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="font-label text-sm uppercase tracking-[0.3em] text-tertiary mb-6 block">Hilton Head Island, SC</span>
            <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl text-primary leading-[1.1] mb-8 font-black">
              Handcrafted <br/><span className="italic font-normal">Coastal Treasures</span>
            </h1>
            <p className="text-on-surface-variant text-lg md:text-xl max-w-lg mb-10 leading-relaxed font-light">
              Elevating the natural beauty of the Lowcountry through artisan decoupage and gilded oyster shell artistry. Every piece tells a story of the shore.
            </p>
            <div className="flex flex-wrap gap-4">
              <a className="bg-primary text-on-primary px-10 py-4 font-label text-sm uppercase tracking-widest hover:opacity-90 transition-all" href="#collections">Explore the Shop</a>
              <a className="border border-outline-variant px-10 py-4 font-label text-sm uppercase tracking-widest hover:bg-surface-container-low transition-all" href="#custom">Custom Request</a>
            </div>
          </motion.div>
          <motion.div 
            className="w-full lg:w-1/2 relative flex gap-4 md:gap-8 items-start"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="w-1/2 mt-12">
              <img 
                className="w-full h-[400px] object-cover rounded-lg editorial-shadow" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAbajC6QVXiLsw3glDN8l8MPboH3M4wkHLIjueUDYdWkqUtB-uGYZegLYWogVU_OZpEJlIg9_aQKfpnH4dg0YHKBvWg6e9sRTsLgiIMjD9aOezNUBZEKTPfW5y1I3a74ZX4YtyHyryk5vP3o4S88KgfuiQ2A3hdzLUEwYwquRBQrMY9avhKeK9dTAL7vLlPTM48aD4ChiCzDCi6SKU81tFqdn27Qfc_gU6e-wpJBwJmveDAkfqGlxrzCsjsnCozE32DjEx6eT4Tdg" 
                alt="Handcrafted gilded oyster shell dish"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="w-1/2">
              <img 
                className="w-full h-[500px] object-cover rounded-lg editorial-shadow" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBiWcGN5cwgdxRhS64qZatuECXhHtxR17OykX7bg_7NocxqXgjUFJIlvWUJCDyxSOQUQR9cXHw8ZLBzPcOT16jkBZAn40Ou5_iBvt4Kxdbms3Ej66tnyuApPezxB6QQSgw9xxZvN7IZVWuZP7QLR2TiYjhQ4cf5XvSlY5vjqSsDXQ1UIybEryPafVO103sWLMG5sdPXQGUdWibitCl2C2DYPSpgnE9OBT-IMmFUZ7VE0N1tw9zFzBWchvS0VK4gKDXp4FW7_ixPXA" 
                alt="Artisan applying gold leaf"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        </div>
      </header>

      {/* Story Section */}
      <section className="py-24 bg-surface-container-low" id="story">
        <div className="max-w-5xl mx-auto px-6 md:px-12 flex flex-col md:flex-row gap-16 items-center">
          <motion.div className="w-full md:w-2/5" {...fadeIn}>
            <div className="relative">
              <div className="absolute -inset-4 border border-outline-variant/30 translate-x-4 translate-y-4"></div>
              <img 
                className="relative w-full aspect-[4/5] object-cover rounded-sm" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBhWAXjDxfPzkED8lSyB5VDp4HZnH6aFGmT8ARjz1ZsrWw0ukz9HB9xJSH-X_Ce9e8Gy4UHGbZhA6RB6KQWHwzAWMxsz32UFayPr3jhGyxleu7fYFtt5FkddcDWP0gJj0s37uAODtEApkYtYGUozVt68hVKFFf-jzdewpOUhzLUfZKyVcQK2dAaexugrQTjLZsBd4pRHxmoZQYe626SCAtZGPe4u60AVjyfgYVhnmA1lzIduNkl9GQB_ALUEHDlHt0GTcnQyzvHQw" 
                alt="Artisan Sarah Jane"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
          <motion.div className="w-full md:w-3/5" {...fadeIn} transition={{ delay: 0.2 }}>
            <span className="font-label text-sm uppercase tracking-[0.2em] text-tertiary mb-4 block">A Note from the Maker</span>
            <h2 className="font-headline text-4xl md:text-5xl text-primary mb-8">Inspired by the Tides</h2>
            <div className="space-y-6 text-on-surface-variant text-lg leading-relaxed font-light italic">
              <p>"The Junk Bug began as a love letter to the Hilton Head coastline. Every shell I find is a unique canvas, shaped by the Atlantic and refined by hand in my studio."</p>
              <p className="not-italic">From my family's dinner table to your most cherished celebrations, these treasures are meant to bring a piece of the Lowcountry's serene soul into your home. Thank you for supporting local artistry.</p>
            </div>
            <div className="mt-10 font-headline text-2xl text-primary">— Sarah Jane</div>
          </motion.div>
        </div>
      </section>

      {/* Collections Section */}
      <section className="py-32 px-6 md:px-12" id="collections">
        <div className="max-w-7xl mx-auto">
          <motion.div className="flex justify-between items-end mb-16" {...fadeIn}>
            <div className="max-w-xl">
              <span className="font-label text-sm uppercase tracking-widest text-tertiary mb-4 block">Curated Design</span>
              <h2 className="font-headline text-5xl text-primary leading-tight">Seasonal Collections</h2>
            </div>
          </motion.div>
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
          >
            {[
              { title: "Decoupage Shells", subtitle: "Timeless Florals & Chinoiserie", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDI9ExyHH1PSYQ_zI4msE1ZvHiSVeUNVitW8HbO6rAzgL4NdiB6jl9NW5ts3V4FLnX7iEYElMToPvrQtkdc6F4oFVCDe68jsO2uUCUjX_mN-xdN13NoaH7dn2CHik3EyegZM86Y4Ee-E-1zma1Dj3oc1m3m5rQj_VCGMsw8UqOw2HCQeXVNliQHJ8HCE5cMlx3wJYmhKByhpwrk-WPrx-Y_Yq_mSxlTJLltxZa_jvAw9Xk8s1JqAMqaMl8YmgrzObFDyTC9YahrhQ", delay: 0 },
              { title: "Gilded Dishes", subtitle: "Pure 24k Gold Accents", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAvdkYES1vGAWJetuL2TvMbiX_-cTf9Bcanhe4OhESLNZMBxVVHzThMWO9mv8JNRcYBJyfCGCX20U1i7qyxHRA202KlVqZh0sbuodE2FCYeGZJORydhppzx_bqOSZ5cgX924xXBBr9MwNd9mwPy-n63h0dXmzCzhpqUZHFjozg6qDmp5WR0oJeRxgEinBcM1qktMbJjfj4f-e-aU1rxWhkJyrZQewfsMItNoUjvBIn2wxw7iHcW_GXW2XS4Y59NMf5IwY13O7_q6g", delay: 12 },
              { title: "Bespoke Favors", subtitle: "Memorable Guest Keepsakes", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDpJ91PsRLmqrMFgqZl4oiFHrwSt9QbKZx9z_17pVBuPCnyfc_zRP4YuPmKf52-p51NahdDwp7zsw-qXplXXFhWHPSYPcMF0FqZo2ASnaRE0OuTFhFsvv_MKkrj0MLZt9-H6OYz-QPc1Enb8F-ZHtVj9yX3gqu5z9DbjW4i3C73ENRR0YFIdTtwgOtH7VSpveXO5cLsowpWZvDThEGfuPATkwj319t6s0Uj9VlURhvsX5R-hXr_lgEayt9Yvdy5_j7-CUP6e8yFeA", delay: 0 }
            ].map((item, idx) => (
              <motion.div 
                key={idx} 
                className={`group cursor-pointer ${idx === 1 ? 'md:mt-12' : ''}`}
                variants={fadeIn}
              >
                <div className="overflow-hidden mb-6">
                  <img 
                    className="w-full aspect-[3/4] object-cover group-hover:scale-105 transition-transform duration-700" 
                    src={item.img} 
                    alt={item.title}
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h3 className="font-headline text-2xl text-primary mb-2">{item.title}</h3>
                <p className="text-tertiary font-label text-xs uppercase tracking-widest">{item.subtitle}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Custom Section */}
      <section className="py-32 bg-surface-container-highest" id="custom">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div {...fadeIn}>
            <span className="font-label text-sm uppercase tracking-widest text-primary mb-6 block">Personalized Artistry</span>
            <h2 className="font-headline text-5xl text-primary mb-8 leading-tight">Custom Portrait <br/>Heirlooms</h2>
            <p className="text-on-surface-variant text-lg mb-12 leading-relaxed">
              Transform your precious memories into wearable or displayable art. We hand-paint or decoupage custom pet and family portraits onto selected large oyster shells, creating a one-of-a-kind heirloom.
            </p>
            <div className="space-y-8">
              {[
                { num: "01", title: "Follow Us", desc: "Find us on Instagram @thejunkbug to see current custom openings." },
                { num: "02", title: "Send Photos", desc: "DM us clear, high-resolution images of your subject." },
                { num: "03", title: "Artisan Review", desc: "We'll discuss size, gilding options, and turnaround time." },
                { num: "04", title: "Direct Order", desc: "Secure your spot via Venmo or PayPal directly through DMs." }
              ].map((step, idx) => (
                <div key={idx} className="flex gap-6 items-start">
                  <span className="font-headline text-3xl text-primary opacity-30">{step.num}</span>
                  <div>
                    <h4 className="font-bold text-primary mb-2">{step.title}</h4>
                    <p className="text-on-surface-variant">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div className="relative" {...fadeIn} transition={{ delay: 0.3 }}>
            <img 
              className="w-full aspect-square object-cover rounded-xl editorial-shadow" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAytcP2xC-UUAED63sWpyYtSb_eI4JDgmVcZ_j-aaX4XlzrMtcnUBJiNMdBei61uyuGVXomzKShDVkV57OJYDW7zOfZC88_iggHz9igOoHHdBWsD_pb-vb8rD1cL7FJXg40sTroXX16_i7EqhOthVr_CLtRwFwsf2F-_36KXRNAKwWFriOLh2Q8WX4xtN1l2_h8HBV0Saj9sIPsc1QNBAZHz34bEb2GDbwFzIFu1_eqCdv7Ao5aMr0AY-yz2kDVcnlr0HIJ4IqDgQ" 
              alt="Custom pet portrait on oyster shell"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-8 -left-8 bg-surface p-8 max-w-[280px] editorial-shadow hidden md:block">
              <p className="font-headline text-lg italic text-primary">"The detail in the portrait of our Golden Retriever is absolutely breathtaking."</p>
              <p className="mt-4 font-label text-xs uppercase tracking-widest text-tertiary">— Megan K.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Wedding Section */}
      <section className="py-32 px-6 md:px-12 bg-surface">
        <div className="max-w-7xl mx-auto">
          <motion.div className="text-center mb-20" {...fadeIn}>
            <span className="font-label text-sm uppercase tracking-[0.3em] text-tertiary mb-4 block">The Wedding Edit</span>
            <h2 className="font-headline text-5xl text-primary">Coastal Elegance for Your Big Day</h2>
          </motion.div>
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12"
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
          >
            {[
              { icon: <FileEdit size={32} />, title: "Place Cards", desc: "Hand-lettered calligraphy on gilded shells to guide your guests to their seats with coastal charm." },
              { icon: <Gift size={32} />, title: "Bridal Party Gifts", desc: "Individualized trinket dishes featuring the recipient's initials or favorite Lowcountry motif." },
              { icon: <PartyPopper size={32} />, title: "Bespoke Favors", desc: "Custom bulk orders of decoupage shells that capture the essence of your destination wedding." }
            ].map((item, idx) => (
              <motion.div key={idx} className="bg-surface-container-low p-10 flex flex-col items-center text-center" variants={fadeIn}>
                <div className="text-primary mb-6">{item.icon}</div>
                <h3 className="font-headline text-2xl text-primary mb-4">{item.title}</h3>
                <p className="text-on-surface-variant leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Bulk Section */}
      <section className="py-24 bg-primary text-on-primary">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeIn}>
              <h2 className="font-headline text-4xl md:text-5xl mb-8">Bulk & Custom Artistry</h2>
              <ul className="space-y-6">
                {[
                  "Wholesale opportunities for local boutiques",
                  "Corporate gifting suites with branded packaging",
                  "Custom event styling and centerpiece elements"
                ].map((text, idx) => (
                  <li key={idx} className="flex gap-4 items-center">
                    <CheckCircle className="text-on-primary-container" size={24} />
                    <span className="text-lg">{text}</span>
                  </li>
                ))}
              </ul>
              <button className="mt-12 border border-on-primary/30 px-10 py-4 font-label text-sm uppercase tracking-widest hover:bg-on-primary hover:text-primary transition-all">Enquire for Bulk</button>
            </motion.div>
            <motion.div className="grid grid-cols-2 gap-4" {...fadeIn} transition={{ delay: 0.3 }}>
              <img 
                className="w-full h-64 object-cover rounded-lg" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCN9q2rDMWU9k3_VhvtFjrY3TQKRftA4jZfVP7wajHIIKXlApOtvGWrnqUetOzKTSJl7-Iec44SP-Nu9IuU2oB3PCvmMK-8zDITWMPiZIgrJ4CN_chT7T9XKGzcnUDfPorj-H4cU4H-UM6Z3G19n9WQDG5dTZVxvYivVHwePFPpY3lw4nkmhZHaXpVW92oLNLh0zlyDeCnoaaNLpk77oN_VJkrOyduI_4PIm60BmrVs1VOGBp3RyQlDE5V6lpzHgPgUuNHWjX2icQ" 
                alt="Finished decoupage shells"
                referrerPolicy="no-referrer"
              />
              <img 
                className="w-full h-64 object-cover rounded-lg mt-8" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCJuEebbFWM3FJN5VduUa05aBv7exclTkGK5Fg_9nSAjVJ2T0pDRQ85Q6EC7BngGG-771m_SWCXYN_YfHGkzt8LfchFpNt_itPE-Sm_V_gOTbtUGJxz4aDHmG6Z3JqcCIivHMgbxXt6uvfhKlyG59gRqjmSErtzhwjXYUfjZSkJJLPY43hvgpTy87KxxclJlIHcUa8oz964DreDwQTx2SiXxk7tfHHGeWOQA1oEcyyq0igaHblXJWKRNeODV7weF8Gi-t12gYUWLQ" 
                alt="Packaging process"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Celebrations Section */}
      <section className="py-32 bg-surface-container-low overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-8">
            <h2 className="font-headline text-4xl text-primary text-center md:text-left">Life's Celebrations</h2>
            <div className="flex gap-2">
              <button className="w-12 h-12 rounded-full border border-outline-variant flex items-center justify-center hover:bg-surface transition-all">
                <ArrowLeft size={20} />
              </button>
              <button className="w-12 h-12 rounded-full border border-outline-variant flex items-center justify-center hover:bg-surface transition-all">
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
          <div className="flex gap-8 overflow-x-auto no-scrollbar pb-10">
            {[
              { title: "Bachelorettes", desc: "Host a shell-painting workshop or order custom favors for your tribe.", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBNnS4gCsy4lmRT8U2ja0u4LjLsTE2XmwPcr8MAuS5Hs2nfDA1FdJjBeaRC4AFvDK8L5237HUXHbdgo-1JWtcrNgAgzzZdgYIwBaWKSq6eIFpuEUkjl7prmQ8FRxcUhvpofq7dioco-ByeL2bYKD58fn7gz1EKDagEOcUWE_UIVUGt46Jt9Lv5tRjaMrKMTdkpOBOSJ3x67AHXj9d-EIBoAFz603wx__egS5KHKdOc_aoMi7KTZOmcld0u0WYkYMrx1XPEpw1v9hA" },
              { title: "Special Events", desc: "Gala favors and personalized gifts for milestones that matter.", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCrkX5JH_lanL-Vza4fDH8rEP_6SU7KRYz_Jp05sDEUvUbJh5jtkiRATrmbkmB3TsBZtcG8LKfRWCMEHNCJ8_-0PPQ05HcZuRNMGLaPS0zdgQpovIX_h81n-R2a63suNG0Ey2Wfgc2jTQXgdBID0ObNKjNcLqiGz4cdNmmYijQlpu2uVvxQf3aeQtuFvjy_oIbmr5mxl9EKbKk5Q9U97flQtILvaAs_rABh9y50U66i8ts0qAV_J5hf1XCRDNTXkl0H5mYFHE40_A" },
              { title: "Home Styling", desc: "The perfect final touch for your coastal mantle or bedside table.", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCE5Vi6A0al0f1IqcSbuUpY-2C-CkXB9wBj06ItpoErD4FktVSPOVfCsfVGSg7QERa7MdJD4i55oWyphTNwh5_zwnImxDH7agYjvRwzCWkZ5WsguTKn2f69CYhCmwJ2jQRSKYx3oBKn-RszpirbxWjVsg_w4-GIfXCdlpu97mJUmu9dSTOBkuPAzSk_5DRZmKjdaLXh7Batsc27uSp7PRyoSiXtSWqrrymQk4UqAqMZQiVkOSxYfiBjA1oshFwvYOYurXDW4NJjjA" }
            ].map((item, idx) => (
              <motion.div key={idx} className="min-w-[300px] md:min-w-[400px] bg-surface p-8 editorial-shadow" {...fadeIn} transition={{ delay: idx * 0.1 }}>
                <img className="w-full h-60 object-cover mb-8" src={item.img} alt={item.title} referrerPolicy="no-referrer" />
                <h3 className="font-headline text-2xl text-primary mb-2">{item.title}</h3>
                <p className="text-on-surface-variant">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Section */}
      <section className="py-20 bg-secondary-container">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <Camera className="mx-auto text-on-secondary-container mb-8" size={64} />
          <h2 className="font-headline text-4xl md:text-5xl text-on-secondary-container mb-8 font-black">Order Your Treasure on Instagram</h2>
          <p className="text-on-secondary-container text-xl mb-12 opacity-90">All pieces are handcrafted to order. Direct Message us to browse the latest inventory and start your custom journey.</p>
          <a className="inline-block bg-on-secondary-fixed text-on-secondary px-12 py-5 font-label text-sm uppercase tracking-[0.2em] hover:scale-105 transition-transform duration-300" href="https://instagram.com">Follow @thejunkbug</a>
        </div>
      </section>

      {/* Market Dates Section */}
      <section className="py-32 bg-surface">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-20">
          <motion.div {...fadeIn}>
            <h2 className="font-headline text-4xl text-primary mb-12">Local Market Dates</h2>
            <div className="space-y-0">
              {[
                { date: "Nov 12, 2024", title: "Coastal Holiday Market", loc: "Harbour Town, HHI" },
                { date: "Dec 02, 2024", title: "Artisan Winter Fair", loc: "Shelter Cove Park" },
                { date: "Jan 15, 2025", title: "Lowcountry Oyster Fest", loc: "Boone Hall Plantation" }
              ].map((item, idx) => (
                <div key={idx} className="py-8 flex justify-between items-center bg-surface border-b border-outline-variant/30">
                  <div>
                    <p className="text-tertiary font-label text-sm uppercase tracking-widest mb-1">{item.date}</p>
                    <h4 className="font-headline text-2xl text-primary">{item.title}</h4>
                  </div>
                  <p className="text-on-surface-variant">{item.loc}</p>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div className="bg-surface-container-highest p-12 flex flex-col justify-center items-center text-center" {...fadeIn} transition={{ delay: 0.3 }}>
            <Quote className="text-primary mb-8" size={48} />
            <p className="font-headline text-3xl text-primary leading-snug italic mb-8">"I received my custom pet portrait shell today and cried. It captures my sweet Charlie's essence perfectly. The gold leaf is so rich!"</p>
            <div className="w-12 h-[1px] bg-outline mb-6"></div>
            <p className="font-label text-sm uppercase tracking-widest text-tertiary">Katherine Moore, Savannah GA</p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-surface-container-highest w-full py-16 px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="font-headline font-bold text-primary text-xl">The Junk Bug</div>
        <div className="flex flex-wrap justify-center gap-10 font-body text-sm tracking-widest uppercase">
          <a className="text-tertiary hover:underline decoration-primary underline-offset-4 transition-opacity" href="#">Instagram</a>
          <a className="text-tertiary hover:underline decoration-primary underline-offset-4 transition-opacity" href="#">Privacy Policy</a>
          <a className="text-tertiary hover:underline decoration-primary underline-offset-4 transition-opacity" href="#">Wholesale</a>
        </div>
        <div className="font-body text-sm tracking-widest uppercase text-tertiary opacity-80">
          © 2024 The Junk Bug. Handcrafted in Hilton Head.
        </div>
      </footer>
    </div>
  );
}
