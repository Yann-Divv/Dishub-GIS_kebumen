import { Head, Link, usePage } from '@inertiajs/react';
import {
    ArrowRight,
    CheckCircle2,
    ClipboardList,
    HelpCircle,
    Lightbulb,
    MapPin,
    MessageSquareText,
    Route,
    Send,
    ShieldCheck,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useState } from 'react';
import { Autoplay, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Button } from '@/components/ui/button';

const heroSlides = [
    {
        eyebrow: 'Layanan publik Kabupaten Kebumen',
        title: (
            <>
                Jalan terang,
                <br />
                Kebumen nyaman.
            </>
        ),
        description:
            'Laporkan lampu penerangan jalan yang rusak agar dapat ditindaklanjuti dengan cepat dan transparan.',
        icon: Lightbulb,
        gradient: 'from-slate-950 via-blue-950 to-cyan-700',
        glow: 'bg-cyan-300/20',
        iconGradient: 'from-cyan-200 to-blue-400',
        iconText: 'text-blue-950',
    },
    {
        eyebrow: 'Pelaporan mudah tanpa akun',
        title: (
            <>
                Tandai lokasi,
                <br />
                kirim laporannya.
            </>
        ),
        description:
            'Pilih titik kerusakan langsung dari peta, lengkapi informasi, dan dapatkan nomor tiket untuk memantau prosesnya.',
        icon: MapPin,
        gradient: 'from-indigo-950 via-violet-900 to-fuchsia-700',
        glow: 'bg-fuchsia-300/20',
        iconGradient: 'from-fuchsia-200 to-violet-400',
        iconText: 'text-violet-950',
    },
    {
        eyebrow: 'Status laporan dapat dipantau',
        title: (
            <>
                Dari laporan,
                <br />
                menuju penyelesaian.
            </>
        ),
        description:
            'Pantau perkembangan pengaduan melalui nomor tiket dan bantu pemerintah daerah menjaga jalan tetap aman.',
        icon: Route,
        gradient: 'from-stone-950 via-amber-950 to-orange-700',
        glow: 'bg-amber-300/20',
        iconGradient: 'from-amber-200 to-orange-400',
        iconText: 'text-amber-950',
    },
];

const reportingSteps = [
    {
        icon: MapPin,
        title: 'Tandai Lokasi',
        description:
            'Buka peta dan pilih titik lampu jalan yang mengalami kerusakan.',
        accent: 'bg-blue-100 text-blue-700 group-hover:bg-blue-600 group-hover:text-white',
        label: 'text-blue-700',
    },
    {
        icon: MessageSquareText,
        title: 'Jelaskan Masalah',
        description:
            'Isi kategori, detail kerusakan, dan lampirkan foto pendukung.',
        accent: 'bg-violet-100 text-violet-700 group-hover:bg-violet-600 group-hover:text-white',
        label: 'text-violet-700',
    },
    {
        icon: Send,
        title: 'Kirim Pengaduan',
        description:
            'Kirim laporan dan simpan nomor tiket untuk memantau prosesnya.',
        accent: 'bg-amber-100 text-amber-700 group-hover:bg-amber-500 group-hover:text-white',
        label: 'text-amber-700',
    },
    {
        icon: CheckCircle2,
        title: 'Pantau Penyelesaian',
        description:
            'Gunakan nomor tiket untuk melihat perkembangan penanganan.',
        accent: 'bg-rose-100 text-rose-700 group-hover:bg-rose-600 group-hover:text-white',
        label: 'text-rose-700',
    },
];

const faqs = [
    {
        question: 'Apakah laporan dapat dibuat tanpa login?',
        answer: 'Ya. Warga dapat membuat dan melacak pengaduan tanpa membuat akun.',
    },
    {
        question: 'Informasi apa saja yang perlu disiapkan?',
        answer: 'Siapkan lokasi kerusakan, kategori masalah, deskripsi singkat, serta foto apabila tersedia.',
    },
    {
        question: 'Bagaimana cara memantau laporan?',
        answer: 'Gunakan menu Cek Pengaduan dan masukkan nomor tiket yang diperoleh setelah laporan dikirim.',
    },
    {
        question: 'Berapa lama laporan akan ditangani?',
        answer: 'Waktu penanganan bergantung pada kondisi lokasi dan tingkat kerusakan. Status terbaru dapat dilihat melalui nomor tiket.',
    },
];

