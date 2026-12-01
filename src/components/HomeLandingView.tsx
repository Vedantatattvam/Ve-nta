import LogoEmblem from "./LogoEmblem";
import GlobalTextSearch from "./GlobalTextSearch";
import { useBharatiyaLipi } from "../context/BharatiyaLipiContext";
import { TRADITION_BRANCH_FILTERS } from "../traditionTreeData";
import { TabType } from "../types";
import { ArrowRight } from "lucide-react";

interface HomeLandingViewProps {
  onSelectSearchResult: (tab: TabType, payload?: any) => void;
  onSelectParampara: (paramparaId: string) => void;
}

const ORDERED_PARAMPARA_IDS = [
  "advaita",
  "visistadvaita",
  "dvaita",
  "prasthanatrayi",
  "suddhadvaita",
  "dvaitadvaita",
  "acintya",
  "sakta",
  "swaminarayan",
  "neo_vedanta",
  "practical_vedanta",
  "all",
];

const HOME_PARAMPARA_BUTTONS = ORDERED_PARAMPARA_IDS.map((id) =>
  TRADITION_BRANCH_FILTERS.find((item) => item.id === id)
).filter((item): item is NonNullable<typeof item> => Boolean(item));

export default function HomeLandingView({
  onSelectSearchResult,
  onSelectParampara,
}: HomeLandingViewProps) {
  const { transliterate, activeLipi, getTypographyStyle } = useBharatiyaLipi();

  return (
    <section
      aria-label="Vedānta Prārambha"
      className="pt-8 sm:pt-12 pb-6 px-2 sm:px-4 flex flex-col items-center text-center space-y-8 sm:space-y-10"
    >
      {/* Sacred Emblem, Title & Invocation */}
      <div className="flex flex-col items-center space-y-3">
        <LogoEmblem className="w-16 h-16 sm:w-20 sm:h-20 drop-shadow-[0_4px_14px_rgba(180,130,20,0.3)]" />

        <h1 className="text-3xl sm:text-5xl font-black tracking-widest font-serif gold-text-gradient uppercase">
          vedāntatattvaṁ
        </h1>

        <div className="flex items-center gap-2.5 pt-0.5">
          <span className="w-8 h-[1px] bg-gradient-to-r from-transparent to-[#bf953f]" />
          <span
            className="font-indic text-base sm:text-lg font-bold text-[#8c6011]"
            style={getTypographyStyle()}
          >
            {transliterate("वन्दे गुरुपरम्पराम्", activeLipi)}
          </span>
          <span className="w-8 h-[1px] bg-gradient-to-l from-transparent to-[#bf953f]" />
        </div>
      </div>

      {/* Focal Search Bar */}
      <div className="w-full max-w-2xl relative z-30">
        <GlobalTextSearch onSelectResult={onSelectSearchResult} />
      </div>

      {/* Paramparā Categories — Click any tradition to enter its visual Knowledge Tree */}
      <div className="w-full max-w-4xl space-y-4 pt-1">
        <div className="text-xs font-serif font-bold tracking-widest uppercase text-[#8c6011]">
          {transliterate("परम्परा", activeLipi)} · Paramparā
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {HOME_PARAMPARA_BUTTONS.map((parampara) => (
            <button
              key={parampara.id}
              type="button"
              onClick={() => onSelectParampara(parampara.id)}
              className="group flex items-center justify-between gap-2.5 px-4 py-3.5 rounded-xl bg-[#FFFDF9] hover:bg-[#FAF1E2] border border-[#bf953f]/35 hover:border-[#8c6011] text-left transition-all duration-150 cursor-pointer shadow-2xs hover:shadow-sm"
            >
              <div className="min-w-0">
                <div className="font-serif font-bold text-sm text-[#2D2319] group-hover:text-[#7A3E00] truncate">
                  {parampara.label}
                </div>
                <div
                  className="font-indic text-xs text-[#8c6011] leading-normal py-0.5 mt-0.5 break-words"
                  style={getTypographyStyle()}
                >
                  {transliterate(parampara.sanskritLabel, activeLipi)}
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#8c6011]/60 group-hover:text-[#7A3E00] group-hover:translate-x-0.5 transition-all shrink-0" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
