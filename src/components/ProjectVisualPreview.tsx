import React, { useState } from 'react';
import {
  BookOpen,
  Check,
  Compass,
  FileCheck2,
  Film,
  Layers,
  Lock,
  Move,
  RotateCw,
  Search,
  Sparkles,
  Ticket,
} from 'lucide-react';
import { motion } from 'motion/react';
import { ProjectVisualKey } from '../types';

interface ProjectVisualPreviewProps {
  visualKey: ProjectVisualKey;
  title: string;
}

export const ProjectVisualPreview: React.FC<ProjectVisualPreviewProps> = ({
  visualKey,
  title,
}) => {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * 8;
    const rotateX = (0.5 - y) * 8;
    setTilt({
      rotateX,
      rotateY,
      glareX: x * 100,
      glareY: y * 100,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });
  };

  return (
    <div
      className="w-full h-full flex"
      style={{ perspective: '1000px' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        animate={{
          rotateX: tilt.rotateX,
          rotateY: tilt.rotateY,
        }}
        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
        className="relative w-full h-full min-h-[320px] sm:min-h-[360px] rounded-2xl bg-gradient-to-br from-[#FFFDF7] via-[#FFF5E1]/85 to-[#FCECEE]/85 border border-[#F0E2CC] p-4 sm:p-5 flex flex-col justify-between overflow-hidden select-none shadow-[0_10px_30px_-8px_rgba(107,20,38,0.1)]"
        aria-label={`${title} interactive visual preview`}
      >
        {/* Dynamic subtle cream shimmer following cursor */}
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-200"
          style={{
            background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255,255,255,0.92) 0%, rgba(252,236,238,0.22) 42%, transparent 72%)`,
          }}
        />

        {/* Window Chrome */}
        <div className="relative z-10 flex items-center justify-between pb-2.5 mb-3 border-b border-[#F0E2CC]">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#F0E2CC]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#E5C5B5]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#6B1426]/85" />
          </div>
          <span className="text-[11px] font-semibold tracking-wide text-[#6B1426] truncate max-w-[70%]">
            {title}
          </span>
        </div>

        {/* Custom Bright Cream & Rich Burgundy Visual Content */}
        <div className="relative z-10 flex-1 flex flex-col justify-center">
          {visualKey === 'skillextractor-3d' && (
            <div className="space-y-3">
              <div className="flex items-center gap-3.5">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
                  className="w-20 h-20 rounded-full shrink-0 relative flex items-center justify-center shadow-[0_8px_24px_rgba(107,20,38,0.22)]"
                  style={{
                    background:
                      'radial-gradient(circle at 30% 30%, #FFFDF7 0%, #F7D4DA 34%, #8A1B32 74%, #6B1426 100%)',
                  }}
                >
                  <div className="w-16 h-6 rounded-full border border-white/75 rotate-12" />
                  <div className="absolute w-14 h-5 rounded-full border border-white/50 -rotate-45" />
                </motion.div>

                <div className="flex-1 space-y-1.5">
                  <div className="px-3 py-1.5 rounded-lg bg-white border border-[#6B1426]/35 flex items-center justify-between text-[11px]">
                    <span className="font-semibold text-[#1E0A0E]">Non-Negotiable</span>
                    <span className="text-[#6B1426] font-semibold">React · Gemini</span>
                  </div>
                  <div className="px-3 py-1.5 rounded-lg bg-white/90 border border-[#F0E2CC] flex items-center justify-between text-[11px]">
                    <span className="font-semibold text-[#1E0A0E]">Negotiable</span>
                    <span className="text-[#8A1B32] font-semibold">Supabase</span>
                  </div>
                  <div className="px-3 py-1.5 rounded-lg bg-white/80 border border-[#F0E2CC] flex items-center justify-between text-[11px]">
                    <span className="font-semibold text-[#1E0A0E]">Soft Skills</span>
                    <span className="text-[#4A3F42]">Clear Walkthroughs</span>
                  </div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-white border border-[#F0E2CC] text-[11px]">
                <span className="block text-[10px] uppercase tracking-wider text-[#6B1426] font-bold mb-1">
                  Verbatim Evidence Quote · Export Ready
                </span>
                <p className="italic text-[#4A3F42]">
                  “Experience architecting clean interactive dashboards and structured API flows.”
                </p>
              </div>
            </div>
          )}

          {visualKey === 'biocite-rag' && (
            <div className="space-y-3">
              <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-white border border-[#F0E2CC] shadow-xs">
                <Search className="w-3.5 h-3.5 text-[#6B1426] shrink-0" />
                <span className="text-xs font-medium text-[#1E0A0E] truncate">
                  PubMedQA Query: Targeted immunotherapy clinical outcomes
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="p-2.5 rounded-xl bg-white border border-[#F0E2CC]">
                  <span className="block text-[10px] uppercase tracking-wider text-[#6B1426] font-bold">
                    Sparse Lexical
                  </span>
                  <span className="text-xs font-semibold text-[#1E0A0E]">BM25 Retrieval</span>
                </div>
                <div className="p-2.5 rounded-xl bg-white border border-[#F0E2CC]">
                  <span className="block text-[10px] uppercase tracking-wider text-[#8A1B32] font-bold">
                    Dense Vector
                  </span>
                  <span className="text-xs font-semibold text-[#1E0A0E]">FAISS · BGE-Small</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-white border border-[#6B1426]/35 shadow-xs">
                <div className="flex items-center justify-between text-[11px] mb-1">
                  <span className="font-semibold text-[#1E0A0E] inline-flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-[#6B1426]" />
                    Cross-Encoder Reranked Evidence
                  </span>
                  <span className="text-[#6B1426] font-semibold">PMID Grounded</span>
                </div>
                <p className="text-[11px] text-[#4A3F42] leading-relaxed">
                  Top clinical abstract aligned via FastAPI hybrid retrieval endpoint.
                </p>
              </div>
            </div>
          )}

          {visualKey === 'satquery-ai' && (
            <div className="space-y-3">
              <div className="rounded-xl bg-white border border-[#F0E2CC] p-3">
                <div className="flex items-center justify-between text-[10px] font-semibold text-[#4A3F42] mb-2">
                  <span className="inline-flex items-center gap-1 text-[#6B1426]">
                    <Compass className="w-3.5 h-3.5" />
                    Sentinel-1 SAR · Sentinel-2 Optical
                  </span>
                  <span className="text-[#8A1B32]">GeoTIFF Tile</span>
                </div>
                <svg
                  viewBox="0 0 280 105"
                  className="w-full h-24 rounded-lg bg-[#FFF5E1]/55 border border-[#F0E2CC]"
                >
                  <line x1="70" y1="0" x2="70" y2="105" stroke="#F0E2CC" strokeWidth="0.9" />
                  <line
                    x1="140"
                    y1="0"
                    x2="140"
                    y2="105"
                    stroke="#6B1426"
                    strokeWidth="1.2"
                    strokeDasharray="3 3"
                  />
                  <line x1="210" y1="0" x2="210" y2="105" stroke="#F0E2CC" strokeWidth="0.9" />
                  <line x1="0" y1="52" x2="280" y2="52" stroke="#F0E2CC" strokeWidth="0.9" />
                  <path
                    d="M0,78 Q55,60 95,68 T185,46 T280,30 L280,105 L0,105 Z"
                    fill="#FCECEE"
                    stroke="#6B1426"
                    strokeWidth="1.3"
                  />
                  <path
                    d="M18,92 Q85,78 135,84 T245,62"
                    fill="none"
                    stroke="#8A1B32"
                    strokeWidth="1.2"
                  />
                  <rect
                    x="154"
                    y="28"
                    width="62"
                    height="40"
                    rx="4"
                    fill="rgba(107, 20, 38, 0.08)"
                    stroke="#6B1426"
                    strokeWidth="1.3"
                  />
                </svg>
              </div>

              <div className="px-3 py-2 rounded-xl bg-white border border-[#F0E2CC] flex items-center justify-between text-[11px]">
                <span className="text-[#1E0A0E] font-medium">
                  Query: “Detect coastal terrain & water boundaries”
                </span>
                <span className="text-[#6B1426] font-bold">Team OrbitX</span>
              </div>
            </div>
          )}

          {visualKey === 'assignment-system' && (
            <div className="space-y-2.5">
              <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-white border border-[#F0E2CC] text-[11px]">
                <span className="font-semibold text-[#1E0A0E] inline-flex items-center gap-1.5">
                  <FileCheck2 className="w-3.5 h-3.5 text-[#6B1426]" />
                  Faculty Grading Queue
                </span>
                <span className="text-[#6B1426] font-semibold">Role-Based Auth</span>
              </div>

              <div className="space-y-2">
                {[
                  { name: 'Lab 04 · Retrieval Pipeline', role: 'Student Portal', status: 'Submitted' },
                  { name: 'Lab 03 · Graph Traversal', role: 'Faculty Rubric', status: 'Graded · A+' },
                  { name: 'Lab 02 · Relational Schema', role: 'Faculty Rubric', status: 'Graded · A' },
                ].map((row) => (
                  <div
                    key={row.name}
                    className="px-3 py-2.5 rounded-xl bg-white border border-[#F0E2CC] flex items-center justify-between text-[11px]"
                  >
                    <div>
                      <p className="font-semibold text-[#1E0A0E]">{row.name}</p>
                      <p className="text-[10px] text-[#4A3F42]">{row.role}</p>
                    </div>
                    <span className="font-semibold text-[#6B1426]">{row.status}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {visualKey === 'stillwater' && (
            <div className="space-y-2.5">
              <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-white border border-[#F0E2CC] text-[11px]">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#1E0A0E]">
                  <Lock className="w-3.5 h-3.5 text-[#6B1426]" />
                  Supabase Auth · Row Level Security
                </span>
                <span className="text-[#8A1B32] font-semibold">User Isolated</span>
              </div>

              <div className="p-3.5 rounded-xl bg-white border border-[#F0E2CC] space-y-2.5">
                {[
                  { task: 'Finalize FAISS index quantization notes', done: true },
                  { task: 'Verify PostgreSQL RLS policy on tasks', done: true },
                  { task: 'Ship serene CRUD productivity layout', done: false },
                ].map((item) => (
                  <div key={item.task} className="flex items-center gap-2.5 text-xs">
                    <span
                      className={`w-4 h-4 rounded flex items-center justify-center border shrink-0 ${
                        item.done
                          ? 'bg-[#6B1426] border-[#6B1426] text-[#FFFDF7]'
                          : 'bg-white border-[#D9B8B0]'
                      }`}
                    >
                      {item.done && <Check className="w-2.5 h-2.5" />}
                    </span>
                    <span
                      className={
                        item.done ? 'line-through text-[#8D7D82]' : 'text-[#1E0A0E] font-medium'
                      }
                    >
                      {item.task}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {visualKey === 'ipl-booking' && (
            <div className="space-y-3">
              <div className="p-3 rounded-xl bg-white border border-[#F0E2CC] flex flex-col items-center">
                <svg viewBox="0 0 240 110" className="w-full h-24">
                  <ellipse
                    cx="120"
                    cy="55"
                    rx="108"
                    ry="48"
                    fill="#FFF5E1"
                    stroke="#E2CCB0"
                    strokeWidth="1.2"
                  />
                  <ellipse
                    cx="120"
                    cy="55"
                    rx="82"
                    ry="35"
                    fill="#FFFDF7"
                    stroke="#6B1426"
                    strokeWidth="1.2"
                  />
                  <ellipse
                    cx="120"
                    cy="55"
                    rx="52"
                    ry="21"
                    fill="#FCECEE"
                    stroke="#8A1B32"
                    strokeWidth="1.1"
                  />
                  <rect
                    x="114"
                    y="45"
                    width="12"
                    height="20"
                    rx="2"
                    fill="#FFFFFF"
                    stroke="#6B1426"
                    strokeWidth="0.9"
                  />
                  <circle cx="52" cy="40" r="4.5" fill="#6B1426" />
                  <circle cx="63" cy="34" r="4.5" fill="#8A1B32" />
                  <text x="120" y="99" textAnchor="middle" fontSize="8" fill="#4A3F42">
                    Pavilion · East Stand · Corporate Box
                  </text>
                </svg>
              </div>

              <div className="px-3 py-2 rounded-xl bg-white border border-[#F0E2CC] flex items-center justify-between text-[11px]">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#1E0A0E]">
                  <Ticket className="w-3.5 h-3.5 text-[#6B1426]" />
                  2 Seats Selected · Tier A
                </span>
                <span className="text-[#6B1426] font-semibold">Reserved</span>
              </div>
            </div>
          )}

          {visualKey === 'movie-booking' && (
            <div className="space-y-3">
              <div className="p-3 rounded-xl bg-white border border-[#F0E2CC]">
                <div className="w-3/4 mx-auto h-1.5 rounded-full bg-gradient-to-r from-[#F0E2CC] via-[#6B1426] to-[#F0E2CC] mb-1.5" />
                <p className="text-center text-[9px] font-semibold uppercase tracking-[0.2em] text-[#6B1426] mb-3">
                  Cinema Screen
                </p>

                <div className="grid grid-cols-7 gap-1.5 max-w-[205px] mx-auto">
                  {[
                    0, 0, 1, 1, 0, 0, 0,
                    0, 2, 2, 0, 0, 1, 0,
                    1, 1, 0, 0, 0, 0, 1,
                  ].map((state, idx) => (
                    <div
                      key={idx}
                      className={`h-3.5 rounded-t-sm border ${
                        state === 2
                          ? 'bg-[#6B1426] border-[#4A0C18]'
                          : state === 1
                          ? 'bg-[#FCECEE] border-[#E8C5CC]'
                          : 'bg-[#FFFDF7] border-[#F0E2CC]'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-white border border-[#F0E2CC] text-[11px]">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#1E0A0E]">
                  <Film className="w-3.5 h-3.5 text-[#6B1426]" />
                  7:30 PM Showtime · Row B
                </span>
                <span className="text-[#6B1426] font-semibold">B2, B3</span>
              </div>
            </div>
          )}

          {visualKey === 'bmw-showcase' && (
            <div className="space-y-3">
              <div className="p-3.5 rounded-xl bg-white border border-[#F0E2CC]">
                <svg viewBox="0 0 280 92" className="w-full h-22">
                  <line x1="16" y1="74" x2="264" y2="74" stroke="#F0E2CC" strokeWidth="1.2" />
                  <path
                    d="M36,66 Q44,44 82,40 L118,24 Q158,20 198,38 L238,44 Q248,50 246,66 L224,66 A14,14 0 0,0 196,66 L94,66 A14,14 0 0,0 66,66 Z"
                    fill="#FFF5E1"
                    stroke="#1E0A0E"
                    strokeWidth="1.5"
                  />
                  <circle cx="80" cy="66" r="11" fill="#FFFFFF" stroke="#1E0A0E" strokeWidth="1.6" />
                  <circle cx="210" cy="66" r="11" fill="#FFFFFF" stroke="#1E0A0E" strokeWidth="1.6" />
                  <circle cx="80" cy="66" r="4" fill="#6B1426" />
                  <circle cx="210" cy="66" r="4" fill="#6B1426" />
                </svg>
              </div>

              <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-white border border-[#F0E2CC] text-[11px]">
                <span className="font-semibold text-[#1E0A0E]">Multi-Page Automotive Showcase</span>
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-[#FFFDF7] border border-[#F0E2CC]" />
                  <span className="w-3 h-3 rounded-full bg-[#6B1426]" />
                  <span className="w-3 h-3 rounded-full bg-[#1E0A0E]" />
                </div>
              </div>
            </div>
          )}

          {visualKey === 'developer-portfolio' && (
            <div className="space-y-2.5">
              <div className="p-3.5 rounded-xl bg-white border border-[#F0E2CC] space-y-2.5">
                <div className="flex items-center justify-between pb-2 border-b border-[#FFF5E1]">
                  <div className="h-2.5 w-20 rounded-full bg-[#1E0A0E]" />
                  <div className="flex gap-1.5">
                    <div className="h-1.5 w-6 rounded-full bg-[#F0E2CC]" />
                    <div className="h-1.5 w-6 rounded-full bg-[#E8C5CC]" />
                    <div className="h-1.5 w-6 rounded-full bg-[#6B1426]" />
                  </div>
                </div>
                <div className="grid grid-cols-12 gap-2.5 pt-1">
                  <div className="col-span-5 h-16 rounded-lg bg-[#FCECEE] border border-[#F0E2CC] flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-[#6B1426]" />
                  </div>
                  <div className="col-span-7 space-y-1.5 py-1">
                    <div className="h-3 w-4/5 rounded bg-[#6B1426]/85" />
                    <div className="h-2 w-full rounded bg-[#F0E2CC]" />
                    <div className="h-2 w-2/3 rounded bg-[#FFF5E1]" />
                    <div className="h-4 w-16 rounded-full bg-[#6B1426] mt-2" />
                  </div>
                </div>
              </div>

              <div className="px-3 py-2 rounded-xl bg-white border border-[#F0E2CC] flex items-center justify-between text-[11px]">
                <span className="font-semibold text-[#1E0A0E]">Bright Cream Editorial Glass</span>
                <span className="text-[#6B1426] font-semibold">Vercel Live</span>
              </div>
            </div>
          )}

          {visualKey === 'graphics-editor-c' && (
            <div className="space-y-2.5">
              <div className="p-3 rounded-xl bg-white border border-[#F0E2CC]">
                <div className="grid grid-cols-11 gap-0.5 text-center font-mono text-[10px] leading-tight">
                  {[
                    '.','.','.','.','.','*','.','.','.','.','.',
                    '.','.','.','.','*','.','*','.','.','.','.',
                    '.','.','.','*','.','.','.','*','.','.','.',
                    '.','.','*','.','.','.','.','.','*','.','.',
                    '.','.','.','*','.','.','.','*','.','.','.',
                    '.','.','.','.','*','.','*','.','.','.','.',
                    '.','.','.','.','.','*','.','.','.','.','.',
                  ].map((ch, idx) => (
                    <span
                      key={idx}
                      className={`py-0.5 rounded-[3px] ${
                        ch === '*'
                          ? 'bg-[#FCECEE] text-[#6B1426] font-bold border border-[#6B1426]/35'
                          : 'text-[#B5A0A6]'
                      }`}
                    >
                      {ch}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-white border border-[#F0E2CC] text-[11px] text-[#1E0A0E]">
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <Move className="w-3 h-3 text-[#6B1426]" />
                  2D Array Rasterizer
                </span>
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <RotateCw className="w-3 h-3 text-[#8A1B32]" />
                  Affine Transforms
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Visual Footer */}
        <div className="relative z-10 pt-2.5 mt-3 border-t border-[#F0E2CC] flex items-center justify-between text-[11px] text-[#4A3F42]">
          <span className="inline-flex items-center gap-1">
            <Layers className="w-3 h-3 text-[#6B1426]" />
            <span>Interactive Preview</span>
          </span>
          <span className="text-[#6B1426] font-semibold">Hover to Tilt</span>
        </div>
      </motion.div>
    </div>
  );
};
