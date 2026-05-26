type TimeSlotGridProps = {
  slots: string[]
  value: string
  onChange: (time: string) => void
  loading?: boolean
}

export function TimeSlotGrid({
  slots,
  value,
  onChange,
  loading,
}: TimeSlotGridProps) {
  if (loading) {
    return (
      <p className="text-center text-sm text-charcoal/60" role="status">
        Caricamento orari disponibili…
      </p>
    )
  }

  if (slots.length === 0) {
    return (
      <p className="rounded-xl border border-cream-dark bg-cream/50 p-6 text-center text-sm text-charcoal/70">
        Nessun orario disponibile per questa data. Scegli un altro giorno.
      </p>
    )
  }

  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
      {slots.map((time) => {
        const selected = value === time
        return (
          <button
            key={time}
            type="button"
            onClick={() => onChange(time)}
            className={`min-h-[44px] rounded-lg border px-2 py-2 text-base transition-colors sm:text-sm ${
              selected
                ? 'border-charcoal bg-charcoal text-cream'
                : 'border-cream-dark bg-white hover:border-rose-gold active:bg-cream-dark'
            }`}
          >
            {time}
          </button>
        )
      })}
    </div>
  )
}
