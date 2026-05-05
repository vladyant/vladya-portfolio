/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { 
  Instagram, 
  Mail, 
  Layers, 
  Youtube, 
  Sparkles, 
  BookOpen, 
  ArrowRight,
  Monitor,
  Folder,
  Circle,
  Heart,
  MessageCircle,
  Send,
  Bookmark
} from "lucide-react";
import { useState, useRef } from "react";
import { RetroWindow } from "./components/RetroWindow";
import { ProjectCard } from "./components/ProjectCard";

export default function App() {
  const [posterIndex, setPosterIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [thumbnailCategory, setThumbnailCategory] = useState('permisi');
  const [ytTab, setYtTab] = useState('thumbnails');
  const [magazinePage, setMagazinePage] = useState(0);
  const [copied, setCopied] = useState(false);
  const [snippetScrollProgress, setSnippetScrollProgress] = useState(0);

  const snippetScrollRef = useRef<HTMLDivElement>(null);

  const handleSnippetScroll = () => {
    if (snippetScrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = snippetScrollRef.current;
      const progress = (scrollLeft / (scrollWidth - clientWidth)) * 100;
      setSnippetScrollProgress(progress);
    }
  };

  const posterData = [
    { id: 1, title: "Bricks Blitz", project: "HALL 10 STUDENT-INITIATED ACTIVITY", img: "/poster1.png" },
    { id: 3, title: "Nobel Billiard", project: "UPH COLLEGE STUDENT SOCIETY", img: "/poster2.png" },
  ];

  const permisiThumbnails = [
    { id: 1, img: "/thumbnail_permisi1.png", title: "Vladya's POV", url: "https://youtu.be/lSj_49Sq7z0?si=nBboz9a998aODfff" },
    { id: 2, img: "/thumbnail_permisi2.png", title: "Krista's POV", url: "https://youtu.be/BsxPx5vDzjE?si=udIPZAclC-T5jkWs" },
    { id: 3, img: "/thumbnail_permisi3.png", title: "Shereen's POV", url: "https://youtu.be/lcsH6pdZOEU?si=fL_bw4nR-LkeXB75" },
    { id: 4, img: "/thumbnail_permisi4.png", title: "Permisi Mau Main", url: "https://youtu.be/KDOQH79b7Zw?si=gHlMrzNDfJfDfpFX" },
    { id: 5, img: "/thumbnail_permisi5.png", title: "Chris & Sean's POV", url: "https://youtu.be/1Mv4K4OmHFY?si=Q7NmOcUpe7Byigtw" },
    { id: 6, img: "/thumbnail_permisi6.png", title: "Albert's POV", url: "https://youtu.be/yqj8wuF5hjs?si=1oCimjvIBmWvfCky" },
  ];

  const gigascienceThumbnails = [
    { 
      id: 1, 
      img: "/thumbnail_gigascience1.png", 
      title: "Social Media Strategy", 
      url: "https://www.youtube.com/@GigaScienceJournal/videos",
      description: "Developed a standardized thumbnail system for GigaScience Press’s YouTube channel, strengthening visual consistency across a growing library of research-driven video content and reinforcing brand recognition within a highly specialized scientific publishing space."
    },
    { 
      id: 2, 
      img: "/thumbnail_gigascience2.png", 
      title: "Scientific Outreach", 
      url: "https://www.youtube.com/@GigaScienceJournal/videos",
      description: "Designed a clearer visual gateway for GigaScience Press’s video output, helping complex scientific topics feel more accessible, legible, and immediately identifiable for digital audiences engaging with open science content."
    },
    { 
      id: 3, 
      img: "/thumbnail_gigascience3.png", 
      title: "Engagement Analysis", 
      url: "https://www.youtube.com/@GigaScienceJournal/videos",
      description: "Built with YouTube viewing behavior in mind, the system prioritizes instant readability, stronger focal hierarchy, and recognizable thumbnail structure to support discovery across interviews, talks, and research features."
    },
    { 
      id: 4, 
      img: "/thumbnail_gigascience4.png", 
      title: "Editorial Excellence", 
      url: "https://www.youtube.com/@GigaScienceJournal/videos",
      description: "Created a more unified editorial visual language for a major scientific publisher’s YouTube presence, bringing greater precision, coherence, and professionalism to the presentation of high-value research content."
    },
  ];

  const magazineSpreads = [
    { id: 1, title: "Cover & Editorial", left: "/iyna_1.1.png", right: "/iyna_1.2.png" },
    { id: 2, title: "Neurology Feature", left: "/iyna_2.1.png", right: "/iyna_2.2.png" },
    { id: 3, title: "Research Insights", left: "/iyna_3.1.png", right: "/iyna_3.2.png" },
    { id: 4, title: "Cognitive Studies", left: "/iyna_4.1.png", right: "/iyna_4.2.png" },
    { id: 5, title: "Clinical Reports", left: "/iyna_5.1.png", right: "/iyna_5.2.png" },
    { id: 6, title: "Neural Dynamics", left: "/iyna_6.1.png", right: "/iyna_6.2.png" },
    { id: 7, title: "Archive & Credits", left: "/iyna_7.1.png", right: "/iyna_7.3.png" },
  ];

  const projects = [
    { 
      id: 1,
      title: "Poster Design", 
      description: "Visual systems exploring verticality, typography, and color theory.", 
      tools: ["Ps", "Ai", "Grid"],
      imageUrl: "/poster1.png",
      category: 'posters',
      details: "An exploration into the architecture of bricks and the geometry of play. This project focuses on high-contrast black and white typography paired with vibrant physical elements.",
      videoUrl: "#"
    },
    { 
      id: 2,
      title: "YT Thumbnails", 
      description: "Engagement-focused social assets designed for mobile readability.", 
      tools: ["PS", "Branding"],
      imageUrl: "/thumbnail_permisi1.png",
      category: 'social',
      details: "Developing a visual language for campus life. These thumbnails utilize a 'collage' aesthetic to capture the chaotic and energetic nature of student social experiences.",
      videoUrl: "https://youtu.be/lSj_49Sq7z0?si=nBboz9a998aODfff"
    },
    { 
      id: 3,
      title: "IYNA Magazine", 
      description: "Scientific editorial layout focusing on clarity and information hierarchy.", 
      tools: ["Id", "Design"],
      imageUrl: "https://picsum.photos/600/400?random=22",
      category: 'editorial',
      details: "Translating complex neuroscience research into an accessible editorial format. Focused on readability, white space, and scientific diagramming.",
      videoUrl: "#"
    },
    { 
      id: 4,
      title: "Visual experiments", 
      description: "Personal concept graphics pushing personal retro-modern boundaries.", 
      tools: ["Mixed", "Analog"],
      imageUrl: "https://picsum.photos/600/400?random=23",
      category: 'social',
      details: "A collection of 1-hour design sprints exploring texture, noise, and the limits of legibility.",
      videoUrl: "#"
    }
  ];

  const iynaSnippets = [
    { id: 1, img: "/iyna1-3.png", title: "IYNA-Issue-1_01" },
    { id: 2, img: "/iyna1-4.png", title: "IYNA-Issue-1_02" },
    { id: 3, img: "/iyna1-5.png", title: "IYNA-Issue-1_03" },
    { id: 4, img: "/iyna1-6.png", title: "IYNA-Issue-1_04" },
    { id: 5, img: "/iyna1-8.png", title: "IYNA-Issue-1_05" },
    { id: 6, img: "/iyna1-9.png", title: "IYNA-Issue-1_06" },
    { id: 7, img: "/iyna1-10.png", title: "IYNA-Issue-1_07" },
    { id: 8, img: "/iyna1-13.png", title: "IYNA-Issue-1_08" },
    { id: 9, img: "/iyna1-16.png", title: "IYNA-Issue-1_09" },
    { id: 10, img: "/iyna1-17.png", title: "IYNA-Issue-1_10" },
    { id: 11, img: "/IYNA MAGAZINE - ISSUE 2-1.png", title: "IYNA-Issue-2_01" },
    { id: 12, img: "/IYNA MAGAZINE - ISSUE 2-2.png", title: "IYNA-Issue-2_02" },
    { id: 13, img: "/IYNA MAGAZINE - ISSUE 2-3.png", title: "IYNA-Issue-2_03" },
    { id: 14, img: "/IYNA MAGAZINE - ISSUE 2-4.png", title: "IYNA-Issue-2_04" },
    { id: 15, img: "/IYNA MAGAZINE - ISSUE 2-5.png", title: "IYNA-Issue-2_05" },
    { id: 16, img: "/IYNA MAGAZINE - ISSUE 2-6.png", title: "IYNA-Issue-2_06" },
    { id: 17, img: "/IYNA MAGAZINE - ISSUE 2-7.png", title: "IYNA-Issue-2_07" },
    { id: 18, img: "/IYNA MAGAZINE - ISSUE 2-8.png", title: "IYNA-Issue-2_08" },
  ];

  const vietnamPhotos = [
    { id: 1, previewSrc: "/ANMP0009.jpg", fullSrc: "/ANMP0009.jpg", alt: "VN_ARC_01", x: "2%", y: "4%", rotate: -6, size: "w-40 md:w-48", width: 400, height: 400 },
    { id: 2, previewSrc: "/ANMP0033.jpg", fullSrc: "/ANMP0033.jpg", alt: "VN_ARC_02", x: "68%", y: "6%", rotate: 4, size: "w-44 md:w-56", width: 400, height: 400 },
    { id: 3, previewSrc: "/ANMP0035.jpg", fullSrc: "/ANMP0035.jpg", alt: "VN_ARC_03", x: "32%", y: "2%", rotate: -2, size: "w-48 md:w-64", width: 400, height: 400 },
    { id: 4, previewSrc: "/ANMP0053.jpg", fullSrc: "/ANMP0053.jpg", alt: "VN_ARC_04", x: "5%", y: "40%", rotate: 8, size: "w-40 md:w-48", width: 400, height: 400 },
    { id: 5, previewSrc: "/ANMP0134.jpg", fullSrc: "/ANMP0134.jpg", alt: "VN_ARC_05", x: "75%", y: "42%", rotate: -9, size: "w-44 md:w-56", width: 400, height: 400 },
    { id: 6, previewSrc: "/ANMP0144.jpg", fullSrc: "/ANMP0144.jpg", alt: "VN_ARC_06", x: "38%", y: "35%", rotate: 3, size: "w-48 md:w-64", width: 400, height: 400 },
    { id: 7, previewSrc: "/ANMP0157.jpg", fullSrc: "/ANMP0157.jpg", alt: "VN_ARC_07", x: "10%", y: "72%", rotate: -5, size: "w-40 md:w-48", width: 400, height: 400 },
    { id: 8, previewSrc: "/ANMP0171.jpg", fullSrc: "/ANMP0171.jpg", alt: "VN_ARC_08", x: "62%", y: "68%", rotate: 6, size: "w-44 md:w-56", width: 400, height: 400 },
    { id: 9, previewSrc: "/ANMP0277.jpg", fullSrc: "/ANMP0277.jpg", alt: "VN_ARC_09", x: "42%", y: "70%", rotate: -1, size: "w-40 md:w-48", width: 400, height: 400 },
  ];

  const strategyData = [
    { id: 'permisi', label: 'PERMISI', context: 'PERMISI // MULTIMEDIA_LOG', color: 'bg-retro-pink', title: 'Context: Multimedia & Documentation Coordination', content: "Part of the PERMISI Executive Committee (Multimedia & Documentation). Built the thumbnail templates, edited the videos, added subtitles, and wrangled footage from the talents." },
    { id: 'gs1', label: 'STRATEGY', context: 'GIGASCIENCE // ARCHIVE_REPORT', color: 'bg-retro-yellow', title: 'Analysis: Social Media Visual Strategy', content: "Developed a standardized thumbnail system for GigaScience Press’s YouTube channel, strengthening visual consistency across a growing library of research-driven video content and reinforcing brand recognition within a highly specialized scientific publishing space." },
    { id: 'gs2', label: 'OUTREACH', context: 'GIGASCIENCE // ARCHIVE_REPORT', color: 'bg-retro-coral', title: 'Analysis: Scientific Outreach Gateways', content: "Designed a clearer visual gateway for GigaScience Press’s video output, helping complex scientific topics feel more accessible, legible, and immediately identifiable for digital audiences engaging with open science content." },
    { id: 'gs3', label: 'ANALYSIS', context: 'GIGASCIENCE // ARCHIVE_REPORT', color: 'bg-retro-brown', title: 'Analysis: Engagement & Behavior Patterns', content: "Built with YouTube viewing behavior in mind, the system prioritizes instant readability, stronger focal hierarchy, and recognizable thumbnail structure to support discovery across interviews, talks, and research features." },
    { id: 'gs4', label: 'EXCELLENCE', context: 'GIGASCIENCE // ARCHIVE_REPORT', color: 'bg-retro-cream', title: 'Analysis: Editorial Visual Excellence', content: "Created a more unified editorial visual language for a major scientific publisher’s YouTube presence, bringing greater precision, coherence, and professionalism to the presentation of high-value research content." }
  ];

  const [activeStrategyFolder, setActiveStrategyFolder] = useState('permisi');
  const [expandedProject, setExpandedProject] = useState<(typeof projects[0] & { secondaryImage?: string }) | null>(null);
  const [selectedSnippet, setSelectedSnippet] = useState<{id: number, img: string, title: string, isHD?: boolean} | null>(null);
  const vietnamConstraintsRef = useRef(null);

  return (
    <div className="min-h-screen text-retro-brown flex flex-col items-center selection:bg-retro-coral/30 relative overflow-x-hidden">

      {/* PRINT-ONLY HEADER */}
      <div className="hidden print:flex flex-col gap-2 border-b-2 border-retro-brown pb-6 mb-12 w-full max-w-7xl px-16">
        <h1 className="font-display text-4xl italic font-bold">Vladya Netania Tuwo</h1>
        <div className="flex justify-between font-mono text-[10px] font-bold uppercase tracking-widest opacity-60">
          <span>Portfolio Version 1.0</span>
          <span>City University of Hong Kong</span>
          <span>Portfolio Summary // 2026</span>
        </div>
      </div>

      {/* 0. SYSTEM HEADER BAR */}
      <div className="w-full border-b-2 border-retro-brown bg-retro-pink/50 backdrop-blur-sm z-50 px-4 md:px-10 py-3 flex justify-between items-center sticky top-0">
        <div className="flex gap-4 items-center">
          <span className="font-display text-xl font-bold italic tracking-tighter">Vladya's_Portfolio v1.0</span>
          <span className="font-mono text-[10px] hidden md:block opacity-60 uppercase font-bold">City University of Hong Kong</span>
        </div>
        <div className="flex gap-6 items-center text-[10px] font-mono font-bold uppercase tracking-widest bg-retro-brown text-retro-pink px-4 py-1.5 rounded-sm">
          {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>

      <div className="w-full max-w-7xl px-4 md:px-10 lg:px-16 flex flex-col gap-24 z-10 relative overflow-hidden">
      
      {/* 1. HERO SECTION */}
      <section id="hero" className="flex flex-col gap-12 pt-20">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col gap-8 max-w-2xl text-left items-start"
          >
            <div className="flex items-center justify-center md:justify-start gap-3">
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest bg-retro-coral text-white px-3 py-1 retro-border-thin rounded-sm">
                ID_STUDENT.EXE
              </span>
            </div>
            <h1 className="font-display text-5xl md:text-9xl leading-[0.8] tracking-tighter overflow-visible">
              Vladya Netania <br />
              <span className="italic text-retro-coral">Tuwo.</span>
            </h1>
            <p className="text-xl md:text-2xl leading-relaxed font-medium max-w-xl">
              Interested in Visual Communication, Poster Design, <span className="bg-retro-yellow px-1 font-bold">Social Media Content Creation</span>, and Editorial Layouts.
            </p>
            <button 
              onClick={() => {
                try {
                  window.print();
                } catch (e) {
                  alert("To print or save as PDF, please open the application in a 'New Tab' using the icon in the top right corner of the preview!");
                }
              }}
              className="no-print w-fit flex items-center gap-3 bg-retro-brown text-retro-pink hover:bg-retro-coral hover:text-white px-4 py-2 retro-border border-retro-brown transition-colors cursor-pointer group"
            >
              <span className="font-display italic text-sm">Get a pocket-pdf version of this portfolio!</span>
              <Monitor className="w-4 h-4 group-hover:scale-110 transition-transform" />
            </button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="w-full md:w-[540px] lg:w-[640px] flex flex-col"
          >
            <RetroWindow title="AVATAR_RENDER" headerColor="bg-retro-yellow">
              <div className="aspect-square bg-retro-coral/5 rounded-sm flex items-center justify-center relative overflow-hidden group cursor-crosshair">
                <img 
                  src="/profile.jpg" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                  alt="Vladya Netania Tuwo"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 right-4 flex flex-col gap-2">
                    <Sparkles className="w-8 h-8 text-retro-coral animate-pulse" />
                    <Sparkles className="w-5 h-5 text-retro-yellow animate-bounce" />
                </div>
              </div>
            </RetroWindow>
          </motion.div>
        </div>
      </section>

      {/* 2. ABOUT ME */}
      <section id="about">
        <RetroWindow title="MANIFESTO.TXT" headerColor="bg-retro-yellow">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="flex flex-col gap-6">
              <h2 className="font-display font-normal text-4xl leading-tight"> I love making posters that carry feeling– <span className="italic font-bold text-retro-coral"> the kind of emotion, atmosphere, and intensity </span>that digital media can express in its own way.
              </h2>
              <div className="flex flex-col gap-6 text-sm font-medium leading-relaxed">
                <p>
                  What I’m really drawn to is visually pleasing work that creates a sense of awe, mood, or emotional impact. I like posters, layouts, and digital visuals that do more than just present information- they should feel immersive, atmospheric, and memorable. 
                </p>
                <p>
                  I’m interested in how composition, image treatment, texture, color, and typography can shape a feeling that is hard to express in words alone.
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-4">
              {/* Retro Color Tokens Card */}
              <div className="retro-border bg-[#F5F5F0] p-4 rounded-sm shadow-sm flex flex-col gap-3">
                <div className="flex items-center justify-between border-b border-retro-brown/10 pb-2">
                   <span className="font-mono text-[9px] font-black uppercase tracking-widest text-retro-brown/60">color_tokens</span>
                   <div className="flex gap-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-retro-brown/20" />
                      <div className="w-1.5 h-1.5 rounded-full bg-retro-brown/20" />
                   </div>
                </div>
                <div className="flex flex-row flex-wrap gap-4">
                  {[
                    { name: 'RETRO_PINK', hex: '#F4D0D0', color: 'bg-retro-pink' },
                    { name: 'RETRO_CORAL', hex: '#FF7F50', color: 'bg-retro-coral' },
                    { name: 'RETRO_YELLOW', hex: '#FFE082', color: 'bg-retro-yellow' },
                    { name: 'RETRO_BROWN', hex: '#3D2B1F', color: 'bg-retro-brown' }
                  ].map((token) => (
                    <div key={token.name} className="flex flex-col gap-2 flex-1 min-w-[70px]">
                      <div className={`w-full h-8 ${token.color} retro-border-thin shadow-sm`} />
                      <div className="flex flex-col">
                        <span className="font-mono text-[7px] font-black leading-none">{token.name}</span>
                        <span className="font-mono text-[7px] opacity-40 leading-none">{token.hex}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Retro Type Scale Card */}
              <div className="retro-border bg-[#F5F5F0] p-4 rounded-sm shadow-sm flex flex-col gap-3">
                <div className="flex items-center justify-between border-b border-retro-brown/10 pb-2">
                   <span className="font-mono text-[9px] font-black uppercase tracking-widest text-retro-brown/60">typography_scale</span>
                   <div className="flex gap-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-retro-brown/20" />
                   </div>
                </div>
                <div className="flex flex-col gap-3">
                  <div className="flex justify-between items-baseline border-b border-retro-brown/5 pb-1">
                    <span className="font-display text-2xl font-bold leading-none">Display</span>
                    <span className="font-mono text-[8px] opacity-30 uppercase">Libre_Baskerville_Bold</span>
                  </div>
                  <div className="flex justify-between items-baseline border-b border-retro-brown/5 pb-1">
                    <span className="font-display text-xl italic leading-none">Hister</span>
                    <span className="font-mono text-[8px] opacity-30 uppercase">Libre_Baskerville_Italic</span>
                  </div>
                  <div className="flex justify-between items-baseline border-b border-retro-brown/5 pb-1">
                    <span className="font-sans text-lg leading-none">Pastin</span>
                    <span className="font-mono text-[8px] opacity-30 uppercase">Space_Grotesk_Regular</span>
                  </div>
                  <div className="flex justify-between items-baseline border-b border-retro-brown/5 pb-1">
                    <span className="font-sans text-sm font-bold leading-none">Medium</span>
                    <span className="font-mono text-[8px] opacity-30 uppercase">Space_Grotesk_Bold</span>
                  </div>
                  <div className="flex justify-between items-baseline">
                    <span className="font-mono text-xs leading-none">Caption</span>
                    <span className="font-mono text-[8px] opacity-30 uppercase">Space_Mono_Regular</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </RetroWindow>
      </section>

      {/* 4. POSTER DESIGN (FEATURED) */}
      <section id="posters">
        <div className="flex flex-col gap-10">
          <div className="flex items-end justify-between">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-[10px] font-bold bg-retro-yellow px-2 py-1 inline-block w-fit retro-border rounded-sm uppercase tracking-widest leading-none">Visual Identity / Posters</span>
              <h2 className="font-display text-5xl md:text-6xl italic">Poster Design</h2>
            </div>
          </div>

          {/* PRINT-ONLY POSTER GRID */}
          <div className="hidden print:grid grid-cols-2 gap-8 mb-8">
            {posterData.map((poster) => (
              <div key={poster.id} className="flex flex-col gap-4 break-inside-avoid">
                 <div className="flex flex-col gap-1 border-b-2 border-retro-brown pb-2">
                    <span className="font-mono text-[9px] font-black uppercase tracking-widest text-retro-coral">{poster.project}</span>
                    <h3 className="font-display text-xl font-bold italic">{poster.title}</h3>
                 </div>
                 <div className="aspect-[210/297] bg-white retro-border shadow-sm overflow-hidden">
                    <img src={poster.img} className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                 </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 no-print">
            <div className="md:col-span-2">
              <RetroWindow className="h-full" title="PREVIEW_RENDER.JPG" headerColor="bg-retro-coral">
                <div className="flex flex-col items-center justify-center p-4 md:p-8 bg-retro-coral/5 min-h-[500px]">
                  
                  {/* TOP ALIGNED TITLE TREATMENT (Outside the image frame) */}
                  <div className="w-full max-w-[400px] mb-4 flex flex-col gap-1">
                    <div className="flex items-center justify-between border-b-2 border-retro-brown pb-1 px-1">
                       <motion.span 
                         key={`proj-${posterIndex}`}
                         initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                         className="font-mono text-[11px] font-black uppercase tracking-widest text-retro-coral"
                       >
                         {posterData[posterIndex].project}
                       </motion.span>
                       <div className="flex gap-1">
                         <div className="w-2 h-2 rounded-full bg-retro-brown" />
                         <div className="w-2 h-2 rounded-full bg-retro-brown opacity-20" />
                       </div>
                    </div>
                    <motion.h3 
                      key={`title-${posterIndex}`}
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                      className="font-display text-2xl md:text-3xl font-bold italic tracking-tighter"
                    >
                      {posterData[posterIndex].title}
                    </motion.h3>
                  </div>

                  <div className="w-full max-w-[400px] aspect-[210/297] bg-white retro-border rounded-sm overflow-hidden relative group shadow-2xl">
                    <AnimatePresence mode="wait">
                      <motion.img 
                        key={posterIndex}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.4 }}
                        src={posterData[posterIndex].img} 
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = `https://picsum.photos/800/1131?grayscale&random=${posterIndex + 50}`;
                        }}
                        className="w-full h-full object-contain bg-white opacity-100 relative z-10" 
                        alt={posterData[posterIndex].title} 
                        referrerPolicy="no-referrer"
                      />
                    </AnimatePresence>
                  </div>

                  {/* NAV CONTROLS */}
                  <div className="flex gap-4 mt-8 no-print">
                    <button 
                      onClick={() => setPosterIndex(prev => (prev === 0 ? posterData.length - 1 : prev - 1))}
                      className="px-4 py-2 bg-white retro-border text-[10px] font-mono font-bold uppercase hover:bg-retro-coral hover:text-white transition-all shadow-sm active:translate-y-0.5"
                    >
                      [PREV_VIEW]
                    </button>
                    <div className="flex items-center gap-2">
                       {posterData.map((_, i) => (
                         <div key={i} className={`w-2 h-2 rounded-full border border-retro-brown transition-colors ${i === posterIndex ? 'bg-retro-coral' : 'bg-transparent'}`} />
                       ))}
                    </div>
                    <button 
                      onClick={() => setPosterIndex(prev => (prev === posterData.length - 1 ? 0 : prev + 1))}
                      className="px-4 py-2 bg-white retro-border text-[10px] font-mono font-bold uppercase hover:bg-retro-coral hover:text-white transition-all shadow-sm active:translate-y-0.5"
                    >
                      [NEXT_VIEW]
                    </button>
                  </div>
                </div>
              </RetroWindow>
            </div>
            <div className="flex flex-col gap-6">
              <RetroWindow className="flex-1" title="TECHNICAL_DETAILS" headerColor="bg-retro-yellow">
                <div className="flex flex-col gap-4 p-4">
                  <div className="flex flex-wrap gap-2">
                    {[
                      "visual hierarchy",
                      "composition and spacing",
                      "image integration",
                      "brand consistency",
                      "editorial-style layout",
                      "promotional design",
                      "audience-directed storytelling",
                      "poster communication"
                    ].map(item => (
                      <span key={item} className="px-2 py-1 bg-white border border-retro-brown/20 rounded-full text-[10px] font-mono font-bold text-retro-brown/60 lowercase italic">
                        {item}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-col gap-4 border-t border-retro-brown/10 pt-4">
                    <p className="text-[10px] font-mono leading-tight uppercase font-bold text-retro-coral tracking-[0.1em]">
                      // DESIGN_ARCHITECTURE
                    </p>
                    <p className="text-xs font-medium leading-relaxed text-retro-brown/80 border-l-2 border-retro-coral pl-3 text-balance italic">
                      BRICKS BLITZ is a fun, hands-on resident event, and this energy is translated into the poster through playful imagery, bold typography, and a lively layout that captures the excitement of building together.
                    </p>
                    <div className="flex flex-col gap-3 pt-1">
                       <p className="text-[10px] font-mono leading-tight uppercase font-bold text-retro-brown bg-retro-yellow px-2 py-1 w-fit">
                         // VISUAL_IDENTITY
                       </p>
                       <p className="text-xs font-medium leading-relaxed opacity-90 border-l border-retro-yellow pl-3 text-balance italic">
                         A memorable Instagram post needs a recognizable visual identity. This design combines texture, typography, and structure to create something that feels distinctive while still cohesive with the feed.
                       </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-4 gap-1 h-3 mt-1">
                    <div className="bg-retro-brown shadow-sm" />
                    <div className="bg-retro-coral shadow-sm" />
                    <div className="bg-retro-yellow shadow-sm" />
                    <div className="bg-white border-2 border-retro-brown shadow-sm" />
                  </div>
                </div>
              </RetroWindow>
            </div>
          </div>
        </div>
      </section>

      {/* 4.5 INSTAGRAM MOCKUPS */}
      <section id="instagram">
        <div className="flex flex-col gap-10">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[10px] font-bold bg-retro-coral text-white px-2 py-1 inline-block w-fit retro-border rounded-sm uppercase tracking-widest leading-none">Social Media / Content</span>
            <h2 className="font-display text-5xl md:text-6xl italic">Instagram Mockup</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-8">
            <RetroWindow title="INSTAGRAM_MOCKUP.EXE" headerColor="bg-retro-yellow">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-4 bg-retro-cream/30">
                {[1, 2].map((id) => (
                  <div key={id} className="bg-white retro-border rounded-sm overflow-hidden p-3 flex flex-col gap-3 shadow-xl max-w-sm mx-auto w-full">
                    <div className="flex items-center justify-between border-b border-retro-brown/5 pb-2">
                       <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-retro-coral retro-border-thin" />
                          <div className="flex flex-col gap-0.5">
                            <span className="font-mono text-[9px] font-black leading-none">vladyanetaniaa</span>
                            <span className="font-mono text-[8px] opacity-40 leading-none">Location Here</span>
                          </div>
                       </div>
                       <Circle className="w-4 h-4 opacity-20" />
                    </div>
                    <div className="aspect-[4/5] bg-retro-cream retro-border-thin overflow-hidden relative group">
                      <img 
                        src={id === 1 ? "/insta_mock1.png" : "/insta_mock2.png"} 
                        className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105" 
                        alt="Instagram Post" 
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="flex justify-between items-center py-1">
                       <div className="flex gap-4">
                          <Heart className="w-5 h-5 text-retro-brown hover:text-retro-coral transition-colors cursor-pointer" />
                          <MessageCircle className="w-5 h-5 text-retro-brown hover:text-retro-coral transition-colors cursor-pointer" />
                          <Send className="w-5 h-5 text-retro-brown hover:text-retro-coral transition-colors cursor-pointer" />
                       </div>
                       <Bookmark className="w-5 h-5 text-retro-brown hover:text-retro-coral transition-colors cursor-pointer" />
                    </div>
                    <div className="flex flex-col gap-1 px-1">
                       <div className="w-1/2 h-1.5 bg-retro-brown/20" />
                       <div className="w-3/4 h-1.5 bg-retro-brown/10" />
                    </div>
                  </div>
                ))}
              </div>
            </RetroWindow>

            <div className="flex flex-col gap-6">
              <RetroWindow title="INSTAGRAM_STRATEGY" headerColor="bg-retro-coral">
                <div className="flex flex-col gap-8">
                  <div className="flex flex-col gap-4">
                    <p className="text-[10px] font-mono leading-tight uppercase font-bold text-retro-pink bg-retro-brown px-3 py-1 w-fit">
                      // FEED COHESION
                    </p>
                    <p className="text-xs font-medium leading-relaxed opacity-90 border-l-2 border-retro-coral pl-3 text-balance">
                      A strong Instagram presence depends on visual consistency across the feed. This design uses a controlled color story and balanced composition so the post feels intentional even at a glance.
                    </p>
                  </div>
                  <div className="flex flex-col gap-4">
                    <p className="text-[10px] font-mono leading-tight uppercase font-bold text-retro-pink bg-retro-brown px-3 py-1 w-fit">
                      // AUDIENCE-AWARE DESIGN
                    </p>
                    <p className="text-xs font-medium leading-relaxed opacity-90 border-l-2 border-retro-coral pl-3 text-balance">
                      Good Instagram design is not just about looking polished — it also reflects an understanding of the audience, platform behavior, and what kind of visuals are most likely to hold attention.
                    </p>
                  </div>
                  <div className="flex flex-col gap-4">
                    <p className="text-[10px] font-mono leading-tight uppercase font-bold text-retro-pink bg-retro-brown px-3 py-1 w-fit">
                      // ALGORITHM-FRIENDLY CLARITY
                    </p>
                    <p className="text-xs font-medium leading-relaxed opacity-90 border-l-2 border-retro-coral pl-3 text-balance">
                      Posts that perform well often balance beauty with clarity. This layout keeps the message immediate, the hierarchy strong, and the design easy to read within seconds.
                    </p>
                  </div>
                </div>
              </RetroWindow>
            </div>
          </div>
        </div>
      </section>

      {/* 5. YOUTUBE THUMBNAILS */}
      <section id="thumbnails">
        <RetroWindow title="CHANNEL_ASSETS / EXPLORER" headerColor="bg-retro-brown">
          <div className="flex border-b-2 border-retro-brown bg-retro-cream -mx-5 md:-mx-8 -mt-5 md:-mt-8 mb-8 overflow-hidden">
            <button 
              onClick={() => setYtTab('thumbnails')}
              className={`px-4 py-2 border-r-2 border-retro-brown text-[10px] font-mono font-bold transition-colors cursor-pointer ${ytTab === 'thumbnails' ? 'bg-retro-brown text-retro-pink' : 'hover:bg-retro-yellow text-retro-brown'}`}
            >
              01 ASSETS
            </button>
            <button 
              onClick={() => setYtTab('analysis')}
              className={`px-4 py-2 border-r-2 border-retro-brown text-[10px] font-mono font-bold transition-colors cursor-pointer ${ytTab === 'analysis' ? 'bg-retro-brown text-retro-pink' : 'hover:bg-retro-yellow text-retro-brown'}`}
            >
              02 STRATEGY
            </button>
          </div>
          
          <div className="flex flex-col gap-10">
            {/* THUMBNAILS SECTION - Print reveals both categories */}
            <div className={`flex flex-col gap-10 ${ytTab === 'thumbnails' ? 'block' : 'hidden print:block'}`}>
                  <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-2">
                    <div className="max-w-xl text-center md:text-left">
                      <h2 className="font-display text-4xl mb-3 italic flex items-center justify-center md:justify-start gap-3">
                        <Youtube className="w-8 h-8 text-retro-coral" />
                        YouTube Thumbnails
                      </h2>
                      <p className="text-sm font-medium opacity-80 leading-relaxed uppercase tracking-tighter">
                        projects for campus and community content for PERMISI CityUHK & STEM Internship with GigaScience.
                      </p>
                    </div>
                    
                    <div className="relative no-print">
                      {/* Interaction Hint */}
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 2, duration: 1 }}
                        className="absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap bg-retro-coral text-white px-3 py-1 font-mono text-[9px] font-bold rounded-sm shadow-lg pointer-events-none z-10 no-print"
                      >
                        [SELECT A CATEGORY]
                        <div className="absolute top-full left-1/2 -translate-x-1/2 border-x-[6px] border-x-transparent border-t-[6px] border-t-retro-coral" />
                      </motion.div>

                      <div className="flex w-full md:w-auto retro-border-2 rounded-sm overflow-hidden bg-retro-cream shadow-[4px_4px_0px_#3D2B1F] transition-all hover:shadow-[6px_6px_0px_#3D2B1F]">
                        <button 
                          onClick={() => setThumbnailCategory('permisi')}
                          className={`flex-1 md:flex-none md:min-w-[140px] px-6 py-4 font-display text-lg font-black italic uppercase transition-all flex items-center justify-center gap-2 ${thumbnailCategory === 'permisi' ? 'bg-retro-coral text-white' : 'hover:bg-retro-yellow text-retro-brown'}`}
                        >
                          <div className={`w-3 h-3 rounded-full border-2 border-current ${thumbnailCategory === 'permisi' ? 'bg-white' : 'bg-transparent'}`} />
                          PERMISI
                        </button>
                        <button 
                          onClick={() => setThumbnailCategory('gigascience')}
                          className={`flex-1 md:flex-none md:min-w-[140px] px-6 py-4 font-display text-lg font-black italic uppercase border-l-4 border-retro-brown transition-all flex items-center justify-center gap-2 ${thumbnailCategory === 'gigascience' ? 'bg-retro-brown text-retro-pink' : 'hover:bg-retro-yellow text-retro-brown'}`}
                        >
                          <div className={`w-3 h-3 rounded-full border-2 border-current ${thumbnailCategory === 'gigascience' ? 'bg-retro-pink' : 'bg-transparent'}`} />
                          GigaScience
                        </button>
                      </div>
                    </div>
                  </div>

                {/* PERMISI Sub-section */}
                <div className={`flex flex-col gap-6 ${thumbnailCategory === 'permisi' ? 'block' : 'hidden print:block'} print:mt-8`}>
                    <div className="bg-retro-pink/20 p-4 retro-border-thin rounded-sm">
                      <p className="font-mono text-[10px] font-bold text-black uppercase tracking-widest text-center">
                        Part of the PERMISI Executive Committee (Multimedia & Documentation). Built the thumbnail templates, edited the videos, added subtitles, and wrangled footage from the talents. Click for details and links to the video!
                      </p>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
                      {permisiThumbnails.map((item) => (
                        <motion.div 
                          key={item.id} 
                          whileHover={{ y: -10, rotate: item.id % 2 === 0 ? 1.5 : -1.5 }}
                          onClick={() => setExpandedProject({
                            id: item.id + 100,
                            title: item.title,
                            description: "Social media asset designed for Permisi Diaries.",
                            tools: ["Capcut", "Canva", "Pinterest"],
                            imageUrl: item.img,
                            category: 'social',
                            details: "A high-energy collage style thumbnail designed to capture the authentic, messy, and fun vibes of student life. Uses multi-layered assets and vibrant color stories.",
                            videoUrl: item.url
                          })}
                          className="aspect-video bg-retro-coral/10 retro-border rounded-sm overflow-hidden shadow-sm relative group cursor-pointer"
                        >
                          <img 
                            src={item.img} 
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = `https://picsum.photos/400/225?grayscale&random=${item.id}`;
                            }}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                            alt={item.title} 
                            referrerPolicy="no-referrer" 
                          />
                          <div className="absolute inset-x-0 bottom-0 bg-retro-brown/95 text-retro-pink p-2 font-mono text-[8px] font-bold text-center translate-y-full group-hover:translate-y-0 transition-transform backdrop-blur-md no-print">
                            {`ASSET_PERMISI_0${item.id}.PNG`}
                          </div>
                          <div className="hidden print:block absolute bottom-0 left-0 bg-retro-brown text-white text-[7px] px-1">{item.title}</div>
                        </motion.div>
                      ))}
                    </div>
                </div>

                {/* GIGASCIENCE Sub-section */}
                <div className={`flex flex-col gap-6 ${thumbnailCategory === 'gigascience' ? 'block' : 'hidden print:block'} print:mt-12 print:break-before-page`}>
                    <div className="bg-retro-brown/5 p-4 retro-border-thin rounded-sm flex flex-col gap-6">
                      {/* GIGASCIENCE CONTEXT BANNER - Stable Aspect Ratio */}
                      <div className="w-full max-w-4xl mx-auto retro-border shadow-md overflow-hidden bg-white aspect-video md:aspect-[16/7] group relative">
                        <img 
                          src="/gigascience-yt.png" 
                          alt="GigaScience YouTube Channel Context" 
                          className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-1000"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-retro-brown/10 group-hover:bg-transparent transition-colors duration-500" />
                        <div className="absolute bottom-4 right-4 bg-retro-coral text-white px-3 py-1 font-mono text-[8px] font-black uppercase tracking-widest shadow-lg">
                          YOUTUBE_CH_CONTEXT
                        </div>
                      </div>

                      <p className="font-mono text-[10px] font-bold text-black uppercase tracking-widest text-center max-w-2xl mx-auto">
                        Thumbnail system for GigaScience Press YouTube. It's built for scientific credibility and clarity with clean layouts, restrained typography, and visual hierarchy that respects research and engages the audience.
                      </p>
                    </div>

                    {/* SECTION DIVIDER */}
                    <div className="flex items-center gap-4 py-4 no-print">
                      <div className="h-[2px] flex-1 bg-retro-brown/10" />
                      <span className="font-mono text-[9px] font-black uppercase tracking-[0.3em] text-retro-coral bg-white px-4 py-1 retro-border shadow-sm">
                        CLOSE-UP_ARCHIVE
                      </span>
                      <div className="h-[2px] flex-1 bg-retro-brown/10" />
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6">
                      {gigascienceThumbnails.map((item) => (
                        <motion.div 
                          key={item.id} 
                          whileHover={{ y: -5 }}
                          onClick={() => setExpandedProject({
                            id: item.id + 200,
                            title: item.title,
                            description: item.description || "Corporate scientific asset for GigaScience Journal.",
                            tools: ["Illustrator", "InDesign", "Grid"],
                            imageUrl: item.img,
                            category: 'editorial',
                            details: item.description || "A refined visual system developed for scientific dissemination. This approach prioritizes structural clarity, typographic precision, and brand alignment within a corporate scientific framework.",
                            videoUrl: item.url
                          })}
                          className="aspect-video bg-retro-cream retro-border rounded-sm overflow-hidden shadow-sm relative group cursor-pointer"
                        >
                          <img 
                            src={item.img} 
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = `https://picsum.photos/400/225?grayscale&random=${item.id + 200}`;
                            }}
                            className="w-full h-full object-cover group-hover:opacity-75 transition-opacity" 
                            alt={item.title} 
                            referrerPolicy="no-referrer" 
                          />
                          <div className="absolute top-2 left-2 bg-retro-brown text-white px-2 py-0.5 font-mono text-[9px] font-bold z-10 no-print">
                            {`GS_ARCHIVE_0${item.id}`}
                          </div>
                          <div className="absolute inset-0 flex items-center justify-center bg-retro-coral/90 opacity-0 group-hover:opacity-100 transition-opacity z-20 text-center px-4">
                             <span className="text-white font-display text-xs font-black italic uppercase tracking-widest">[ Click to explore ]</span>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                </div>
            </div>

            {/* ANALYSIS Section - Strategy Folders */}
            <div className={`flex flex-col gap-0 py-4 ${ytTab === 'analysis' ? 'block' : 'hidden print:block'}`}>
                 {/* Folder Tabs Container */}
                 <div className="flex flex-wrap items-end px-2 md:px-0 gap-1 mb-[-2px] relative z-20 no-print">
                   {strategyData.map((tab) => (
                     <button
                       key={tab.id}
                       onClick={() => setActiveStrategyFolder(tab.id)}
                       className={`group relative px-4 md:px-6 py-2 transition-all cursor-pointer overflow-hidden ${
                         activeStrategyFolder === tab.id 
                           ? 'z-30' 
                           : 'hover:z-10'
                       }`}
                     >
                       {/* Tab Shape Background */}
                       <div className={`absolute inset-0 transition-colors ${
                         activeStrategyFolder === tab.id 
                           ? 'bg-white border-t-2 border-x-2 border-retro-brown' 
                           : 'bg-retro-brown/10 border-t-2 border-x-2 border-transparent hover:bg-retro-brown/20'
                       }`} 
                       style={{ borderRadius: '12px 12px 0 0' }} />
                       
                       {/* Tab Label */}
                       <span className={`relative z-10 font-mono text-[9px] md:text-[10px] font-black uppercase tracking-widest ${
                         activeStrategyFolder === tab.id ? 'text-retro-brown' : 'text-retro-brown/40 group-hover:text-retro-brown/60'
                       }`}>
                         {tab.label}
                       </span>
                     </button>
                   ))}
                 </div>
                 
                 {/* Folder Content Panel */}
                 <div className="bg-white border-2 border-retro-brown p-8 md:p-12 shadow-[4px_4px_0px_#3D2B1F] relative z-10 min-h-[300px] flex flex-col justify-center no-print">
                    {/* Interior "Document" marks */}
                    <div className="absolute top-4 right-6 font-mono text-[8px] opacity-20 select-none">
                      REF_ID: {activeStrategyFolder.toUpperCase()}_STRATEGY_026
                    </div>
                    
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeStrategyFolder}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 10 }}
                        transition={{ duration: 0.25 }}
                        className="w-full max-w-3xl mx-auto"
                      >
                        <div className="flex flex-col gap-6">
                          <div className="flex items-center gap-4">
                            <div className="h-[1px] w-8 bg-retro-coral/40" />
                            <span className="font-mono text-[9px] font-black uppercase text-retro-coral tracking-[0.3em]">
                              {strategyData.find(s => s.id === activeStrategyFolder)?.context}
                            </span>
                          </div>
                          
                          <div className="flex flex-col gap-6 pl-4 border-l-2 border-retro-brown/5">
                            <h3 className="font-display text-xl md:text-3xl italic font-bold text-retro-brown leading-tight">
                              {strategyData.find(s => s.id === activeStrategyFolder)?.title}
                            </h3>
                            
                            <p className="font-display text-base md:text-xl leading-relaxed text-retro-brown/80 italic font-medium">
                              {strategyData.find(s => s.id === activeStrategyFolder)?.content}
                            </p>
                          </div>

                          <div className="flex items-center justify-end mt-8 pt-6 border-t border-retro-brown/5">
                            <div className="flex gap-1">
                              <div className="w-1 h-1 bg-retro-brown/20 rounded-full" />
                              <div className="w-1 h-1 bg-retro-brown/20 rounded-full" />
                              <div className="w-1 h-1 bg-retro-brown/20 rounded-full" />
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                 </div>

                 {/* PRINT-ONLY STRATEGY LIST */}
                 <div className="hidden print:flex flex-col gap-10 mt-6">
                   {strategyData.map((item) => (
                     <div key={item.id} className="flex flex-col gap-4 border-l-4 border-retro-coral pl-6 break-inside-avoid">
                       <span className="font-mono text-[10px] font-bold text-retro-coral tracking-widest">{item.context}</span>
                       <h3 className="font-display text-2xl font-bold italic">{item.title}</h3>
                       <p className="text-sm leading-relaxed text-retro-brown/80">{item.content}</p>
                     </div>
                   ))}
                 </div>
            </div>
          </div>
        </RetroWindow>
      </section>

      {/* 6. IYNA MAGAZINE (SPECIAL) */}
      <section id="magazine" className="relative">
        <div className="grid lg:grid-cols-[1fr_2fr] gap-12">
          <div className="flex flex-col gap-8 justify-center order-2 lg:order-1 break-inside-avoid">
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-3">
                <BookOpen className="w-8 h-8 text-retro-brown" />
                <span className="font-mono text-[10px] font-bold uppercase tracking-widest bg-retro-coral text-white px-3 py-1">FEATURE_PROJECT.DAT</span>
              </div>
              <h2 className="font-display font-bold italic text-5xl md:text-7xl underline decoration-retro-yellow decoration-4 underline-offset-8">IYNA Magazine</h2>
            </div>
            <p className="text-sm font-medium leading-relaxed opacity-90 max-w-lg">
              Designed the visual identity and layout for <span className="italic font-bold">three issues of the International Youth Neuroscience Association magazine</span>, translating neuroscience content into a cohesive editorial system with clean hierarchy, typography, and image direction.
            </p>
            <div className="flex flex-col gap-3">
               <span className="font-mono text-[10px] font-bold opacity-40 uppercase tracking-widest">Core Technicals</span>
               <div className="flex flex-wrap gap-2">
                 {["Publication Design", "Typography", "Art Direction", "Visual Hierarchy"].map(tag => (
                   <span key={tag} className="px-3 py-1 bg-retro-yellow retro-border rounded-sm text-[10px] font-mono font-bold uppercase">{tag}</span>
                 ))}
               </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 no-print">
            <RetroWindow title="EDITORIAL_VIEWER / OPEN_BOOK" headerColor="bg-retro-brown" className="md:p-0!">
              <div className="relative aspect-[16/10] bg-retro-brown/10 p-4 md:p-12 flex items-center justify-center overflow-hidden pinstripe-bg">
                
                {/* BOOK CONTAINER */}
                <div className="relative w-full max-w-4xl h-full flex items-center justify-centerperspective-lg">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={magazinePage}
                      initial={{ scale: 0.98, opacity: 0, rotateY: 2 }}
                      animate={{ scale: 1, opacity: 1, rotateY: 0 }}
                      exit={{ scale: 1.02, opacity: 0, rotateY: -2 }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                      className="relative w-full aspect-[16.5/11.5] bg-white shadow-[0_30px_60px_-15px_rgba(61,43,31,0.4),0_15px_30px_-10px_rgba(61,43,31,0.2)] flex rounded-sm overflow-hidden"
                    >
                      {/* LEFT PAGE */}
                      <div className="relative flex-1 h-full overflow-hidden border-r border-retro-brown/10">
                         <img 
                           src={magazineSpreads[magazinePage].left} 
                           alt={`IYNA Page ${magazinePage * 2 + 1}`}
                           className="w-full h-full object-cover"
                           referrerPolicy="no-referrer"
                         />
                         {/* Page Depth / Inner Shadow */}
                         <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-black/10 to-transparent pointer-events-none" />
                      </div>

                      {/* RIGHT PAGE */}
                      <div className="relative flex-1 h-full overflow-hidden">
                         <img 
                           src={magazineSpreads[magazinePage].right} 
                           alt={`IYNA Page ${magazinePage * 2 + 2}`}
                           className="w-full h-full object-cover"
                           referrerPolicy="no-referrer"
                         />
                         {/* Page Depth / Inner Shadow */}
                         <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-black/10 to-transparent pointer-events-none" />
                      </div>

                      {/* CENTER FOLD / SPINE DEPTH */}
                      <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[2px] bg-black/10 shadow-[0_0_10px_rgba(0,0,0,0.2)] z-10" />
                      
                      {/* PAPER TEXTURE OVERLAY */}
                      <div className="absolute inset-0 bg-white/5 pointer-events-none opacity-40 mix-blend-multiply grain-bg" />
                    </motion.div>
                  </AnimatePresence>
                </div>
                
                {/* Controls */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-4 z-20">
                  <button 
                    onClick={() => setMagazinePage(prev => (prev === 0 ? magazineSpreads.length - 1 : prev - 1))}
                    className="w-10 h-10 bg-white retro-border flex items-center justify-center hover:bg-retro-coral hover:text-white transition-all shadow-md active:translate-y-0.5 group"
                    title="Previous Spread"
                  >
                    <ArrowRight className="rotate-180 w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                  </button>
                  <div className="bg-retro-brown text-retro-pink px-4 py-2 flex items-center justify-center retro-border font-mono text-[9px] font-bold uppercase tracking-widest min-w-[120px]">
                    SPREAD {magazinePage + 1} / {magazineSpreads.length}
                  </div>
                  <button 
                    onClick={() => setMagazinePage(prev => (prev === magazineSpreads.length - 1 ? 0 : prev + 1))}
                    className="w-10 h-10 bg-white retro-border flex items-center justify-center hover:bg-retro-coral hover:text-white transition-all shadow-md active:translate-y-0.5 group"
                    title="Next Spread"
                  >
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

                {/* Decorative Elements */}
                <div className="absolute top-4 right-4 font-mono text-[8px] opacity-20 uppercase font-black tracking-widest select-none">
                  IYNA_MAGAZINE_V12_SPREAD_GEN
                </div>
              </div>
            </RetroWindow>
          </div>
          
          {/* IYNA MAGAZINE PRINT VIEW: SHOWS ALL SPREADS */}
          <div className="hidden print:grid grid-cols-2 gap-8 mt-8 col-span-2">
            {magazineSpreads.map((spread, idx) => (
              <div key={spread.id} className="flex flex-col gap-2 break-inside-avoid">
                <span className="font-mono text-[8px] font-bold opacity-60">Spread {idx+1}: {spread.title}</span>
                <div className="flex bg-white retro-border shadow-sm aspect-[1.4/1]">
                  <img src={spread.left} className="w-1/2 object-cover border-r border-retro-brown/10" referrerPolicy="no-referrer" />
                  <img src={spread.right} className="w-1/2 object-cover" referrerPolicy="no-referrer" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6.1 IYNA SNIPPETS CAROUSEL */}
      <section id="snippets" className="relative -mt-12 mb-20">
        <div className="flex flex-col gap-12">
          <div className="flex items-center gap-4">
             <div className="h-[2px] w-12 bg-retro-brown/20" />
             <span className="font-mono text-[10px] font-bold uppercase tracking-[0.4em] text-retro-coral px-4">Archive_Snippets.ZIP</span>
             <div className="h-[2px] flex-1 bg-retro-brown/20" />
          </div>

          <div className="relative group px-4 md:px-12">
            <div 
              id="snippet-scroll"
              ref={snippetScrollRef}
              onScroll={handleSnippetScroll}
              className="flex gap-6 md:gap-8 overflow-x-auto no-scrollbar pb-16 pt-6 snap-x snap-mandatory scroll-smooth items-start overscroll-x-contain"
            >
              {iynaSnippets.map((snippet, idx) => (
                <motion.div 
                  key={snippet.id}
                  onClick={() => setSelectedSnippet(snippet)}
                  whileHover={{ 
                    y: -12, 
                    rotate: idx % 2 === 0 ? 1.5 : -1.5,
                    transition: { type: "spring", stiffness: 400, damping: 25 }
                  }}
                  className="flex-none w-56 md:w-64 lg:w-72 aspect-[210/297] bg-white retro-border shadow-md hover:shadow-xl overflow-hidden group cursor-zoom-in snap-start relative transition-shadow duration-300"
                >
                  <img 
                    src={snippet.img} 
                    loading="lazy"
                    draggable="false"
                    referrerPolicy="no-referrer" 
                    className="w-full h-full object-cover" 
                    alt={snippet.title} 
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-retro-brown/90 text-white font-mono text-[9px] px-3 py-2.5 opacity-0 group-hover:opacity-100 transition-all duration-300 backdrop-blur-sm border-t border-white/10 uppercase tracking-widest text-center pointer-events-none translate-y-2 group-hover:translate-y-0">
                    {snippet.title}
                  </div>
                </motion.div>
              ))}
            </div>
            
            {/* Nav Buttons */}
            <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between px-4 pointer-events-none md:opacity-0 group-hover:opacity-100 transition-opacity z-20">
               <button 
                 onClick={() => {
                   const container = document.getElementById('snippet-scroll');
                   if (container) container.scrollBy({ left: -container.clientWidth * 0.6, behavior: 'smooth' });
                 }}
                 className="w-12 h-12 bg-white/90 backdrop-blur-sm retro-border shadow-[4px_4px_0px_rgba(0,0,0,0.1)] flex items-center justify-center hover:bg-retro-coral hover:text-white transition-all active:translate-y-0.5 pointer-events-auto"
               >
                 <ArrowRight className="rotate-180 w-5 h-5" />
               </button>
               <button 
                 onClick={() => {
                   const container = document.getElementById('snippet-scroll');
                   if (container) container.scrollBy({ left: container.clientWidth * 0.6, behavior: 'smooth' });
                 }}
                 className="w-12 h-12 bg-white/90 backdrop-blur-sm retro-border shadow-[4px_4px_0px_rgba(0,0,0,0.1)] flex items-center justify-center hover:bg-retro-coral hover:text-white transition-all active:translate-y-0.5 pointer-events-auto"
               >
                 <ArrowRight className="w-5 h-5" />
               </button>
            </div>
            
            {/* Scroll Progress Bar */}
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none w-full max-w-[200px] no-print">
               <div className="w-full h-1 bg-retro-brown/10 overflow-hidden rounded-full">
                  <motion.div 
                    style={{ width: `${snippetScrollProgress}%` }}
                    className="h-full bg-retro-coral will-change-[width]"
                  />
               </div>
               <span className="font-mono text-[8px] font-black opacity-40 uppercase tracking-[0.2em]">SWIPE_TO_SEE_COLLECTIONS!</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SELECTED PROJECTS CATEGORIES - COMMENTED OUT TEMPORARILY
      <section id="projects" className="pinstripe-bg p-4 md:p-12 retro-border bg-white shadow-sm rounded-sm overflow-hidden">
        ... (Selected Works Content)
      </section>
      */}

      {/* 4. EXPANDED PROJECT VIEW MODAL */}
      <AnimatePresence>
        {expandedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10 bg-retro-pink/40 backdrop-blur-xl pinstripe-bg no-print"
          >
            {/* Background Clutter / Messy Elements */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30 select-none">
              <div className="absolute top-20 left-20 w-32 h-32 retro-border rounded-full border-dashed rotate-12" />
              <div className="absolute bottom-40 right-40 w-64 h-2 bg-retro-brown rotate-[-45deg]" />
              <div className="absolute top-1/2 left-10 text-[120px] font-display font-black opacity-10">ARCHIVE</div>
              <div className="absolute bottom-10 left-1/4 w-40 h-40 bg-retro-coral/20 rounded-full blur-3xl" />
              <div className="absolute top-1/3 right-10 flex flex-col gap-4 font-mono text-[10px] uppercase font-bold text-retro-brown/40">
                <span>// ASSET_LOAD_SUCCESS</span>
                <span>// STATUS: EXPANDED</span>
                <span>// DATE: 2026.05.03</span>
              </div>
              <div className="absolute top-10 left-10 w-8 h-8 bg-retro-yellow rotate-3 border border-retro-brown shadow-sm" />
              <div className="absolute top-12 left-12 w-8 h-8 bg-retro-coral -rotate-6 border border-retro-brown shadow-sm" />
            </div>

            <motion.div
              layoutId={`project-${expandedProject.id}`}
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="w-full max-w-4xl max-h-[75vh] bg-retro-cream retro-border shadow-2xl relative flex flex-col overflow-hidden"
            >
              {/* Window Header */}
              <div className="bg-retro-brown text-retro-pink p-3 flex justify-between items-center border-b-2 border-retro-brown">
                <div className="flex items-center gap-4">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-retro-coral border border-retro-pink/20" />
                    <div className="w-2.5 h-2.5 rounded-full bg-retro-yellow border border-retro-pink/20" />
                  </div>
                  <span className="font-mono text-[9px] font-bold uppercase tracking-[0.3em] opacity-80">{expandedProject.title}_VIEWER</span>
                </div>
                <button 
                  onClick={() => setExpandedProject(null)}
                  className="px-2 py-0.5 bg-retro-coral text-white font-mono text-[9px] font-bold hover:bg-white hover:text-retro-coral transition-all active:translate-y-px"
                >
                  [X]
                </button>
              </div>

              {/* Window Body */}
              <div className="overflow-y-auto">
                <div className="flex flex-col md:flex-row divide-y-2 md:divide-y-0 md:divide-x-2 divide-retro-brown">
                  {/* LEFT SIDE: HERO IMAGE */}
                  <div className="flex-1 p-6 flex flex-col gap-4">
                    <div className="retro-border shadow-sm overflow-hidden bg-white aspect-video relative group">
                      <img 
                        src={expandedProject.imageUrl} 
                        alt={expandedProject.title} 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-retro-brown/20 to-transparent pointer-events-none" />
                    </div>
                    <div>
                      <h3 className="font-display text-3xl italic font-bold tracking-tight mb-2">{expandedProject.title}</h3>
                      <p className="text-sm font-medium leading-relaxed opacity-90 max-w-prose">
                        {expandedProject.details || "A focused exploration into digital branding and visual storytelling."}
                      </p>
                    </div>

                    {expandedProject.secondaryImage && (
                      <div className="flex flex-col gap-2 mt-4">
                        <span className="font-mono text-[9px] font-bold uppercase text-retro-coral">Context_Archive:</span>
                        <div className="retro-border shadow-sm overflow-hidden bg-white max-h-48 group relative">
                           <img 
                             src={expandedProject.secondaryImage} 
                             alt="Contextual Archive Source" 
                             className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" 
                             referrerPolicy="no-referrer"
                           />
                           <div className="absolute top-2 right-2 bg-retro-brown text-white px-2 py-0.5 font-mono text-[7px]">YOUTUBE_CH_REF</div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* RIGHT SIDE: METADATA & ACTIONS */}
                  <div className="w-full md:w-72 bg-retro-brown/5 p-6 flex flex-col gap-6">
                    <div className="flex flex-col gap-4">
                      <div className="flex flex-col gap-2">
                        <span className="font-mono text-[9px] font-bold uppercase text-retro-coral">Tools_Used:</span>
                        <div className="flex flex-wrap gap-1.5">
                          {expandedProject.tools.map(tool => (
                            <span key={tool} className="px-2 py-0.5 bg-retro-yellow retro-border-thin rounded-sm font-mono text-[9px] font-bold uppercase">{tool}</span>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-col gap-2">
                        <span className="font-mono text-[9px] font-bold uppercase text-retro-coral">Metadata:</span>
                        <div className="p-3 bg-retro-brown text-retro-pink/80 rounded-sm font-mono text-[9px] leading-tight flex flex-col gap-1">
                          <p><span className="opacity-40">FILE:</span> {expandedProject.title.toUpperCase().replace(/\s+/g, '_')}.PNG</p>
                          <p><span className="opacity-40">TYPE:</span> {expandedProject.category.toUpperCase()}</p>
                          <p><span className="opacity-40">RES:</span> 1920X1080_FHD</p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-auto flex flex-col gap-3">
                      <a 
                        href={expandedProject.videoUrl || "#"} 
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full bg-white border-2 border-retro-brown py-3 text-center font-display font-bold italic hover:bg-retro-yellow transition-all shadow-[2px_2px_0px_#3D2B1F] active:shadow-none active:translate-x-0.5 active:translate-y-0.5"
                      >
                        See on YouTube
                      </a>
                      <button 
                        onClick={() => setExpandedProject(null)}
                        className="w-full font-mono text-[9px] font-bold uppercase text-retro-brown/60 hover:text-retro-coral transition-colors"
                      >
                        [RETURN_TO_ARCHIVE]
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative tapes / Clutter on modal edges */}
              <div className="absolute top-12 -right-3 w-10 h-3 bg-retro-coral/40 rotate-45 border-y border-retro-brown/10 pointer-events-none" />
              <div className="absolute bottom-6 -left-3 w-12 h-3 bg-retro-yellow/40 -rotate-12 border-y border-retro-brown/10 pointer-events-none" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 4.1 EXPANDED SNIPPET VIEW */}
      <AnimatePresence>
        {selectedSnippet && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-retro-brown/80 backdrop-blur-sm cursor-zoom-out no-print"
            onClick={() => setSelectedSnippet(null)}
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative max-h-[85vh] max-w-[90vw] flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img 
                src={selectedSnippet.img} 
                alt={selectedSnippet.title}
                className={`max-h-[85vh] w-auto h-auto shadow-2xl rounded-sm border border-white/10 ${selectedSnippet.isHD ? 'opacity-100' : 'opacity-100'}`}
                referrerPolicy="no-referrer"
                loading="eager"
                decoding="sync"
              />
              <button 
                onClick={() => setSelectedSnippet(null)}
                className="absolute -top-12 right-0 md:-right-4 text-white/40 hover:text-white font-mono text-[10px] uppercase tracking-[0.3em] transition-colors p-4"
              >
                Close_X
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 7. SOCIAL / VISUAL EXPERIMENTS - VIETNAM ARCHIVE */}
      <section id="experiments" className="mb-24">
        <RetroWindow title="SNAPSHOT_JOURNAL // VIETNAM_ARCHIVE" headerColor="bg-retro-coral">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 relative z-10">
              <div className="flex flex-col gap-2">
                <span className="font-mono text-[10px] font-bold bg-retro-yellow px-2 py-1 inline-block w-fit retro-border rounded-sm uppercase tracking-widest leading-none">PHOTO_LOG // 2026</span>
                <h2 className="font-display italic text-4xl md:text-6xl leading-none whitespace-nowrap">Vietnam Archive</h2>
              </div>
              <p className="max-w-xs md:text-right font-mono text-[10px] font-bold uppercase tracking-widest opacity-60 leading-relaxed text-balance">
                A collage of moments captured across Vietnam. Drag and drop to interact, double-click to expand!
              </p>
            </div>

            {/* COLLAGE AREA */}
            <div 
              ref={vietnamConstraintsRef}
              className="relative w-full h-[480px] md:h-[720px] bg-retro-brown/5 retro-border-thin rounded-sm overflow-hidden cursor-crosshair group/gallery mt-6"
            >
              {/* Decorative "Desk" Background elements */}
              <div className="absolute inset-0 pinstripe-bg opacity-10 pointer-events-none" />
              <div className="absolute top-10 right-10 w-40 h-40 border-2 border-retro-brown/10 rounded-full border-dashed animate-spin-slow pointer-events-none" />
              <div className="absolute bottom-20 left-20 w-80 h-1 bg-retro-brown/5 -rotate-12 pointer-events-none" />
              
              <div className="absolute inset-0 overflow-visible p-8 md:p-12 relative">
                {vietnamPhotos.map((photo, idx) => (
                  <motion.div
                    key={photo.id}
                    drag
                    dragConstraints={vietnamConstraintsRef}
                    dragMomentum={false}
                    initial={{ 
                      x: 0, 
                      y: 0, 
                      rotate: photo.rotate,
                      opacity: 0,
                      scale: 0.95
                    }}
                    whileInView={{ 
                      opacity: 1, 
                      scale: 1,
                      transition: { delay: idx * 0.05, duration: 0.4 }
                    }}
                    whileHover={{ 
                      scale: 1.02, 
                      zIndex: 50,
                      rotate: photo.rotate + (idx % 2 === 0 ? 1 : -1),
                    }}
                    whileDrag={{ 
                      scale: 1.05, 
                      zIndex: 100,
                      boxShadow: "0 15px 30px rgba(0,0,0,0.15)"
                    }}
                    className={`absolute ${photo.size} bg-white p-2 md:p-3 shadow-lg retro-border-thin group/photo cursor-grab active:cursor-grabbing select-none`}
                    style={{ 
                      left: photo.x, 
                      top: photo.y,
                    }}
                    onDoubleClick={() => setSelectedSnippet({ 
                      id: photo.id + 1000, 
                      img: photo.fullSrc, 
                      title: photo.alt,
                      isHD: true 
                    })}
                  >
                    <div className="relative aspect-square overflow-hidden bg-retro-cream">
                       <img 
                          src={photo.previewSrc} 
                          alt={photo.alt}
                          width={photo.width}
                          height={photo.height}
                          draggable="false"
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover grayscale-20 group-hover/photo:grayscale-0 transition-all duration-700"
                          referrerPolicy="no-referrer"
                       />
                       <div className="absolute inset-0 bg-retro-brown/5 mix-blend-multiply pointer-events-none" />
                    </div>
                    {/* Caption strip like a tape */}
                    <div className="mt-2 md:mt-3 flex justify-between items-center px-1">
                      <span className="font-mono text-[8px] md:text-[10px] font-black uppercase tracking-tighter opacity-40">{photo.alt}</span>
                      <div className="w-1.5 h-1.5 rounded-full bg-retro-coral/30" />
                    </div>
                    {/* Decorative Tape effect */}
                    {idx % 3 === 0 && (
                       <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-12 h-6 bg-retro-yellow/30 backdrop-blur-sm -rotate-2 border-y border-retro-brown/5 z-20 pointer-events-none" />
                    )}
                  </motion.div>
                ))}
              </div>

              <div className="absolute bottom-6 right-6 flex items-center gap-3 bg-white/80 backdrop-blur-md px-4 py-2 retro-border shadow-sm z-50 pointer-events-none opacity-0 group-hover/gallery:opacity-100 transition-opacity no-print">
                <div className="w-2 h-2 rounded-full bg-retro-coral animate-ping" />
                <span className="font-mono text-[9px] font-black uppercase text-retro-brown tracking-widest">Nudge to Move // Double Click to Inspect</span>
              </div>
            </div>
          </div>
        </RetroWindow>
      </section>

      {/* MARQUEE */}
      <div className="w-full bg-retro-brown py-4 overflow-hidden marquee-container rotate-1 mt-12 mb-12">
        <div className="flex animate-marquee whitespace-nowrap gap-12 text-retro-cream font-display font-black text-4xl uppercase tracking-tighter">
          {[...Array(6)].map((_, i) => (
            <span key={i} className="flex gap-12 shrink-0">
              <span>Creative</span>
              <span className="text-retro-coral">✦</span>
              <span>Organized</span>
              <span className="text-retro-yellow">✦</span>
              <span>Playful</span>
              <span className="text-retro-accent">✦</span>
              <span>Expressive</span>
              <span className="text-retro-cream/40">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* 8. CONTACT */}
      <section id="contact" className="pb-24">
        <div className="retro-border border-retro-brown bg-retro-cream p-12 md:p-20 rounded-sm flex flex-col items-center text-center gap-12 shadow relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-3 bg-retro-coral" />
          <div className="absolute top-0 right-0 h-full w-1.5 bg-retro-yellow hidden md:block" />
          
          <div className="flex flex-col gap-6 z-10">
            <h2 className="font-display text-5xl md:text-8xl italic leading-[0.8] tracking-tighter">Let's build <br /><span className="text-retro-coral">together.</span></h2>
            <p className="text-sm font-mono font-bold uppercase tracking-[0.3em] opacity-40 mt-4">Available for Social Media Helper roles</p>
          </div>

            <div className="flex flex-wrap justify-between gap-8 z-10 w-full no-print">
              <button 
                onClick={() => {
                  navigator.clipboard.writeText("vntuwo2-c@my.cityu.edu.hk");
                  setCopied(true);
                  setTimeout(() => setCopied(false), 2000);
                }}
                className="group flex-1 max-w-xs flex items-center justify-between bg-retro-brown text-retro-pink px-8 py-5 retro-border border-retro-brown hover:bg-retro-coral transition-colors cursor-pointer"
              >
                <span className="font-display font-bold text-xl italic">{copied ? 'Email Copied!' : 'Get In Touch'}</span>
                <Mail className="w-6 h-6 group-hover:scale-125 transition-transform" />
              </button>
              <a href="https://www.instagram.com/vladyanetaniaa/" target="_blank" rel="noopener noreferrer" className="group flex-1 max-w-xs flex items-center justify-between bg-white retro-border text-retro-brown px-8 py-5 hover:bg-retro-yellow transition-colors">
                <span className="font-display font-bold text-xl italic">Instagram</span>
                <Instagram className="w-6 h-6 group-hover:rotate-12 transition-transform" />
              </a>
              <button 
                onClick={() => {
                  try {
                    window.print();
                  } catch (e) {
                    alert("To print or save as PDF, please open the application in a 'New Tab' using the icon in the top right corner of the preview!");
                  }
                }}
                className="group flex-1 max-w-xs flex items-center justify-between bg-retro-coral text-white px-8 py-5 retro-border border-retro-brown hover:bg-retro-brown hover:text-retro-pink transition-colors cursor-pointer"
              >
                <span className="font-display font-bold text-xl italic">Get PDF version!</span>
                <Monitor className="w-6 h-6 group-hover:scale-110 transition-transform" />
              </button>
            </div>

          <div className="flex flex-col items-center gap-8 mt-12 z-10 w-full">
             <div className="w-full h-px bg-retro-brown opacity-20" />
             <div className="flex flex-col md:flex-row justify-between w-full font-mono text-[10px] uppercase font-bold tracking-widest opacity-60 gap-4">
                <span>HONG KONG SAR // 2026</span>
                <span className="bg-retro-brown text-retro-pink px-2 py-0.5">CITYUHK UNDERGRADUATE</span>
                <span className="underline decoration-retro-coral underline-offset-4 uppercase tracking-[0.2em]">VLADYA NETANIA TUWO</span>
             </div>
          </div>
        </div>
      </section>

      {/* FOOTER NAV / STATUS BAR */}
      <footer className="fixed bottom-4 md:bottom-6 left-1/2 -translate-x-1/2 z-50 pointer-events-none w-max max-w-[95vw]">
        <div className="bg-retro-cream text-retro-brown px-4 md:px-8 py-2 md:py-3 rounded-sm flex items-center gap-3 md:gap-8 retro-border shadow-lg pointer-events-auto">
          <nav className="flex items-center gap-3 md:gap-8">
            <a href="#hero" className="font-mono text-[9px] md:text-[10px] uppercase font-bold hover:text-retro-coral transition-colors tracking-tighter md:tracking-widest">Start</a>
            <a href="#about" className="font-mono text-[9px] md:text-[10px] uppercase font-bold hover:text-retro-coral transition-colors tracking-tighter md:tracking-widest">Intro</a>
            <a href="#thumbnails" className="font-mono text-[9px] md:text-[10px] uppercase font-bold hover:text-retro-coral transition-colors tracking-tighter md:tracking-widest">Work</a>
            <a href="#contact" className="font-mono text-[9px] md:text-[10px] uppercase font-bold hover:text-retro-coral transition-colors tracking-tighter md:tracking-widest">Talk</a>
          </nav>
          <div className="w-px h-4 bg-retro-brown/20" />
          <div className="flex items-center gap-2 md:gap-3 shrink-0">
            <div className="w-2 md:w-2.5 h-2 md:h-2.5 rounded-full bg-retro-coral animate-pulse" />
            <span className="font-mono text-[8px] md:text-[9px] font-bold uppercase tracking-tighter hidden sm:inline">Online</span>
          </div>
        </div>
      </footer>

    </div>
    </div>
  );
}

