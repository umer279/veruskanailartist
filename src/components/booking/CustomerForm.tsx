import type { CustomerFormValues, CustomerField, FieldErrors } from '@/lib/booking-validation'

type CustomerFormProps = {
  value: CustomerFormValues
  onChange: (value: CustomerFormValues) => void
  errors?: FieldErrors
  touched?: Partial<Record<CustomerField, boolean>>
  onBlur?: (field: CustomerField) => void
}

const inputBase =
  'w-full min-h-[44px] rounded-xl border bg-white px-4 py-3 text-base transition-colors focus:outline-none focus:ring-1 sm:text-sm'
const inputOk =
  'border-cream-dark focus:border-rose-gold focus:ring-rose-gold'
const inputError =
  'border-blush focus:border-blush focus:ring-blush'

function FieldError({ id, message }: { id: string; message: string }) {
  return (
    <p id={id} className="mt-1.5 text-sm text-blush" role="alert">
      {message}
    </p>
  )
}

export function CustomerForm({
  value,
  onChange,
  errors = {},
  touched = {},
  onBlur,
}: CustomerFormProps) {
  const update = (field: CustomerField, fieldValue: string) => {
    onChange({ ...value, [field]: fieldValue })
  }

  const fieldClass = (field: CustomerField) => {
    const showError = touched[field] && errors[field]
    return `${inputBase} ${showError ? inputError : inputOk}`
  }

  const show = (field: CustomerField) => touched[field] && errors[field]

  return (
    <form
      noValidate
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      aria-label="Dati cliente"
    >
      <div>
        <label htmlFor="booking-name" className="mb-1 block text-sm font-medium">
          Nome e cognome <span className="text-blush">*</span>
        </label>
        <input
          id="booking-name"
          name="name"
          type="text"
          autoComplete="name"
          value={value.name}
          onChange={(e) => update('name', e.target.value)}
          onBlur={() => onBlur?.('name')}
          aria-invalid={show('name') ? true : undefined}
          aria-describedby={show('name') ? 'booking-name-error' : undefined}
          className={fieldClass('name')}
        />
        {show('name') && (
          <FieldError id="booking-name-error" message={errors.name!} />
        )}
      </div>

      <div>
        <label htmlFor="booking-email" className="mb-1 block text-sm font-medium">
          Email <span className="text-blush">*</span>
        </label>
        <input
          id="booking-email"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          value={value.email}
          onChange={(e) => update('email', e.target.value)}
          onBlur={() => onBlur?.('email')}
          aria-invalid={show('email') ? true : undefined}
          aria-describedby={show('email') ? 'booking-email-error' : undefined}
          className={fieldClass('email')}
        />
        {show('email') && (
          <FieldError id="booking-email-error" message={errors.email!} />
        )}
      </div>

      <div>
        <label htmlFor="booking-phone" className="mb-1 block text-sm font-medium">
          Telefono <span className="text-blush">*</span>
        </label>
        <input
          id="booking-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          placeholder="es. +39 333 1234567"
          value={value.phone}
          onChange={(e) => update('phone', e.target.value)}
          onBlur={() => onBlur?.('phone')}
          aria-invalid={show('phone') ? true : undefined}
          aria-describedby={show('phone') ? 'booking-phone-error' : undefined}
          className={fieldClass('phone')}
        />
        {show('phone') && (
          <FieldError id="booking-phone-error" message={errors.phone!} />
        )}
      </div>

      <div>
        <label htmlFor="booking-notes" className="mb-1 block text-sm font-medium">
          Note <span className="text-charcoal/40">(opzionale)</span>
        </label>
        <textarea
          id="booking-notes"
          name="notes"
          rows={3}
          maxLength={500}
          value={value.notes}
          onChange={(e) => update('notes', e.target.value)}
          onBlur={() => onBlur?.('notes')}
          aria-invalid={show('notes') ? true : undefined}
          aria-describedby={
            show('notes')
              ? 'booking-notes-error'
              : 'booking-notes-hint'
          }
          className={fieldClass('notes')}
          placeholder="Allergie, preferenze colore, ecc."
        />
        <p id="booking-notes-hint" className="mt-1 text-xs text-charcoal/50">
          {value.notes.length}/500 caratteri
        </p>
        {show('notes') && (
          <FieldError id="booking-notes-error" message={errors.notes!} />
        )}
      </div>
    </form>
  )
}
