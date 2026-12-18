import { useState } from 'react'
import {
  CaretDown,
  Image as ImageIcon,
  Lightning,
  Lock,
  PaperPlaneTilt,
  Play,
  PushPin,
  SealCheck,
  Sparkle,
  VideoCamera,
} from '@phosphor-icons/react'
import sampleAvatar from '../../assets/sample-avatar.jpg'
import { getWebsiteTheme } from '../../constants/websiteTheme'

const HIGHLIGHTS = ['Yoga', 'Recipes', 'Studio', 'Q&A', 'Travel', 'Tips']

const AUDIO_BARS = [
  4, 11, 15, 14, 7, 8, 14, 15, 11, 4, 11, 15, 13, 7, 8, 14, 15, 11, 4, 11, 15,
  13, 7, 8, 14, 15, 10, 4, 12, 15, 13, 7, 8, 14,
]

/**
 * 1a — Creator Website Home (Desktop) embedded inside Browser Chrome (1:1912) on 3g.
 * Reacts live to the selected accentColor, fontFamily, and the user's profile data from 3f.
 */
export function CreatorSitePreview({
  username = 'aanya',
  displayName = 'Aanya Kapoor',
  avatarUrl = '',
  accentColor = 'purple',
  fontFamily = 'Geist',
}) {
  const [activeFilter, setActiveFilter] = useState('All')
  const { accent: theme, fontCss: previewFont } = getWebsiteTheme({
    accentColor,
    fontFamily,
  })
  const resolvedAvatar = avatarUrl || sampleAvatar

  return (
    <div className="flex w-full flex-col overflow-hidden rounded-[16px] border border-[var(--border-default)] bg-white shadow-[0px_8px_32px_0px_#00000012]">
      {/* Browser Chrome Bar (1:1913) */}
      <div className="flex h-[44px] items-center gap-3 border-b border-[var(--border-subtle)] bg-[#f8f8fa] px-4">
        <div className="flex items-center gap-2">
          <span className="size-[8px] rounded-full bg-[#e2e0e6]" />
          <span className="size-[8px] rounded-full bg-[#e2e0e6]" />
          <span className="size-[8px] rounded-full bg-[#e2e0e6]" />
        </div>
        <div className="flex h-[25px] items-center rounded-[6px] border border-[var(--border-default)] bg-white px-3 text-[11px] font-medium text-[var(--text-secondary)]">
          creators.app/{username}
        </div>
      </div>

      {/* Scrollable Creator Website Content */}
      <div
        style={{ fontFamily: previewFont }}
        className="max-h-[680px] overflow-y-auto bg-white text-[var(--text-primary)]"
      >
        {/* Sticky Website Header (1:1923) */}
        <div className="sticky top-0 z-10 flex h-[40px] items-center justify-between border-b border-[var(--border-subtle)] bg-white/95 px-5 backdrop-blur-sm">
          <div className="flex items-center gap-4 text-[11px] font-medium">
            <span className="border-b-2 border-[var(--text-primary)] pb-1 font-semibold text-[var(--text-primary)]">
              Home
            </span>
            <span className="pb-1 text-[var(--text-secondary)]">Exclusive</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[11px] font-medium text-[var(--text-secondary)]">
              Log In
            </span>
            <span
              style={{ backgroundColor: theme.hex }}
              className="rounded-[6px] px-2.5 py-1 text-[10px] font-semibold text-white transition-colors"
            >
              Subscribe
            </span>
            <span className="flex size-[20px] items-center justify-center rounded-[6px] border border-[var(--border-default)] text-[var(--text-secondary)]">
              <PaperPlaneTilt size={10} />
            </span>
          </div>
        </div>

        {/* 3-Column Body (1:1931) */}
        <div className="grid grid-cols-1 gap-4 px-5 py-5 md:grid-cols-[205px_1fr_165px]">
          {/* Column 1: Profile + Highlights (1:1932) */}
          <div className="flex flex-col gap-5">
            <div className="overflow-hidden rounded-[12px] border border-[var(--border-subtle)] bg-white">
              {/* Hero cover */}
              <div
                style={{
                  background: `linear-gradient(135deg, ${theme.softBg} 0%, #f1f0ec 100%)`,
                }}
                className="h-[135px] w-full"
              />

              {/* Overlapping Avatar + Bio */}
              <div className="-mt-[30px] flex flex-col items-center px-3 pb-4 text-center">
                <img
                  src={resolvedAvatar}
                  alt={displayName}
                  className="size-[58px] rounded-full border-2 border-white object-cover shadow-sm"
                />
                <div className="mt-1.5 flex items-center gap-1">
                  <span className="text-[13px] font-semibold text-[var(--text-primary)]">
                    {displayName}
                  </span>
                  <SealCheck
                    size={12}
                    weight="fill"
                    style={{ color: theme.hex }}
                  />
                </div>
                <p className="mt-1.5 text-[10px] leading-[1.45] text-[var(--text-secondary)]">
                  Yoga teacher &amp; wellness coach · slow living advocate. Sharing what’s helping me build a life that feels good.
                </p>

                <div className="mt-3 grid w-full grid-cols-2 gap-1.5">
                  <span
                    style={{ backgroundColor: theme.hex }}
                    className="flex h-[27px] items-center justify-center rounded-[6px] text-[10px] font-semibold text-white transition-colors"
                  >
                    Subscribe
                  </span>
                  <span className="flex h-[27px] items-center justify-center gap-1 rounded-[6px] border border-[var(--border-default)] bg-[var(--action-secondary)] text-[10px] font-semibold text-[var(--text-primary)]">
                    <span>Connect</span>
                    <CaretDown size={9} />
                  </span>
                </div>
              </div>
            </div>

            {/* Highlights Strip (1:1950) */}
            <div>
              <p className="text-[11px] font-semibold text-[var(--text-primary)]">
                Highlights
              </p>
              <div className="mt-2 grid grid-cols-6 gap-1.5">
                {HIGHLIGHTS.map((item) => (
                  <div key={item} className="flex flex-col items-center gap-1">
                    <div
                      style={{ borderColor: theme.border, backgroundColor: theme.softBg }}
                      className="size-[28px] rounded-full border"
                    />
                    <span className="text-[8px] text-[var(--text-secondary)]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Column 2: Posts Feed (1:1971) */}
          <div className="flex min-w-0 flex-col gap-3">
            {/* Filter Pills (1:1972) */}
            <div className="flex items-center gap-1.5">
              {['All', 'Members Only', 'Public'].map((tab) => {
                const active = activeFilter === tab
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveFilter(tab)}
                    style={
                      active
                        ? { backgroundColor: theme.hex, color: '#ffffff' }
                        : undefined
                    }
                    className={`cursor-pointer rounded-full px-2.5 py-1 text-[10px] font-medium transition ${
                      active
                        ? ''
                        : 'bg-[var(--surface-base)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {tab}
                  </button>
                )
              })}
            </div>

            <span className="text-[10px] font-medium text-[var(--text-tertiary)]">
              Recent
            </span>

            {/* Post 1: Pinned Carousel Grid */}
            {activeFilter !== 'Members Only' && (
              <div className="flex flex-col gap-2 border-b border-[var(--border-subtle)] pb-3">
                <div className="flex items-center gap-2 text-[9px] text-[var(--text-tertiary)]">
                  <span className="inline-flex items-center gap-0.5 font-medium text-[var(--text-primary)]">
                    <PushPin size={9} />
                    Pinned
                  </span>
                  <span>1h ago</span>
                </div>

                <div className="grid h-[145px] grid-cols-[1.45fr_1fr] gap-1">
                  <div className="flex items-center justify-center rounded-[6px] bg-[var(--surface-base)] text-[var(--text-tertiary)]">
                    <ImageIcon size={16} />
                  </div>
                  <div className="grid grid-cols-2 grid-rows-2 gap-1">
                    <div className="flex items-center justify-center rounded-[6px] bg-[var(--surface-base)] text-[var(--text-tertiary)]">
                      <ImageIcon size={12} />
                    </div>
                    <div className="flex items-center justify-center rounded-[6px] bg-[var(--surface-base)] text-[var(--text-tertiary)]">
                      <ImageIcon size={12} />
                    </div>
                    <div className="flex items-center justify-center rounded-[6px] bg-[var(--surface-base)] text-[var(--text-tertiary)]">
                      <ImageIcon size={12} />
                    </div>
                    <div className="flex items-center justify-center rounded-[6px] bg-[#2e2c36] text-[12px] font-semibold text-white">
                      +3
                    </div>
                  </div>
                </div>

                <p className="text-[11px] text-[var(--text-primary)]">
                  Sunday market haul + what’s in my studio bag this week
                </p>
              </div>
            )}

            {/* Post 2: Text Post */}
            {activeFilter !== 'Members Only' && (
              <div className="flex flex-col gap-1 border-b border-[var(--border-subtle)] pb-3">
                <span className="text-[9px] text-[var(--text-tertiary)]">
                  2h ago
                </span>
                <p className="text-[11px] leading-relaxed text-[var(--text-primary)]">
                  Three things I wish someone told me before my first year of teaching yoga: your body will not look like your students’ bodies, rest is a practice not a reward...
                </p>
                <span className="text-[10px] font-medium text-[var(--text-secondary)]">
                  see more
                </span>
              </div>
            )}

            {/* Post 3: Portrait Video Reel */}
            {activeFilter !== 'Members Only' && (
              <div className="flex flex-col gap-2 border-b border-[var(--border-subtle)] pb-3">
                <span className="text-[9px] text-[var(--text-tertiary)]">
                  18h ago
                </span>
                <div className="mx-auto relative flex h-[175px] w-[108px] items-center justify-center rounded-[8px] bg-[#1e1d24] text-white">
                  <div className="flex size-[28px] items-center justify-center rounded-full bg-white/20">
                    <Play size={12} weight="fill" />
                  </div>
                  <span className="absolute bottom-2 right-2 rounded bg-black/60 px-1.5 py-0.5 text-[9px]">
                    0:48
                  </span>
                </div>
                <p className="text-[11px] text-[var(--text-primary)]">
                  Quick tip: reset your breath before a hard set
                </p>
              </div>
            )}

            {/* Post 4: Poll */}
            {activeFilter !== 'Members Only' && (
              <div className="flex flex-col gap-1.5 border-b border-[var(--border-subtle)] pb-3">
                <span className="text-[9px] text-[var(--text-tertiary)]">
                  2d ago
                </span>
                <div className="relative flex h-[24px] items-center justify-between overflow-hidden rounded-[6px] border border-[var(--border-subtle)] px-2.5 text-[10px]">
                  <div
                    style={{ backgroundColor: theme.softBg, width: '62%' }}
                    className="absolute inset-y-0 left-0"
                  />
                  <span className="relative z-10 font-medium">HIIT</span>
                  <span className="relative z-10 font-semibold">62%</span>
                </div>
                <div className="relative flex h-[24px] items-center justify-between overflow-hidden rounded-[6px] border border-[var(--border-subtle)] px-2.5 text-[10px]">
                  <div
                    style={{ backgroundColor: theme.softBg, width: '38%' }}
                    className="absolute inset-y-0 left-0"
                  />
                  <span className="relative z-10 font-medium">Yoga Flow</span>
                  <span className="relative z-10 font-semibold">38%</span>
                </div>
                <p className="text-[11px] text-[var(--text-primary)]">
                  Which workout style should I cover next week?
                </p>
              </div>
            )}

            {/* Post 5: Locked PPV Video (Members / All) */}
            {activeFilter !== 'Public' && (
              <div className="flex flex-col gap-2 border-b border-[var(--border-subtle)] pb-3">
                <div className="flex items-center justify-between text-[9px] text-[var(--text-tertiary)]">
                  <span>2 days ago</span>
                  <span className="inline-flex items-center gap-1 rounded bg-[var(--surface-base)] px-1.5 py-0.5 font-semibold text-[var(--text-primary)]">
                    <Lock size={8} />
                    PPV
                  </span>
                </div>

                <div className="relative flex h-[130px] flex-col items-center justify-center gap-1.5 rounded-[8px] bg-[#22202b] text-white">
                  <VideoCamera size={16} className="opacity-60" />
                  <span
                    style={{ backgroundColor: theme.hex }}
                    className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[9px] font-semibold"
                  >
                    <Lock size={8} />
                    Unlock · ₹99
                  </span>
                  <span className="absolute left-2 top-2 rounded bg-black/50 px-1.5 py-0.5 text-[8px]">
                    16:9
                  </span>
                  <span className="absolute bottom-2 right-2 rounded bg-black/50 px-1.5 py-0.5 text-[8px]">
                    0:32
                  </span>
                </div>

                <p className="text-[11px] text-[var(--text-primary)]">
                  Full studio walkthrough + gear list (members bonus cut)
                </p>
              </div>
            )}

            {/* Post 6: Audio Voice Note */}
            {activeFilter !== 'Members Only' && (
              <div className="flex flex-col gap-1.5 pb-1">
                <span className="text-[9px] text-[var(--text-tertiary)]">
                  4d ago
                </span>
                <div className="flex h-[34px] items-center justify-between rounded-[8px] border border-[var(--border-subtle)] bg-[var(--surface-base)] px-2.5">
                  <div className="flex items-center gap-2">
                    <span
                      style={{ backgroundColor: theme.hex }}
                      className="flex size-[20px] items-center justify-center rounded-full text-white"
                    >
                      <Play size={8} weight="fill" />
                    </span>
                    <div className="flex items-center gap-[2px]">
                      {AUDIO_BARS.map((height, idx) => (
                        <span
                          key={idx}
                          style={{ height: `${height}px` }}
                          className="w-[1.5px] rounded-full bg-[var(--text-secondary)]/70"
                        />
                      ))}
                    </div>
                  </div>
                  <span className="text-[9px] text-[var(--text-secondary)]">
                    1:12
                  </span>
                </div>
                <p className="text-[11px] text-[var(--text-primary)]">
                  Voice note: staying consistent when motivation dips
                </p>
              </div>
            )}
          </div>

          {/* Column 3: Announcements + Subscriptions (1:2399) */}
          <div className="flex flex-col gap-4">
            {/* Announcement Card */}
            <div className="flex flex-col gap-2">
              <div
                style={{ backgroundColor: theme.hex }}
                className="flex flex-col gap-2 rounded-[12px] p-3 text-white transition-colors"
              >
                <span className="inline-flex w-fit items-center gap-1 rounded-full bg-white/15 px-2 py-0.5 text-[8px] font-semibold">
                  <span className="size-[4px] rounded-full bg-emerald-300" />
                  UPCOMING EVENT
                </span>
                <p className="mt-2 text-[11px] font-semibold leading-snug">
                  Live Q&amp;A: Building a Slow Morning Routine
                </p>
                <p className="text-[9px] text-white/80">Sun, Aug 24 · 7:00 PM</p>
                <span className="mt-0.5 w-fit rounded-[6px] bg-white px-2.5 py-1 text-[9px] font-semibold text-[var(--text-primary)]">
                  Set Reminder
                </span>
              </div>

              <div className="flex justify-center gap-1">
                <span
                  style={{ backgroundColor: theme.hex }}
                  className="h-[3px] w-[9px] rounded-full"
                />
                <span className="size-[3px] rounded-full bg-[var(--border-default)]" />
                <span className="size-[3px] rounded-full bg-[var(--border-default)]" />
              </div>
            </div>

            {/* Subscriptions (1:2415) */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-[var(--text-primary)]">
                  Subscriptions
                </span>
                <span className="text-[9px] text-[var(--text-secondary)]">
                  View all ›
                </span>
              </div>

              <div className="rounded-[10px] border border-[var(--border-default)] p-2.5">
                <p className="text-[10px] font-semibold">Community</p>
                <p className="mt-0.5 text-[14px] font-bold">
                  ₹199
                  <span className="text-[9px] font-normal text-[var(--text-secondary)]">
                    /mo
                  </span>
                </p>
                <p className="mt-0.5 text-[9px] text-[var(--text-secondary)]">
                  Community posts &amp; Lives
                </p>
                <span
                  style={{ backgroundColor: theme.hex }}
                  className="mt-2 flex h-[24px] w-full items-center justify-center rounded-[6px] text-[10px] font-semibold text-white transition-colors"
                >
                  Join
                </span>
              </div>

              <div className="rounded-[10px] border border-[var(--border-default)] p-2.5">
                <p className="text-[10px] font-semibold">Inner Circle</p>
                <p className="mt-0.5 text-[14px] font-bold">
                  ₹599
                  <span className="text-[9px] font-normal text-[var(--text-secondary)]">
                    /mo
                  </span>
                </p>
                <p className="mt-0.5 text-[9px] text-[var(--text-secondary)]">
                  Everything + 1:1 access
                </p>
                <span
                  style={{ backgroundColor: theme.hex }}
                  className="mt-2 flex h-[24px] w-full items-center justify-center rounded-[6px] text-[10px] font-semibold text-white transition-colors"
                >
                  Join
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer (1:2445) */}
        <footer className="border-t border-[var(--border-subtle)] bg-[var(--action-secondary)] px-5 py-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] text-[var(--text-secondary)]">
            <span className="inline-flex items-center gap-1 font-medium">
              <Lightning size={10} weight="fill" />
              Powered by Creator-O
            </span>
            <span>2.4K Subscribers</span>
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3 text-[9px] text-[var(--text-tertiary)]">
            <span>
              © 2026 {displayName} · creators.app/{username}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border-default)] bg-white px-2.5 py-1 font-medium text-[var(--text-primary)]">
              <Sparkle size={9} style={{ color: theme.hex }} />
              Create your own website
            </span>
          </div>
        </footer>
      </div>
    </div>
  )
}
