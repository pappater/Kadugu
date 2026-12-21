import { useState } from 'react';

interface ThinaiInfo {
  id: string;
  name: string;
  landscape: string;
  emotion: string;
  time: string;
  flower: string;
  occupation: string;
  note: string;
}

const THINAI_DATA: ThinaiInfo[] = [
  {
    id: 'kurinji',
    name: 'குறிஞ்சி',
    landscape: 'மலையும் மலை சார்ந்த இடமும்',
    emotion: 'புணர்தல் (காதல் சந்திப்பு, ஒன்றுதல்)',
    time: 'கூதிர்காலம் (குளிர்) · யாமம் (நள்ளிரவு)',
    flower: 'குறிஞ்சிப் பூ, காந்தள்',
    occupation: 'தேன் எடுத்தல், தினை காத்தல்',
    note: 'மலை அருவி, மூங்கில், யானை, வேங்கை மரம் ஆகியவை வந்தால் அந்தப் பாடல் பெரும்பாலும் குறிஞ்சித் திணை — முதல் காதலைச் சொல்லும் பாடல்!',
  },
  {
    id: 'mullai',
    name: 'முல்லை',
    landscape: 'காடும் காடு சார்ந்த இடமும்',
    emotion: 'இருத்தல் (நம்பிக்கையோடு காத்திருத்தல்)',
    time: 'கார்காலம் (மழை) · மாலை நேரம்',
    flower: 'முல்லை, கொன்றை',
    occupation: 'ஆடு, மாடு மேய்த்தல்',
    note: 'மழை மேகம், மயில் ஆடல், மான், கொன்றைப்பூ வந்தால் — பிரிந்து சென்றவர் திரும்பி வருவார் எனக் காத்திருக்கும் அன்பான பாடல்.',
  },
  {
    id: 'marudham',
    name: 'மருதம்',
    landscape: 'வயலும் வயல் சார்ந்த இடமும்',
    emotion: 'ஊடல் (செல்லக் கோபம், சமாதானம்)',
    time: 'எல்லாப் பருவங்களும் · வைகறை (அதிகாலை)',
    flower: 'தாமரை, செங்கழுநீர்',
    occupation: 'விவசாயம், நெல் அறுவடை',
    note: 'ஆறு, வயல், வாளை மீன், நாரை, எருமை வந்தால் — குடும்ப வாழ்க்கையின் அன்பான செல்லச் சண்டையைப் பேசும் பாடல்.',
  },
  {
    id: 'neidhal',
    name: 'நெய்தல்',
    landscape: 'கடலும் கடல் சார்ந்த இடமும்',
    emotion: 'இரங்கல் (ஏக்கத்துடன் காத்திருத்தல்)',
    time: 'எல்லாப் பருவங்களும் · எற்பாடு (மாலையில் சூரியன் மறையும் நேரம்)',
    flower: 'நெய்தல், தாழை',
    occupation: 'மீன் பிடித்தல், உப்பு விளைவித்தல்',
    note: 'கடல் அலை, படகு, புன்னை மரம், உப்பங்கழி வந்தால் — நீண்ட ஏக்கமும் ஆழமான அன்பும் நிறைந்த பாடல்.',
  },
  {
    id: 'paalai',
    name: 'பாலை',
    landscape: 'சுரமும் சுரம் சார்ந்த இடமும் (வறண்ட நிலம்)',
    emotion: 'பிரிதல் (பொருள் தேடப் பிரிந்து செல்லல்)',
    time: 'வேனில் (கோடை) · நண்பகல்',
    flower: 'குரவம், பாதிரி',
    occupation: 'வழிப்போக்கு, பாலைவனக் காவல்',
    note: 'சூரிய வெப்பம், வறண்ட காடு, வெயில் வந்தால் — வாழ்வாதாரத்திற்காக அன்பானவர்களைப் பிரிந்து செல்லும் வலிமிகுந்த பாடல்.',
  },
];

export function AinthinaiInteractive() {
  const [activeId, setActiveId] = useState<string>('kurinji');
  const [imgFailed, setImgFailed] = useState(false);

  const active = THINAI_DATA.find((t) => t.id === activeId) ?? THINAI_DATA[0];
  const panoramaSrc = `${import.meta.env.BASE_URL.replace(/\/$/, '')}/src/assets/images/ainthinai_panorama_1797807823225.jpg`;

  return (
    <div className="my-6 overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
      {/* Panorama Image with graceful fallback */}
      <div className="aspect-[16/9] w-full overflow-hidden bg-[var(--bg-subtle)] border-b border-[var(--border-hairline)]">
        {!imgFailed ? (
          <img
            src={panoramaSrc}
            alt="குறிஞ்சி, முல்லை, மருதம், நெய்தல், பாலை ஆகிய ஐந்து தமிழக நிலங்களின் ஓவியம்"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center p-6 text-center text-[14px] text-[var(--text-secondary)]">
            குறிஞ்சி · முல்லை · மருதம் · நெய்தல் · பாலை
          </div>
        )}
      </div>

      {/* 5 Landscape Selector Tabs */}
      <div className="grid grid-cols-5 border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)]">
        {THINAI_DATA.map((item) => {
          const isSelected = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveId(item.id)}
              className={`py-3 px-1 text-[13px] sm:text-[14px] font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent)] ${
                isSelected
                  ? 'bg-[var(--bg-surface)] text-[var(--accent)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {item.name}
            </button>
          );
        })}
      </div>

      {/* Details */}
      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-[20px] font-bold text-[var(--text-primary)]">
            {active.name}த் திணை
          </h3>
          <span className="text-[13px] font-medium text-[var(--accent)]">
            {active.emotion}
          </span>
        </div>

        <dl className="mt-4 grid gap-4 sm:grid-cols-2 border-t border-[var(--border-hairline)] pt-4 text-[13.5px]">
          <div>
            <dt className="text-[11.5px] text-[var(--text-muted)]">நிலம் (முதற்பொருள்)</dt>
            <dd className="mt-0.5 font-medium text-[var(--text-primary)]">{active.landscape}</dd>
          </div>
          <div>
            <dt className="text-[11.5px] text-[var(--text-muted)]">காலம் & நேரம்</dt>
            <dd className="mt-0.5 font-medium text-[var(--text-primary)]">{active.time}</dd>
          </div>
          <div>
            <dt className="text-[11.5px] text-[var(--text-muted)]">முக்கியப் பூக்கள்</dt>
            <dd className="mt-0.5 font-medium text-[var(--text-primary)]">{active.flower}</dd>
          </div>
          <div>
            <dt className="text-[11.5px] text-[var(--text-muted)]">மக்கள் தொழில்</dt>
            <dd className="mt-0.5 font-medium text-[var(--text-primary)]">{active.occupation}</dd>
          </div>
        </dl>

        <p className="mt-4 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5 text-[13.5px] leading-[1.75] text-[var(--text-secondary)]">
          <span className="font-semibold text-[var(--text-primary)]">கவிதையில் கண்டுபிடிப்பது எப்படி? </span>
          {active.note}
        </p>
      </div>
    </div>
  );
}
