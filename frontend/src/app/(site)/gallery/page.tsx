"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GALLERY_ITEMS } from "@/lib/data";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

const CATEGORIES: Array<{ value: string; label: string }> = [
  { value: "all", label: "All" },
  { value: "bridal", label: "Bridal" },
  { value: "makeup", label: "Makeup" },
  { value: "party", label: "Party" },
  { value: "hairstyling", label: "Hairstyling" },
  { value: "beauty", label: "Beauty" },
  { value: "students", label: "Students" },
  { value: "academy", label: "Academy" },
  { value: "before-after", label: "Before & After" },
  { value: "events", label: "Events" },
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const filtered =
    activeCategory === "all"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => setLightboxOpen(false);
  const nextImage = () =>
    setLightboxIndex((i) => (i + 1) % filtered.length);
  const prevImage = () =>
    setLightboxIndex(
      (i) => (i - 1 + filtered.length) % filtered.length,
    );

  return (
    <div className="py-16">
      <Container>
        <SectionHeading
          title="Gallery"
          subtitle="A visual portfolio of bridal transformations, makeup artistry, beauty work, and academy moments."
          align="center"
        />

        <div className="mt-10 flex flex-wrap gap-2 justify-center">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveCategory(cat.value)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                activeCategory === cat.value
                  ? "bg-foreground text-background"
                  : "bg-cream text-muted hover:bg-cream/80"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="py-20 text-center text-muted">
            No images in this category yet.
          </div>
        ) : (
          <>
            <motion.div
              className="mt-8 grid grid-cols-2 gap-2 sm:gap-4 md:grid-cols-3 lg:grid-cols-4"
              initial="hidden"
              animate="visible"
              variants={{
                visible: {
                  transition: { staggerChildren: 0.06 },
                },
              }}
            >
              {filtered.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: i * 0.03 }}
                >
                  <button
                    onClick={() => openLightbox(i)}
                    className="relative block aspect-square w-full overflow-hidden rounded-lg bg-cream"
                  >
                    <Image
                      src={item.image || "https://placehold.co/400x400/f5f0e6/333333?text=Pending"}
                      alt={item.title}
                      fill
                      className="object-cover object-center transition-transform duration-300 hover:scale-105"
                      sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 25vw"
                    />
                  </button>
                </motion.div>
              ))}
            </motion.div>

            <AnimatePresence>
              {lightboxOpen && (
                <motion.div
                  className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={closeLightbox}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") closeLightbox();
                    if (e.key === "ArrowLeft") prevImage();
                    if (e.key === "ArrowRight") nextImage();
                  }}
                  tabIndex={0}
                >
                  <motion.div
                    className="relative max-w-5xl max-h-[90vh]"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Image
                      src={filtered[lightboxIndex]?.image || "https://placehold.co/800x600/f5f0e6/333333?text=Pending"}
                      alt={filtered[lightboxIndex]?.title || "Gallery image"}
                      width={800}
                      height={600}
                      className="rounded-lg object-contain"
                    />
                    <div className="mt-2 text-center">
                      <h3 className="text-sm font-medium text-white">
                        {filtered[lightboxIndex]?.title || ""}
                      </h3>
                      {filtered[lightboxIndex]?.description && (
                        <p className="mt-1 text-xs text-gray-300">
                          {filtered[lightboxIndex].description}
                        </p>
                      )}
                    </div>

                    {filtered.length > 1 && (
                      <>
                        <button
                          onClick={prevImage}
                          className="absolute top-1/2 left-2 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
                        >
                          <ChevronLeft size={20} />
                        </button>
                        <button
                          onClick={nextImage}
                          className="absolute top-1/2 right-2 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
                        >
                          <ChevronRight size={20} />
                        </button>
                      </>
                    )}
                  </motion.div>

                  <button
                    onClick={closeLightbox}
                    className="absolute top-4 right-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
                  >
                    <X size={20} />
                  </button>
                  <p className="absolute bottom-4 text-center text-xs text-gray-400">
                    {lightboxIndex + 1} / {filtered.length}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </>
        )}
      </Container>
    </div>
  );
}
