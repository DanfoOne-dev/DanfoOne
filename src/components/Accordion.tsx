import { createContext, useContext, useState } from 'react';
import { ChevronDown } from 'lucide-react';

const AccordionContext = createContext<{ openId: string | null; toggle: (id: string) => void }>({
  openId: null,
  toggle: () => {},
});

export function Accordion({ children }: { children: React.ReactNode }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const toggle = (id: string) => setOpenId((cur) => (cur === id ? null : id));
  return <AccordionContext.Provider value={{ openId, toggle }}>{children}</AccordionContext.Provider>;
}

export function AccordionItem({ id, question, children }: { id: string; question: string; children: React.ReactNode }) {
  const { openId, toggle } = useContext(AccordionContext);
  const isOpen = openId === id;
  const panelId = `accordion-panel-${id}`;
  const buttonId = `accordion-button-${id}`;

  return (
    <div className="card overflow-hidden">
      <button
        id={buttonId}
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => toggle(id)}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-slate-50 dark:hover:bg-white/[0.03]"
      >
        <span className="text-base font-bold text-slate-900 dark:text-white">{question}</span>
        <ChevronDown
          size={20}
          className={`shrink-0 text-brand-500 transition-transform duration-300 dark:text-brand-300 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className={`grid transition-all duration-300 ease-in-out ${
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <div className="px-6 pb-6 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{children}</div>
        </div>
      </div>
    </div>
  );
}
