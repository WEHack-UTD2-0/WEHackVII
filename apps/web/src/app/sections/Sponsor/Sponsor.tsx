import React from 'react';
import { Dela_Gothic_One } from 'next/font/google';
// @ts-ignore -- CSS side-effect imports are handled by the framework bundler.
import './Sponsor.css';
// @ts-ignore -- gachapon styles live in their own file
import './gachapon.css';

const delaGothicOne = Dela_Gothic_One({
    subsets: ['latin'],
    weight: '400',
    display: 'swap',
});

type Tier = 'gold' | 'silver' | 'bronze';

interface SponsorItem {
    name: string;
    tier: Tier;
    url?: string;
}

// Placeholder names from the mockup — swap in the real 2027 sponsors.
const SPONSORS: SponsorItem[] = [
    { name: '??', tier: 'gold' },
    { name: '??', tier: 'silver' },
    { name: '??', tier: 'bronze' },
];

const GACHAPON_DIR = '/img/static/images/sponsors/2026-2027%20WEHack';

const INK = '#4a3a30';
const SANS_FONT = "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
const MONO_FONT = "'IBM Plex Mono', monospace";

const MACHINES: Record<
    Tier,
    {
        src: string;
        aspect: string;
        plate: { left: number; top: number; width: number; height: number; color: string };
    }
> = {
    gold: {
        src: `${GACHAPON_DIR}/gold_gachapon.png`,
        aspect: '405 / 776',
        plate: { left: 13.1, top: 51.4, width: 63.4, height: 6.7, color: '#e6dfa9' },
    },
    silver: {
        src: `${GACHAPON_DIR}/silver_gachapon.png`,
        aspect: '410 / 776',
        plate: { left: 13.9, top: 50.4, width: 63.7, height: 7.1, color: '#e4dfab' },
    },
    bronze: {
        src: `${GACHAPON_DIR}/bronze_gachapon.png`,
        aspect: '417 / 776',
        plate: { left: 13.2, top: 49.5, width: 60.7, height: 7.1, color: '#e8b0d1' },
    },
};

// ---------------------------------------------------------------
// 3. ONE MACHINE
// ---------------------------------------------------------------
const Gachapon: React.FC<SponsorItem> = ({ name, tier, url }) => {
    const m = MACHINES[tier];

    // Font size in cqw (1cqw = 1% of the machine's width), shrunk for
    // long names so they fit the plate.
    const fontSize = Math.min(8.5, 75 / Math.max(name.length, 1));

    const content = (
        <>
            <img src={m.src} alt="" className="gachapon-img" draggable={false} />
            <span
                className="gachapon-plate"
                style={{
                    left: `${m.plate.left}%`,
                    top: `${m.plate.top}%`,
                    width: `${m.plate.width}%`,
                    height: `${m.plate.height}%`,
                    backgroundColor: m.plate.color,
                    fontSize: `${fontSize.toFixed(2)}cqw`,
                }}
            >
                {name}
            </span>
        </>
    );

    const className = `gachapon gachapon-${tier}`;
    const style = { aspectRatio: m.aspect };

    return url ? (
        <a href={url} target="_blank" rel="noopener noreferrer" className={className} style={style} aria-label={name}>
            {content}
        </a>
    ) : (
        <div className={className} style={style} role="img" aria-label={`${name} (${tier} sponsor)`}>
            {content}
        </div>
    );
};

// ---------------------------------------------------------------
// 4. ONE TIER — filters SPONSORS by tier, renders a machine for each
// ---------------------------------------------------------------
const TierGroup: React.FC<{ tier: Tier; label: string }> = ({ tier, label }) => {
    const items = SPONSORS.filter((s) => s.tier === tier);
    if (items.length === 0) return null;

    return (
        <div className="tier-group">
            <span className="tier-pill">{label}</span>
            <div className="tier-machines">
                {items.map((s, idx) => (
                    <Gachapon key={`${tier}-${s.name}-${idx}`} {...s} />
                ))}
            </div>
        </div>
    );
};

