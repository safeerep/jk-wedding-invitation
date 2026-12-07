import { useEffect, useRef, useState, type CSSProperties, type FormEvent, type RefObject } from 'react'

/* ------------------------------------------------------------------ */
/* Theme                                                               */
/* ------------------------------------------------------------------ */

// Decorative images. Place the theme's .webp files in public/images/themes/qasr-blue/
const IMG = '/images/themes/qasr-blue'

const BROWN = '#72614b' // rgb(114, 97, 75)
const BLUE = '#5e7e9b' // rgb(94, 126, 155)
const CREAM = '#f8f3e7' // rgb(248, 243, 231)

const FONT = {
    display: '"Viaoda Libre", "EB Garamond", serif',
    script: '"Alex Brush", "Great Vibes", cursive',
    scriptAlt: '"Ms Madi", "Alex Brush", cursive',
    times: '"Times New Roman", Times, serif',
    body: 'Baskerville, "Libre Baskerville", "Times New Roman", serif',
    cormorant: '"Cormorant Garamond", "Times New Roman", serif',
    garamond: '"EB Garamond", serif',
}

// const MUSIC_SRC = '/assets/tu-zariya.mp3'
const MUSIC_SRC = '/assets/nasheed.mp3'

/**
 * Fluid font size that scales with the invitation card width (container query units),
 * clamped between a readable minimum on small phones and a maximum on wide screens.
 * The card is a size container, so `cqw` = 1% of the card width (≤480px on phones, ≤900px on desktop).
 */
const fs = (min: number, cqw: number, max: number): CSSProperties => ({
    fontSize: `clamp(${min}px, ${cqw}cqw, ${max}px)`,
})

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const WEDDING = {
    shortNames: ['Jk', 'Rinzi'] as const,
    groom: 'Muhamad Jasim K K',
    bride: 'Fathima Rinzi V V',
    families: [
        { parents: ['Mr. Mujeeb Rahman K K', 'Mrs. Raheena KP'], address: 'Karimbumkandathil House, Mayyerichira' },
        { parents: ['Mr. Assainar V V', 'Mrs. Sulaikha MP'], address: 'ValiyaValappil House, Cheravannur' },
    ],
    // 27 Dec 2026, 11:00 IST
    date: new Date('2026-12-27T11:00:00+05:30'),
    time: '11:00',
    weekday: 'SUNDAY',
    venue: 'Amanath Convention Centre',
    schedule: [
        { label: 'Welcome', icon: 'cake.webp' },
        { label: 'Main Course', icon: 'opening.webp' },
        { label: 'Photoshoot', icon: 'ring.webp' },
        { label: 'Farewell', icon: null },
    ],
}

const enc = encodeURIComponent
const CALENDAR_URL =
    'https://www.google.com/calendar/render?action=TEMPLATE' +
    `&text=${enc(`${WEDDING.groom} & ${WEDDING.bride}'s Wedding Celebration`)}` +
    '&dates=20261227T053000Z/20261227T073000Z&ctz=Asia/Calcutta' +
    `&details=${enc(`Join us to celebrate the marriage of ${WEDDING.groom} & ${WEDDING.bride} at ${WEDDING.venue}`)}` +
    `&location=${enc(WEDDING.venue)}`
