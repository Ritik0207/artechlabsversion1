import { useId, useState } from 'react'
import { Plus } from 'lucide-react'
import { cn } from '../../utils/cn'

function AccordionItem({ item, isOpen, onToggle }) {
  const baseId = useId()
  const buttonId = `${baseId}-button`
  const panelId = `${baseId}-panel`

  return (
    <div className="border-b border-line">
      <h3 className="font-display">
        <button
          id={buttonId}
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex w-full items-start justify-between gap-6 py-6 text-left text-base font-semibold text-navy transition-colors hover:text-royal sm:text-lg"
        >
          <span>{item.question}</span>
          <span
            aria-hidden="true"
            className={cn(
              'mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-md border border-line text-ink transition-all duration-300',
              isOpen && 'rotate-45 border-royal bg-royal text-white',
            )}
          >
            <Plus className="size-4" />
          </span>
        </button>
      </h3>
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className={cn(
          'grid transition-[grid-template-rows] duration-300 ease-out',
          isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
        )}
      >
        <div className="overflow-hidden" inert={!isOpen ? true : undefined}>
          <p className="max-w-2xl pb-6 pr-12 leading-relaxed text-muted">{item.answer}</p>
        </div>
      </div>
    </div>
  )
}

export function Accordion({ items, defaultOpenId = null, className }) {
  const [openId, setOpenId] = useState(defaultOpenId)

  return (
    <div className={cn('border-t border-line', className)}>
      {items.map((item) => (
        <AccordionItem
          key={item.id}
          item={item}
          isOpen={openId === item.id}
          onToggle={() => setOpenId((current) => (current === item.id ? null : item.id))}
        />
      ))}
    </div>
  )
}