// ---------------------------------------------------------------
// 5. "BECOME A SPONSOR" POLAROID — sits at the end of the tier row
// ---------------------------------------------------------------
const SponsorPolaroid: React.FC = () => (
    <div className="sponsor-polaroid">
        {/* White photo window with the coins — sits BEHIND the polaroid
            image so the frame's outline stays on top */}
        <div className="sponsor-polaroid-window" aria-hidden="true">
            <span className="polaroid-sparkle polaroid-sparkle-1">✦</span>
            <span className="polaroid-sparkle polaroid-sparkle-2">✦</span>
            <span className="polaroid-sparkle polaroid-sparkle-3">✦</span>
            <img src={`${GACHAPON_DIR}/Silver%20Coin.png`} alt="" className="polaroid-coin polaroid-coin-silver" draggable={false} />
            <img src={`${GACHAPON_DIR}/Bronze%20Coin.png`} alt="" className="polaroid-coin polaroid-coin-bronze" draggable={false} />
            <img src={`${GACHAPON_DIR}/Gold%20Coin.png`} alt="" className="polaroid-coin polaroid-coin-gold" draggable={false} />
        </div>

        <img
            src={`${GACHAPON_DIR}/Polaroid%202.png`}
            alt=""
            className="sponsor-polaroid-img"
            draggable={false}
        />

        {/* Green area under the window */}
        <div className="sponsor-polaroid-body">
            <p className="sponsor-polaroid-title">WANT TO SPONSOR WEHACK?</p>
            <p className="sponsor-polaroid-text">
                Interested in supporting WEHack 2027? We&apos;d love to hear from you!
            </p>
            <a
                href="mailto:wehackutd@gmail.com"
                className="sponsor-polaroid-btn inline-flex items-center justify-center no-underline"
            >
                Become a sponsor →
            </a>
        </div>
    </div>
);

// ---------------------------------------------------------------
// 6. THE SECTION
// ---------------------------------------------------------------
const Sponsor: React.FC = () => {
    return (
        <div className='Sponsor-container w-full h-auto flex flex-col items-center p-6 py-20' id="Sponsor">
            {/* Big Register Now CTA Button above Sponsors */}
            <div className="mb-14 flex flex-col items-center justify-center">
                <a
                    href="https://events.mlh.com/events/14391-wehack-2027"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-3 rounded-full border-[3px] border-[#142952] bg-[#538FDD] px-10 py-5 font-sans text-xl font-extrabold uppercase tracking-wider text-[#FFFDF7] shadow-[0_6px_0_#142952] transition-all duration-150 hover:-translate-y-1 hover:bg-[#EFB5D5] hover:text-[#142952] active:translate-y-0.5 sm:px-14 sm:py-6 sm:text-2xl md:text-3xl"
                >
                    <span>Register Now</span>
                    <span aria-hidden="true">→</span>
                </a>
            </div>

            {/* Aisle Sign matching Freezer, Magazines, Livestream, and FAQ in #E4DFAA */}
            <div className="mb-8 flex justify-center">
                <div
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 'clamp(10px, 1vw, 16px)',
                        background: '#E4DFAA',
                        padding: 'clamp(8px, .9vw, 14px) clamp(14px, 1.5vw, 24px)',
                        borderRadius: 8,
                        border: `1.8px solid ${INK}`,
                        boxShadow: '0 4px 7px rgba(74, 58, 48, .28)',
                        color: INK,
                    }}
                >
                    <span
                        style={{
                            fontFamily: MONO_FONT,
                            fontWeight: 500,
                            fontSize: 'clamp(10px, .85vw, 14px)',
                            background: '#fff',
                            color: '#76aecc',
                            padding: '3px 7px',
                            borderRadius: 3,
                            textTransform: 'uppercase',
                        }}
                    >
                        AISLE 01
                    </span>
                    <span
                        style={{
                            fontFamily: SANS_FONT,
                            fontWeight: 800,
                            fontSize: 'clamp(16px, 1.6vw, 26px)',
                            letterSpacing: '0.03em',
                            textTransform: 'uppercase',
                        }}
                    >
                        SPONSORS
                    </span>
                </div>
            </div>

            {/* Section Heading in Dela Gothic One */}
            <div className="sponsor-text-container flex flex-col gap-y-4 flex-wrap items-center justify-center mb-16 text-center">
                <h2
                    className={`sponsor-heading ${delaGothicOne.className}`}
                    style={{
                        margin: 0,
                        fontWeight: 400,
                        fontSize: 'clamp(30px, 5.2vw, 84px)',
                        lineHeight: 1.08,
                        color: INK,
                        textShadow: 'none',
                    }}
                >
                    2027 Sponsors Coming Soon
                </h2>
            </div>

            <div className="gachapon-grid">
                <div className="tier-row">
                    <TierGroup tier="gold" label="GOLD TIER" />
                    <TierGroup tier="silver" label="SILVER TIER" />
                    <TierGroup tier="bronze" label="BRONZE TIER" />
                    <SponsorPolaroid />
                </div>
            </div>
        </div>
    );
};

export default Sponsor;