const MAP_EMBED_URL = `https://maps.google.com/maps?q=${enc(WEDDING.venue)}&output=embed`
const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${enc(WEDDING.venue)}`

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

function Deco({ src, className = '', style }: { src: string; className?: string; style?: CSSProperties }) {
    return (
        <img
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            src={`${IMG}/${src}`}
            className={`pointer-events-none absolute h-auto max-w-none object-contain ${className}`}
            style={style}
        />
    )
}

function HouseBackground({ offset }: { offset: string }) {
    return (
        <Deco
            src="house-background.webp"
            className="left-[-56.46%] top-0 w-[213.15%] opacity-40 -z-10"
            style={{ transform: `translateY(${offset})` }}
        />
    )
}

function SectionTitle({ children, as: Tag = 'h2' }: { children: string; as?: 'h2' | 'h3' }) {
    return (
        <Tag
            className="font-bold text-center uppercase text-balance leading-tight"
            style={{ color: BROWN, fontFamily: FONT.times, ...(Tag === 'h2' ? fs(19, 5.2, 28) : fs(17, 4.6, 25)) }}
        >
            {children}
        </Tag>
    )
}

function useCountdown(target: Date) {
    const [now, setNow] = useState(() => Date.now())
    useEffect(() => {
        const id = setInterval(() => setNow(Date.now()), 1000)
        return () => clearInterval(id)
    }, [])
    const diff = Math.max(0, target.getTime() - now)
    const s = Math.floor(diff / 1000)
    return {
        days: Math.floor(s / 86400),
        hours: Math.floor((s % 86400) / 3600),
        minutes: Math.floor((s % 3600) / 60),
        seconds: s % 60,
        done: diff === 0,
    }
}

/* ------------------------------------------------------------------ */
/* Sections                                                            */
/* ------------------------------------------------------------------ */

function Hero() {
    const [a, b] = WEDDING.shortNames
    const nameStyle = { fontFamily: FONT.display, color: BLUE, ...fs(30, 9.2, 76) }
    return (
        <section className="relative isolate w-full aspect-[441/799]">
            <HouseBackground offset="-2.41%" />
            <Deco src="curtain-decoration.webp" className="left-[-24.04%] top-[-27.66%] w-[147.85%] z-[2]" />
            <Deco src="wallframe-decoration.webp" className="left-[-7%] top-[-1%] w-[114.74%] z-0" />
            <Deco src="house2-decoration.webp" className="left-1/2 -translate-x-1/2 top-[23.9%] w-[143.08%] z-[1]" />
            <Deco src="lamp-decoration.webp" className="left-[10.2%] top-[-0.38%] w-[10.2%] z-[3]" />
            <Deco src="lamp-decoration.webp" className="left-[76.64%] top-[-0.38%] w-[10.2%] z-[3]" />
            <Deco src="flower-decoration.webp" className="left-[-7.48%] top-[-8.51%] w-[34.69%] z-[4]" />
            <Deco src="flower-decoration.webp" className="left-[74.38%] top-[-8.51%] w-[34.69%] -scale-x-100 z-[4]" />

            <p
                className="absolute left-1/2 top-[14.14%] -translate-x-1/2 z-20 w-[56%] text-center uppercase text-balance leading-snug"
                style={{ color: BROWN, letterSpacing: '0.06em', ...fs(11, 3.1, 20) }}
            >
                Welcome to our wedding
            </p>
            <div className="absolute left-1/2 top-[22.03%] -translate-x-1/2 z-20 flex w-[72%] max-w-[330px] md:max-w-[560px] flex-col items-center text-center leading-none">
                <span className="whitespace-nowrap uppercase" style={nameStyle}>{a}</span>
                <span className="my-[0.1em]" style={{ fontFamily: FONT.script, color: BROWN, ...fs(26, 7.8, 62) }}>&amp;</span>
                <span className="whitespace-nowrap uppercase" style={nameStyle}>{b}</span>
            </div>
        </section>
    )
}

function Couple() {
    const coupleName = (name: string, role: string) => (
        <>
            <h3
                className="w-full min-h-[64px] md:min-h-[80px] flex items-center justify-center leading-[1.3] text-balance"
                style={{ fontFamily: FONT.display, color: BROWN, ...fs(25, 7.6, 50) }}
            >
                {name}
            </h3>
            <div className="uppercase" style={{ color: BLUE, fontFamily: FONT.cormorant, letterSpacing: '0.12em', ...fs(12, 3, 16) }}>
                {role}
            </div>
        </>
    )

    const family = (f: (typeof WEDDING.families)[number]) => (
        <div className="row-span-4 grid grid-rows-subgrid justify-items-center justify-self-center min-w-0 text-center max-w-[169px] md:max-w-[300px]">
            <span className="mb-1" />
            {f.parents.map((p) => (
                <span key={p} className="font-semibold leading-snug text-balance" style={fs(12, 3.2, 17)}>
                    {p}
                </span>
            ))}
            <div className="text-balance mt-2 leading-snug" style={{ color: BLUE, ...fs(11, 2.9, 14) }}>
                {f.address}
            </div>
        </div>
    )

    return (
        <section className="relative isolate px-[24px] min-[380px]:px-[37px] md:px-[64px] pt-[12px] md:pt-[24px] pb-[20px] md:pb-[40px] z-10">
            <HouseBackground offset="-6.67%" />
            <Deco src="frame-decoration.webp" className="left-[-2.49%] top-[-90px] md:top-[-243px] w-[104.54%] z-[1]" />
            <Deco src="archframe1-decoration.webp" className="z-[1] top-[-91px] md:top-[-186px]" style={{ left: '-16.55%', width: '41.27%' }} />
            <Deco src="archframe1-decoration.webp" className="-scale-x-100 z-[1] top-[-91px] md:top-[-186px]" style={{ left: '75.28%', width: '41.27%' }} />
            <Deco src="flower-decoration.webp" className="z-[1] top-[-156px] md:top-[-318px]" style={{ left: '-6.35%', width: '34.69%' }} />
            <Deco src="flower-decoration.webp" className="-scale-x-100 z-[1] top-[-156px] md:top-[-318px]" style={{ left: '71.66%', width: '34.69%' }} />
            <Deco src="tree-decoration.webp" className="z-[1] bottom-[120px] md:bottom-[245px]" style={{ left: '-25.4%', width: '52.15%' }} />
            <Deco src="tree-decoration.webp" className="-scale-x-100 z-[1] bottom-[120px] md:bottom-[245px]" style={{ left: '73.25%', width: '52.15%' }} />

            <div className="relative z-10 flex flex-col items-center gap-5 md:gap-7">
                <SectionTitle>Wedding Info</SectionTitle>

                <div
                    className="w-full grid grid-cols-[1fr_auto_1fr] justify-center gap-x-3 md:gap-x-6 grid-rows-[repeat(4,auto)] gap-y-1"
                    style={{ color: BROWN, fontFamily: FONT.body }}
                >
                    {family(WEDDING.families[0])}
                    <img
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        src={`${IMG}/line-decoration.webp`}
                        className="row-span-4 self-center h-[51px] md:h-[72px] w-auto object-contain"
                    />
                    {family(WEDDING.families[1])}
                </div>

                <div
                    className="relative text-center leading-normal flex flex-col gap-1 mx-auto md:max-w-[560px]"
                    style={{ fontFamily: FONT.body, color: BROWN, ...fs(14, 4, 22) }}
                >
                    WE JOYFULLY ANNOUNCE
                    <br />
                    THE WEDDING OF OUR CHILDREN
                </div>

                <div className="w-full min-w-0 relative flex flex-col items-center text-center gap-3 md:gap-4 font-bold">
                    {coupleName(WEDDING.groom, 'Groom')}
                    <div className="leading-none" style={{ color: BROWN, fontFamily: FONT.scriptAlt, ...fs(18, 9, 28) }}>
                        &amp;
                    </div>
                    {coupleName(WEDDING.bride, 'Bride')}
                </div>

                <img
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    src={`${IMG}/goldenline-decoration.webp`}
                    className="mx-auto block h-auto w-[43.5%] max-w-[192px] md:max-w-[260px] object-contain mt-7 md:mt-9"
                />
            </div>
        </section>
    )
}

function MonthCalendar({ date }: { date: Date }) {
    const year = date.getFullYear()
    const month = date.getMonth()
    const highlight = date.getDate()
    const daysInMonth = new Date(year, month + 1, 0).getDate()
    const leading = (new Date(year, month, 1).getDay() + 6) % 7 // Monday-first
    const cells = [...Array(leading).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)]
    const title = date.toLocaleString('en-US', { month: 'long', year: 'numeric' })

    return (
        <div className="w-full mx-auto rounded-lg overflow-hidden" style={{ color: BROWN }}>
            <div
                className="text-center py-2.5 font-bold tracking-wide border-b"
                style={{ borderColor: `color-mix(in srgb, ${BROWN} 27%, transparent)`, fontFamily: FONT.times, ...fs(16, 4, 20) }}
            >
                {title}
            </div>
            <div className="grid grid-cols-7 border-b-2" style={{ borderColor: BROWN }}>
                {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((d) => (
                    <div key={d} className="text-center py-1.5 text-[11px] md:text-[12px] font-medium opacity-70">
                        {d}
                    </div>
                ))}
            </div>
            <div className="grid grid-cols-7 gap-y-0.5 px-1 py-2">
                {cells.map((day, i) => (
                    <div key={i} className="flex items-center justify-center h-[30px] md:h-[34px]">
                        {day === highlight ? (
                            <div className="relative w-[26px] h-[24px] md:w-[30px] md:h-[28px] flex items-center justify-center">
                                <img alt="" aria-hidden="true" src={`${IMG}/heart.webp`} className="absolute inset-0 w-full h-full object-contain" />
                                <span className="relative z-10 text-[11px] md:text-[12px] font-bold text-white">{day}</span>
                            </div>
                        ) : (
                            day && <span className="text-[13px] md:text-[14px]">{day}</span>
                        )}
                    </div>
                ))}
            </div>
        </div>
    )
}

function Countdown() {
    const { days, hours, minutes, seconds, done } = useCountdown(WEDDING.date)
    return (
        <div className="flex items-center justify-center flex-col mt-4">
            <h2 className="uppercase tracking-wide" style={{ fontFamily: FONT.body, color: BLUE, ...fs(14, 3.8, 19) }}>
                Countdown
            </h2>
            <p className="text-center mt-2 font-semibold text-balance" style={{ color: BLUE, fontFamily: FONT.body, ...fs(14, 4, 20) }}>
                {done ? 'Today is the day!' : `${days} days ${hours} hours ${minutes} min ${seconds} sec`}
            </p>
        </div>
    )
}

function Details() {
    const [rsvpSent, setRsvpSent] = useState(false)
    const day = WEDDING.date.getDate()
    const month = WEDDING.date.toLocaleString('en-US', { month: 'long' }).toUpperCase()
    const year = WEDDING.date.getFullYear()

    return (
        <section className="relative isolate px-[18px] md:px-[36px] pt-[34px] md:pt-[60px] z-10">
            <HouseBackground offset="-25.67%" />
            <Deco src="archframe2-decoration.webp" className="z-[1] top-[-46px] md:top-[-94px]" style={{ left: '-21.09%', width: '41.04%' }} />
            <Deco src="archframe2-decoration.webp" className="-scale-x-100 z-[1] top-[-46px] md:top-[-94px]" style={{ left: '80.05%', width: '41.04%' }} />
            <Deco src="flower3-decoration.webp" className="z-[1] top-[275px] md:top-[480px]" style={{ left: '-9.98%', width: '27.21%' }} />
            <Deco src="flower3-decoration.webp" className="-scale-x-100 z-[1] top-[275px] md:top-[480px]" style={{ left: '82.77%', width: '27.21%' }} />

            <div className="relative z-10 w-full flex flex-col items-center">
                <SectionTitle>Wedding Info</SectionTitle>

                <div
                    className="relative mt-6 md:mt-8 flex w-full flex-col items-center gap-5 md:gap-7 text-center"
                    style={{ fontFamily: FONT.body, color: BLUE }}
                >
                    <h3 className="uppercase text-balance font-semibold leading-snug" style={{ color: BROWN, ...fs(15, 4.2, 12) }}>
                        The celebration will take place&nbsp;at:
                    </h3>

                    <div
                        className="flex w-full max-w-[165px] md:max-w-[230px] items-center justify-between uppercase font-semibold whitespace-nowrap min-w-max gap-x-3"
                        style={fs(15, 4, 19)}
                    >
                        <span>{WEDDING.weekday}</span>
                        <span>{WEDDING.time}</span>
                    </div>

                    <div className="flex items-center gap-5 md:gap-6" style={{ color: BROWN, fontFamily: FONT.times }}>
                        <span className="leading-none" style={{ fontFamily: FONT.body, ...fs(50, 14, 80) }}>
                            {day}
                        </span>
                        <div className="w-px h-[46px] md:h-[62px] opacity-60" style={{ backgroundColor: BROWN }} />
                        <div className="flex flex-col items-start justify-center gap-1 text-left uppercase" style={fs(16, 4.4, 23)}>
                            <span>{month}</span>
                            <span>{year}</span>
                        </div>
                    </div>

                    <Countdown />

                    <div className="relative mx-auto mt-7 md:mt-9 w-full max-w-[270px] md:max-w-[350px] py-4 md:py-6">
                        <img
                            aria-hidden="true"
                            alt=""
                            src={`${IMG}/calendar-frame.webp`}
                            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-auto max-w-none z-0"
                            style={{ width: 'calc(100% + 112px)' }}
                        />
                        <div className="relative z-[1]">
                            <MonthCalendar date={WEDDING.date} />
                        </div>
                    </div>
                </div>

                <div className="mt-4 flex justify-center">
                    <a
                        href={CALENDAR_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center py-1 underline underline-offset-4 decoration-1 transition-opacity hover:opacity-70"
                        style={{ color: BLUE, fontFamily: FONT.times, ...fs(15, 3.8, 18) }}
                    >
                        Add to Calendar
                    </a>
                </div>

                <div className="relative z-10 flex flex-col items-center justify-center w-full mt-7 md:mt-9">
                    <button
                        type="button"
                        onClick={() => setRsvpSent(true)}
                        disabled={rsvpSent}
                        className="inline-flex items-center justify-center rounded-full px-7 py-2.5 text-white tracking-wide transition-transform hover:scale-[1.03] disabled:hover:scale-100"
                        style={{ backgroundColor: BLUE, fontFamily: FONT.body, ...fs(14, 3.6, 17) }}
                    >
                        {rsvpSent ? 'THANK YOU!' : 'CONFIRM ATTENDANCE'}
                    </button>
                </div>
            </div>
        </section>
    )
}

function Venue() {
    return (
        <div className="relative isolate pt-9 md:pt-12 z-10">
            <div className="relative z-10 flex w-full flex-col items-center">
                <section className="relative flex w-full flex-col gap-3 md:gap-4 px-6 md:px-10">
                    <div className="relative text-center">
                        <SectionTitle as="h3">Celebration Party&nbsp;Venue</SectionTitle>
                        <div
                            className="mx-auto mt-1 max-w-sm md:max-w-[500px] text-center"
                            style={{ color: BLUE, fontFamily: FONT.body, ...fs(14, 3.6, 18) }}
                        >
                            {WEDDING.venue}
                        </div>
                    </div>
                    <div className="relative flex flex-col items-center gap-4 md:gap-5 w-full">
                        <iframe
                            title={`Map of ${WEDDING.venue}`}
                            className="w-full max-w-[338px] md:max-w-[640px] mt-2 rounded-[15px] aspect-[338/267] overflow-hidden border-0"
                            src={MAP_EMBED_URL}
                            loading="lazy"
                            allowFullScreen
                            referrerPolicy="no-referrer-when-downgrade"
                        />
                        <a
                            href={DIRECTIONS_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full px-5 py-2 font-semibold transition-transform hover:scale-[1.03]"
                            style={{ color: BLUE, fontFamily: FONT.body, ...fs(15, 3.6, 17) }}
                        >
                            <svg
                                className="h-4 w-4 shrink-0"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth={2}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                            >
                                <polygon points="3 11 22 2 13 21 11 13 3 11" />
                            </svg>
                            <span>Get directions</span>
                        </a>
                    </div>
                </section>
                <img
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    src={`${IMG}/goldenline-decoration.webp`}
                    className="mx-auto block h-auto w-[43.5%] max-w-[192px] md:max-w-[260px] object-contain mt-6 md:mt-8"
                />
            </div>
        </div>
    )
}

function Schedule() {
    const line = `color-mix(in srgb, ${BROWN} 40%, transparent)`
    const last = WEDDING.schedule.length - 1

    return (
        <>
            <div className="relative isolate pt-6 md:pt-8 z-10">
                <Deco src="flower-decoration.webp" className="top-[-63px] md:top-[-129px] w-[34.69%] z-[1]" style={{ left: '-12.02%' }} />
            </div>
            <div className="relative isolate z-10">
                <HouseBackground offset="-22.27%" />
                <Deco
                    src="flower-decoration.webp"
                    className="top-[64px] md:top-[131px] w-[34.69%] -scale-x-100 z-[1]"
                    style={{ left: '79.14%' }}
                />
                <div className="relative z-10 flex flex-col items-center gap-4 md:gap-6 px-6 md:px-10 pt-9 md:pt-12 pb-8 md:pb-10">
                    <SectionTitle>Celebration Day&nbsp;Schedule</SectionTitle>
                    <ol
                        className="relative mx-auto grid w-full max-w-[460px] grid-cols-[minmax(0,1fr)_16px_minmax(0,1fr)] items-center gap-x-6 md:gap-x-8 gap-y-8 md:gap-y-10 py-3"
                        style={{ fontFamily: FONT.times }}
                    >
                        {WEDDING.schedule.map((item, i) => (
                            <li key={item.label} className="contents">
                                <span className="pt-0.5 text-right leading-snug" style={{ color: BROWN, ...fs(16, 3.8, 18) }}>
                                    {item.icon && (
                                        <span className="relative inline-block">
                                            <span
                                                aria-hidden="true"
                                                className="absolute top-1/2 right-full flex w-max items-center justify-center translate-y-[calc(-50%_+_27px)] md:translate-y-[calc(-50%_+_32px)]"
                                                style={{ marginRight: 39 }}
                                            >
                                                <img alt="" loading="lazy" src={`${IMG}/${item.icon}`} className="block h-11 w-11 shrink-0 object-contain" />
                                            </span>
                                        </span>
                                    )}
                                </span>
                                <span aria-hidden="true" className="relative flex items-center justify-center self-stretch">
                                    <span
                                        className={`absolute left-1/2 -translate-x-1/2 w-px ${i === 0 ? 'top-1/2' : '-top-8 md:-top-10'} ${
                                            i === last ? 'bottom-1/2' : '-bottom-8 md:-bottom-10'
                                        }`}
                                        style={{ backgroundColor: line }}
                                    />
                                    <span
                                        className="relative block h-2.5 w-2.5 rounded-full"
                                        style={{
                                            backgroundColor: BROWN,
                                            boxShadow: `0 0 0 2px color-mix(in srgb, ${BROWN} 13%, transparent)`,
                                        }}
                                    />
                                </span>
                                <span className="pt-0.5 text-start font-medium leading-snug" style={{ color: BLUE, ...fs(16, 4.2, 21) }}>
                                    {item.label}
                                </span>
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
        </>
    )
}

// Saved server-side to data/wishes.json — see server/wishesApi.ts
type Wish = { id: string; name: string; message: string; createdAt: string }
const WISHES_API = '/api/wishes'

function Guestbook() {
    const [name, setName] = useState('')
    const [message, setMessage] = useState('')
    const [wishes, setWishes] = useState<Wish[]>([])
    const [loading, setLoading] = useState(true)
    const [sending, setSending] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const inputStyle: CSSProperties = { borderColor: `${BROWN}88`, color: BROWN, backgroundColor: '#fff' }

    useEffect(() => {
        let cancelled = false
        fetch(WISHES_API)
            .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
            .then((data: Wish[]) => !cancelled && setWishes(data))
            .catch(() => !cancelled && setError('Could not load wishes right now.'))
            .finally(() => !cancelled && setLoading(false))
        return () => {
            cancelled = true
        }
    }, [])

    const submit = async (e: FormEvent) => {
        e.preventDefault()
        if (!name.trim() || !message.trim() || sending) return
        setSending(true)
        setError(null)
        try {
            const res = await fetch(WISHES_API, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name: name.trim(), message: message.trim() }),
            })
            if (!res.ok) throw new Error(String(res.status))
            const saved: Wish = await res.json()
            setWishes((w) => [saved, ...w])
            setName('')
            setMessage('')
        } catch {
            // Keep what they typed so they can retry.
            setError("Sorry, your wish couldn't be sent. Please try again.")
        } finally {
            setSending(false)
        }
    }

    return (
        <div className="relative isolate z-10">
            <section
                className="relative z-10 px-6 md:px-10 pt-8 md:pt-10 pb-7 md:pb-9"
                style={{ color: BLUE, fontFamily: FONT.body }}
            >
                <h2 className="font-semibold text-center uppercase" style={{ color: BROWN, fontFamily: FONT.garamond, ...fs(19, 5.2, 28) }}>
                    Guestbook
                </h2>

                <form onSubmit={submit} className="mt-6 mx-auto w-full md:max-w-[600px]">
                    <div className="rounded-2xl border p-4 min-[380px]:p-6 shadow-sm bg-white" style={{ borderColor: `${BROWN}38` }}>
                        {/* text-base (16px) on inputs prevents iOS Safari from zooming in on focus */}
                        <input
                            placeholder="Enter your name*"
                            className="mb-4 w-full rounded-lg border px-4 py-3 text-base focus:outline-none"
                            maxLength={100}
                            required
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            style={inputStyle}
                        />
                        <textarea
                            placeholder="Enter your wishes*"
                            className="w-full rounded-lg border px-4 py-3 text-base focus:outline-none resize-none"
                            rows={4}
                            maxLength={2000}
                            required
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            style={inputStyle}
                        />
                        {error && (
                            <p role="alert" className="mt-3 text-[14px] text-[#a24a3c]">
                                {error}
                            </p>
                        )}
                        <div className="mt-4 flex justify-end">
                            <button
                                type="submit"
                                disabled={sending}
                                className="rounded-full px-6 py-2.5 text-[15px] font-semibold tracking-wide text-white transition-transform hover:scale-105 disabled:opacity-60 disabled:hover:scale-100"
                                style={{ backgroundColor: BROWN, fontFamily: FONT.garamond }}
                            >
                                {sending ? 'SENDING…' : 'SEND WISHES'}
                            </button>
                        </div>
                    </div>
                </form>

                <div className="mt-8 w-full space-y-3 mx-auto md:max-w-[600px]">
                    {loading ? (
                        <p className="text-center text-[15px] opacity-70">Loading wishes…</p>
                    ) : wishes.length === 0 ? (
                        <p className="text-center text-[15px] opacity-70">No wishes yet. Be the first!</p>
                    ) : (
                        wishes.map((w) => (
                            <div key={w.id} className="rounded-xl border bg-white/70 px-4 py-3" style={{ borderColor: `${BROWN}38` }}>
                                <p className="font-semibold text-[15px]" style={{ color: BROWN }}>{w.name}</p>
                                <p className="text-[15px] leading-relaxed whitespace-pre-line [overflow-wrap:anywhere]">{w.message}</p>
                            </div>
                        ))
                    )}
                </div>
            </section>
        </div>
    )
}

function Footer() {
    return (
        <div className="relative isolate">
            <footer className="relative z-20 flex flex-col items-center px-6 md:px-10 pb-[150px] md:pb-[280px] text-center">
                <span className="mx-auto max-w-[300px] md:max-w-[560px] text-balance leading-snug" style={{ color: BROWN, fontFamily: FONT.body, ...fs(13, 3.4, 18) }}>
                    Your presence would be the greatest gift we could receive!
                </span>
            </footer>
            <Deco src="scene-decoration.webp" className="bottom-0 left-[-20.18%] w-[140.36%] translate-y-[10%] z-10" />
        </div>
    )
}

/* ------------------------------------------------------------------ */
/* Background music                                                    */
/* ------------------------------------------------------------------ */

/**
 * `audioRef` is owned by the page so the cover's "Open" tap can call `play()` synchronously inside
 * the tap handler — the only reliable way to get sound on mobile. `enabled` stays false while the
 * cover is showing: no autoplay attempt behind the cover, and the floating control is hidden.
 */
function BackgroundMusic({ audioRef, enabled }: { audioRef: RefObject<HTMLAudioElement | null>; enabled: boolean }) {
    const buttonRef = useRef<HTMLButtonElement>(null)
    // Reflects real playback (driven by the audio element's play/pause events).
    const [isPlaying, setIsPlaying] = useState(false)
    // Once the guest presses play/pause themselves, we never auto-start again.
    const userChoseRef = useRef(false)
    // Remembers whether music was playing when the tab was hidden, to resume on return.
    const resumeOnVisibleRef = useRef(false)

    const play = async () => {
        const audio = audioRef.current
        if (!audio) return false
        try {
            await audio.play()
            return true
        } catch {
            return false // autoplay blocked until the guest interacts with the page
        }
    }

    const pause = () => audioRef.current?.pause()

    // Fallback once the invitation is open: if the cover's play() didn't take (or wasn't playing yet),
    // try again now and on every later interaction until playback actually starts.
    // Note: on phones `pointerdown`/`touchstart` do NOT count as a user gesture for audio;
    // only `touchend`/`pointerup`/`click`/`keydown` do — so we must not give up after the first event.
    useEffect(() => {
        if (!enabled) return
        const events = ['touchend', 'pointerup', 'click', 'keydown'] as const
        let done = false
        const removeListeners = () => {
            done = true
            events.forEach((e) => window.removeEventListener(e, onInteraction, true))
        }

        function onInteraction(e: Event) {
            if (done) return
            // The guest made their own choice, or tapped the music button (its click handler decides).
            if (userChoseRef.current) return removeListeners()
            if (buttonRef.current?.contains(e.target as Node)) return
            void play().then((started) => started && removeListeners())
        }

        // capture: runs even if some element stops propagation
        events.forEach((e) => window.addEventListener(e, onInteraction, { passive: true, capture: true }))
        if (audioRef.current && !audioRef.current.paused) removeListeners()
        else void play().then((started) => started && removeListeners())
        return removeListeners
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [enabled])

    // Pause while the tab is in the background, resume when the guest comes back.
    useEffect(() => {
        const onVisibility = () => {
            const audio = audioRef.current
            if (!audio) return
            if (document.hidden) {
                resumeOnVisibleRef.current = !audio.paused
                audio.pause()
            } else if (resumeOnVisibleRef.current) {
                resumeOnVisibleRef.current = false
                void play()
            }
        }
        document.addEventListener('visibilitychange', onVisibility)
        return () => document.removeEventListener('visibilitychange', onVisibility)
        // audioRef is a stable ref object; play only reads it
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    const toggle = () => {
        userChoseRef.current = true
        if (audioRef.current?.paused) void play()
        else pause()
    }

    return (
        <>
            <audio
                ref={audioRef}
                src={MUSIC_SRC}
                loop
                preload="auto"
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
            />
            <div
                hidden={!enabled}
                className="fixed z-50 right-4 bottom-4 sm:right-6 sm:bottom-6 flex items-center gap-2 rounded-full border py-1.5 pl-1.5 pr-4 shadow-lg backdrop-blur-md"
                style={{
                    backgroundColor: `color-mix(in srgb, ${CREAM} 88%, transparent)`,
                    borderColor: `color-mix(in srgb, ${BROWN} 35%, transparent)`,
                    marginBottom: 'env(safe-area-inset-bottom)',
                }}
            >
                <button
                    ref={buttonRef}
                    type="button"
                    onClick={toggle}
                    aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
                    aria-pressed={isPlaying}
                    className="grid h-10 w-10 cursor-pointer place-items-center rounded-full text-white transition-transform hover:scale-105 active:scale-95"
                    style={{ backgroundColor: BLUE }}
                >
                    {isPlaying ? (
                        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                            <rect x="6" y="5" width="4" height="14" rx="1" />
                            <rect x="14" y="5" width="4" height="14" rx="1" />
                        </svg>
                    ) : (
                        <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden="true">
                            <path d="M9 18V5l12-2v13" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                            <circle cx="6" cy="18" r="3" />
                            <circle cx="18" cy="16" r="3" />
                        </svg>
                    )}
                </button>
                <span
                    className="text-[11px] font-semibold uppercase tracking-[0.16em]"
                    style={{ color: BROWN, fontFamily: FONT.cormorant }}
                >
                    Music
                </span>
            </div>
        </>
    )
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* Cover — "Tap to open". The tap is the user gesture that lets music   */
/* play on mobile, so the invitation always opens with the nasheed.     */
/* ------------------------------------------------------------------ */

const COVER_FADE_MS = 900

function Cover({ onOpen }: { onOpen: () => void }) {
    const [a, b] = WEDDING.shortNames
    const [leaving, setLeaving] = useState(false)
    const [gone, setGone] = useState(false)

    // Keep the page behind from scrolling while the cover is up; start at the top once opened.
    useEffect(() => {
        if (gone) return
        const prev = document.body.style.overflow
        document.body.style.overflow = 'hidden'
        return () => {
            document.body.style.overflow = prev
        }
    }, [gone])

    if (gone) return null

    const open = () => {
        if (leaving) return
        onOpen() // must run synchronously inside the tap handler (starts the music)
        window.scrollTo(0, 0)
        setLeaving(true)
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        setTimeout(() => setGone(true), reduced ? 0 : COVER_FADE_MS)
    }

    const d = WEDDING.date
    const dateLine = [d.getDate(), d.getMonth() + 1, d.getFullYear()].map((n) => String(n).padStart(2, '0')).join(' · ')

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-label={`Wedding invitation of ${a} and ${b}`}
            className="fixed inset-0 z-[60] flex justify-center overflow-hidden motion-safe:transition-[opacity,transform] ease-out"
            style={{
                backgroundColor: CREAM,
                opacity: leaving ? 0 : 1,
                transform: leaving ? 'scale(1.04)' : 'none',
                transitionDuration: `${COVER_FADE_MS}ms`,
                pointerEvents: leaving ? 'none' : 'auto',
            }}
        >
            <div
                className="relative isolate h-full w-full max-w-[480px] md:max-w-[900px] overflow-hidden"
                style={{ containerType: 'inline-size' }}
            >
                <Deco src="house-background.webp" className="left-[-56.46%] bottom-0 w-[213.15%] opacity-30 -z-10" />
                {/* Arched pillars with lanterns framing both sides */}
                <Deco src="archframe2-decoration.webp" className="top-0 left-[-14%] w-[36%] md:w-[24%] md:left-[-6%]" />
                <Deco src="archframe2-decoration.webp" className="top-0 right-[-14%] w-[36%] md:w-[24%] md:right-[-6%] -scale-x-100" />
                {/* Flower vases at the foot */}
                <Deco src="flower3-decoration.webp" className="bottom-[-2%] left-[-6%] w-[34%] md:w-[20%] md:left-[2%]" />
                <Deco src="flower3-decoration.webp" className="bottom-[-2%] right-[-6%] w-[34%] md:w-[20%] md:right-[2%] -scale-x-100" />

                <div
                    className="absolute inset-0 z-10 flex flex-col items-center justify-center px-[22%] md:px-[26%] text-center"
                    style={{ paddingBottom: 'max(6vh, env(safe-area-inset-bottom))' }}
                >
                    <p
                        className="uppercase text-balance leading-snug"
                        style={{ color: BROWN, fontFamily: FONT.cormorant, letterSpacing: '0.18em', ...fs(11, 3, 15) }}
                    >
                        You are invited to the wedding of
                    </p>

                    <div className="my-[6cqw] md:my-[3cqw] flex flex-col items-center leading-none">
                        <span className="uppercase whitespace-nowrap" style={{ fontFamily: FONT.display, color: BLUE, ...fs(36, 12, 76) }}>{a}</span>
                        <span className="my-[0.08em]" style={{ fontFamily: FONT.script, color: BROWN, ...fs(30, 9, 58) }}>&amp;</span>
                        <span className="uppercase whitespace-nowrap" style={{ fontFamily: FONT.display, color: BLUE, ...fs(36, 12, 76) }}>{b}</span>
                    </div>

                    <div className="flex items-center gap-3" style={{ color: BROWN }} aria-hidden="true">
                        <span className="h-px w-8" style={{ backgroundColor: `color-mix(in srgb, ${BROWN} 45%, transparent)` }} />
                        <span style={{ fontFamily: FONT.times, letterSpacing: '0.12em', ...fs(13, 3.4, 18) }}>{dateLine}</span>
                        <span className="h-px w-8" style={{ backgroundColor: `color-mix(in srgb, ${BROWN} 45%, transparent)` }} />
                    </div>
                    <span className="sr-only">{d.toDateString()}</span>

                    <button
                        type="button"
                        onClick={open}
                        className="mt-[9cqw] md:mt-[4cqw] inline-flex cursor-pointer items-center gap-2.5 rounded-full px-7 py-3 font-semibold tracking-wide text-white shadow-lg transition-transform hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4"
                        style={{ backgroundColor: BLUE, fontFamily: FONT.body, outlineColor: BLUE, ...fs(15, 3.8, 18) }}
                    >
                        <svg viewBox="0 0 24 24" className="h-[1.1em] w-[1.1em]" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <rect x="3" y="5" width="18" height="14" rx="2" />
                            <path d="m3 7 9 6 9-6" />
                        </svg>
                        Open Invitation
                    </button>
                    <p className="mt-3 opacity-75" style={{ color: BROWN, fontFamily: FONT.cormorant, ...fs(12, 3, 14) }}>
                        Best experienced with sound on
                    </p>
                </div>
            </div>
        </div>
    )
}

export default function QasrBlueInvitation() {
    const audioRef = useRef<HTMLAudioElement>(null)
    const [opened, setOpened] = useState(false)

    const openInvitation = () => {
        // Called synchronously from the cover's tap handler, so mobile browsers allow sound.
        void audioRef.current?.play().catch(() => {}) // BackgroundMusic retries if this is refused
        setOpened(true)
    }

    return (
        <main className="min-h-screen w-full bg-white">
            <Cover onOpen={openInvitation} />
            <BackgroundMusic audioRef={audioRef} enabled={opened} />
            <div className="flex w-full justify-center overflow-x-clip">
                <div
                    className="relative w-full max-w-[480px] md:max-w-[900px] md:mx-auto isolate overflow-visible md:overflow-hidden md:border md:border-[#72614b33]"
                    // inline-size container so `fs()` font sizes scale with the card width, not the viewport
                    style={{ backgroundColor: CREAM, color: BLUE, containerType: 'inline-size' }}
                >
                    <Hero />
                    <Couple />
                    <Details />
                    <Venue />
                    <Schedule />
                    <Guestbook />
                    <Footer />
                </div>
            </div>
        </main>
    )
}