export default function Welcome() {
    const { name } = usePage().props;
    const [openFaq, setOpenFaq] = useState<number | null>(0);
    const prefersReducedMotion = useReducedMotion();
    const reveal = prefersReducedMotion
        ? {}
        : {
              initial: { opacity: 0, y: 24 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true, amount: 0.2 },
              transition: { duration: 0.55 },
          };

    return (
        <>
            <Head title="Home" />

            <main className="overflow-hidden bg-background">
                <section className="relative isolate overflow-hidden">
                    <Swiper
                        modules={[Autoplay, Pagination]}
                        autoplay={
                            prefersReducedMotion
                                ? false
                                : {
                                      delay: 5500,
                                      disableOnInteraction: false,
                                      pauseOnMouseEnter: true,
                                  }
                        }
                        pagination={{ clickable: true }}
                        loop
                        speed={850}
                        className="home-swiper"
                    >
                        {heroSlides.map(
                            ({
                                eyebrow,
                                title,
                                description,
                                icon: Icon,
                                gradient,
                                glow,
                                iconGradient,
                                iconText,
                            }) => (
                                <SwiperSlide key={eyebrow}>
                                    <div
                                        className={`relative isolate min-h-[620px] overflow-hidden bg-gradient-to-br ${gradient}`}
                                    >
                                        <div
                                            aria-hidden="true"
                                            className="absolute -top-40 right-0 size-[34rem] rounded-full border border-white/10"
                                        />
                                        <div
                                            aria-hidden="true"
                                            className={`absolute top-24 left-[8%] size-64 rounded-full ${glow} blur-3xl`}
                                        />

                                        <div className="mx-auto grid min-h-[620px] max-w-7xl items-center gap-12 px-5 py-20 text-white sm:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:py-28">
                                            <motion.div
                                                initial={
                                                    prefersReducedMotion
                                                        ? false
                                                        : {
                                                              opacity: 0,
                                                              y: 28,
                                                          }
                                                }
                                                whileInView={{
                                                    opacity: 1,
                                                    y: 0,
                                                }}
                                                viewport={{ once: true }}
                                                transition={{ duration: 0.65 }}
                                                className="max-w-2xl"
                                            >
                                                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-white/90">
                                                    <MapPin className="size-3.5" />
                                                    {eyebrow}
                                                </span>
                                                <h1 className="mt-7 text-4xl leading-tight font-semibold tracking-tight sm:text-5xl lg:text-6xl">
                                                    {title}
                                                </h1>
                                                <p className="mt-5 max-w-xl text-base leading-7 text-white/75 sm:text-lg">
                                                    {name} — {description}
                                                </p>
                                                <div className="mt-8 flex flex-wrap gap-3">
                                                    <motion.div
                                                        whileHover={
                                                            prefersReducedMotion
                                                                ? undefined
                                                                : {
                                                                      y: -2,
                                                                      scale: 1.02,
                                                                  }
                                                        }
                                                        whileTap={
                                                            prefersReducedMotion
                                                                ? undefined
                                                                : {
                                                                      scale: 0.98,
                                                                  }
                                                        }
                                                    >
                                                        <Button
                                                            size="lg"
                                                            className="h-12 bg-white px-6 text-base text-slate-950 hover:bg-white/90"
                                                            asChild
                                                        >
                                                            <Link href="/lapor">
                                                                Laporkan
                                                                Sekarang
                                                                <ArrowRight className="size-5" />
                                                            </Link>
                                                        </Button>
                                                    </motion.div>
                                                    <Button
                                                        size="lg"
                                                        variant="outline"
                                                        className="h-12 border-white/30 bg-white/10 px-5 text-base text-white hover:bg-white/20 hover:text-white"
                                                        asChild
                                                    >
                                                        <Link href="/lacak">
                                                            <ClipboardList className="size-5" />
                                                            Cek Pengaduan
                                                        </Link>
                                                    </Button>
                                                </div>
                                            </motion.div>

                                            <motion.div
                                                initial={
                                                    prefersReducedMotion
                                                        ? false
                                                        : {
                                                              opacity: 0,
                                                              scale: 0.92,
                                                          }
                                                }
                                                whileInView={{
                                                    opacity: 1,
                                                    scale: 1,
                                                }}
                                                viewport={{ once: true }}
                                                transition={{
                                                    duration: 0.7,
                                                    delay: 0.15,
                                                }}
                                                className="relative mx-auto flex aspect-square w-full max-w-sm items-center justify-center rounded-[2rem] border border-white/15 bg-white/[0.08] shadow-2xl shadow-black/20 backdrop-blur-sm"
                                            >
                                                <div className="absolute inset-6 rounded-[1.5rem] border border-white/10" />
                                                <motion.div
                                                    className={`absolute size-56 rounded-full ${glow} blur-3xl`}
                                                    animate={
                                                        prefersReducedMotion
                                                            ? undefined
                                                            : {
                                                                  scale: [
                                                                      1, 1.15,
                                                                      1,
                                                                  ],
                                                              }
                                                    }
                                                    transition={{
                                                        duration: 4,
                                                        repeat: Infinity,
                                                        ease: 'easeInOut',
                                                    }}
                                                />
                                                <motion.div
                                                    className={`relative flex size-36 items-center justify-center rounded-[2rem] bg-gradient-to-br ${iconGradient} ${iconText} shadow-xl shadow-black/20`}
                                                    animate={
                                                        prefersReducedMotion
                                                            ? undefined
                                                            : {
                                                                  y: [
                                                                      0, -10, 0,
                                                                  ],
                                                              }
                                                    }
                                                    transition={{
                                                        duration: 3,
                                                        repeat: Infinity,
                                                        ease: 'easeInOut',
                                                    }}
                                                >
                                                    <Icon
                                                        className="size-16"
                                                        strokeWidth={1.5}
                                                    />
                                                </motion.div>
                                                <div className="absolute right-8 bottom-8 flex items-center gap-2 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-sm text-white/90">
                                                    <ShieldCheck className="size-4 text-white" />
                                                    Layanan transparan
                                                </div>
                                            </motion.div>
                                        </div>
                                    </div>
                                </SwiperSlide>
                            ),
                        )}
                    </Swiper>
                </section>

                <section className="mx-auto max-w-7xl px-5 py-16 sm:py-20">
                    <motion.div {...reveal} className="max-w-2xl">
                        <p className="text-sm font-semibold tracking-widest text-primary uppercase">
                            Tentang layanan
                        </p>
                        <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                            Pengaduan LPJU menjadi lebih mudah dan terpantau
                        </h2>
                        <p className="mt-4 leading-7 text-muted-foreground">
                            Warga dapat melaporkan kerusakan lampu penerangan
                            jalan melalui peta, menyertakan informasi pendukung,
                            dan mengikuti status penanganan melalui nomor tiket.
                        </p>
                    </motion.div>

                    <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {reportingSteps.map(
                            (
                                {
                                    icon: Icon,
                                    title,
                                    description,
                                    accent,
                                    label,
                                },
                                index,
                            ) => (
                                <motion.article
                                    {...reveal}
                                    transition={{
                                        duration: 0.45,
                                        delay: index * 0.08,
                                    }}
                                    key={title}
                                    className="group relative rounded-2xl border bg-card p-6 shadow-sm transition-shadow hover:shadow-lg"
                                >
                                    <span
                                        className={`flex size-12 items-center justify-center rounded-xl transition-colors ${accent}`}
                                    >
                                        <Icon className="size-5" />
                                    </span>
                                    <p
                                        className={`mt-5 text-xs font-semibold tracking-widest uppercase ${label}`}
                                    >
                                        Langkah {index + 1}
                                    </p>
                                    <h3 className="mt-2 text-lg font-semibold">
                                        {title}
                                    </h3>
                                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                                        {description}
                                    </p>
                                </motion.article>
                            ),
                        )}
                    </div>
                </section>

                <section className="bg-gradient-to-r from-blue-50 via-white to-amber-50 dark:from-blue-950/30 dark:via-background dark:to-amber-950/20">
                    <motion.div
                        {...reveal}
                        className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-16 sm:py-20 lg:grid-cols-[1fr_auto]"
                    >
                        <div>
                            <p className="text-sm font-semibold tracking-widest text-blue-700 uppercase dark:text-blue-300">
                                Mulai sekarang
                            </p>
                            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                                Temukan lampu rusak? Laporkan sekarang.
                            </h2>
                            <p className="mt-4 max-w-2xl leading-7 text-muted-foreground">
                                Prosesnya cepat dan tidak memerlukan akun.
                                Lengkapi lokasi serta detail kerusakan untuk
                                membantu petugas melakukan penanganan.
                            </p>
                        </div>
                        <motion.div
                            whileHover={
                                prefersReducedMotion
                                    ? undefined
                                    : { y: -3, scale: 1.02 }
                            }
                            whileTap={
                                prefersReducedMotion
                                    ? undefined
                                    : { scale: 0.98 }
                            }
                        >
                            <Button
                                size="lg"
                                className="h-14 w-full bg-slate-950 px-8 text-base hover:bg-slate-800 sm:w-auto dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
                                asChild
                            >
                                <Link href="/lapor">
                                    Laporkan Sekarang
                                    <ArrowRight className="size-5" />
                                </Link>
                            </Button>
                        </motion.div>
                    </motion.div>
                </section>

                <section className="mx-auto max-w-4xl px-5 py-16 sm:py-20">
                    <motion.div {...reveal} className="text-center">
                        <span className="mx-auto flex size-12 items-center justify-center rounded-xl bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300">
                            <HelpCircle className="size-6" />
                        </span>
                        <p className="mt-5 text-sm font-semibold tracking-widest text-amber-700 uppercase dark:text-amber-300">
                            Pertanyaan umum
                        </p>
                        <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                            Frequently Asked Questions
                        </h2>
                    </motion.div>

                    <div className="mt-10 space-y-3">
                        {faqs.map((faq, index) => {
                            const isOpen = openFaq === index;

                            return (
                                <motion.article
                                    {...reveal}
                                    transition={{
                                        duration: 0.45,
                                        delay: index * 0.06,
                                    }}
                                    key={faq.question}
                                    className="overflow-hidden rounded-xl border bg-card"
                                >
                                    <button
                                        type="button"
                                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-medium transition-colors hover:bg-muted/50"
                                        aria-expanded={isOpen}
                                        onClick={() =>
                                            setOpenFaq(isOpen ? null : index)
                                        }
                                    >
                                        {faq.question}
                                        <motion.span
                                            animate={{
                                                rotate: isOpen ? 45 : 0,
                                            }}
                                            className="text-xl text-violet-600"
                                        >
                                            +
                                        </motion.span>
                                    </button>
                                    <AnimatePresence initial={false}>
                                        {isOpen && (
                                            <motion.div
                                                initial={
                                                    prefersReducedMotion
                                                        ? false
                                                        : {
                                                              height: 0,
                                                              opacity: 0,
                                                          }
                                                }
                                                animate={{
                                                    height: 'auto',
                                                    opacity: 1,
                                                }}
                                                exit={
                                                    prefersReducedMotion
                                                        ? undefined
                                                        : {
                                                              height: 0,
                                                              opacity: 0,
                                                          }
                                                }
                                                transition={{ duration: 0.25 }}
                                            >
                                                <p className="px-5 pb-5 leading-7 text-muted-foreground">
                                                    {faq.answer}
                                                </p>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.article>
                            );
                        })}
                    </div>
                </section>
            </main>
        </>
    );
}
