import { useEffect, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ENABLE_PAYMENT } from '@/config/features'
import { services, getServiceById } from '@/data/services'
import {
  createBooking,
  createCheckout,
  fetchAvailability,
  type BookingPayload,
} from '@/lib/booking-api'
import {
  validateCustomerForm,
  validateCustomerField,
  type CustomerField,
  type FieldErrors,
} from '@/lib/booking-validation'
import { Button } from '@/components/ui/Button'
import { BookingSummary } from './BookingSummary'
import { CustomerForm } from './CustomerForm'
import { DatePicker } from './DatePicker'
import { TimeSlotGrid } from './TimeSlotGrid'

const STEPS = ['Servizio', 'Data', 'Orario', 'Dati', 'Conferma'] as const

const emptyCustomer = { name: '', email: '', phone: '', notes: '' }

const allCustomerTouched: Record<CustomerField, boolean> = {
  name: true,
  email: true,
  phone: true,
  notes: true,
}

export function BookingWizard() {
  const { serviceId: paramServiceId } = useParams<{ serviceId: string }>()
  const navigate = useNavigate()
  const alertRef = useRef<HTMLDivElement>(null)

  const [step, setStep] = useState(0)
  const [serviceId, setServiceId] = useState(() => paramServiceId ?? '')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [customer, setCustomer] = useState(emptyCustomer)
  const [slots, setSlots] = useState<string[]>([])
  const [slotsLoading, setSlotsLoading] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [stepError, setStepError] = useState<string | null>(null)
  const [customerErrors, setCustomerErrors] = useState<FieldErrors>({})
  const [customerTouched, setCustomerTouched] = useState<
    Partial<Record<CustomerField, boolean>>
  >({})

  const service = getServiceById(serviceId)
  const durationMinutes = service?.durationMinutes
  const serviceKey = service?.id

  useEffect(() => {
    setTime('')
  }, [date, serviceKey])

  useEffect(() => {
    if (!serviceKey || !date || durationMinutes == null) return
    let cancelled = false
    setSlotsLoading(true)
    setError(null)
    fetchAvailability(date, durationMinutes)
      .then((available) => {
        if (!cancelled) {
          setSlots(available)
          setTime((prev) => (prev && available.includes(prev) ? prev : ''))
        }
      })
      .catch(() => {
        if (!cancelled) setError('Impossibile caricare gli orari. Riprova.')
      })
      .finally(() => {
        if (!cancelled) setSlotsLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [date, serviceKey, durationMinutes])

  useEffect(() => {
    if (stepError || error) {
      alertRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    }
  }, [stepError, error])

  const handleCustomerBlur = (field: CustomerField) => {
    setCustomerTouched((prev) => ({ ...prev, [field]: true }))
    const message = validateCustomerField(field, customer)
    setCustomerErrors((prev) => {
      const next = { ...prev }
      if (message) next[field] = message
      else delete next[field]
      return next
    })
  }

  const validateCurrentStep = (): boolean => {
    setStepError(null)

    if (step === 0) {
      if (!serviceId || !service) {
        setStepError('Seleziona un servizio per continuare.')
        return false
      }
      return true
    }

    if (step === 1) {
      if (!date) {
        setStepError('Seleziona una data per continuare.')
        return false
      }
      return true
    }

    if (step === 2) {
      if (!time) {
        setStepError('Seleziona un orario per continuare.')
        return false
      }
      return true
    }

    if (step === 3) {
      const errors = validateCustomerForm(customer)
      setCustomerErrors(errors)
      setCustomerTouched(allCustomerTouched)
      if (Object.keys(errors).length > 0) {
        setStepError('Correggi i campi evidenziati per continuare.')
        return false
      }
      return true
    }

    return true
  }

  const buildPayload = (): BookingPayload => ({
    serviceId,
    date,
    time,
    customer: {
      name: customer.name.trim(),
      email: customer.email.trim(),
      phone: customer.phone.trim(),
    },
    notes: customer.notes.trim() || undefined,
  })

  const handleSubmit = async () => {
    if (!service) return

    const errors = validateCustomerForm(customer)
    if (Object.keys(errors).length > 0) {
      setCustomerErrors(errors)
      setCustomerTouched(allCustomerTouched)
      setStepError('Correggi i campi evidenziati prima di confermare.')
      setStep(3)
      return
    }

    setSubmitting(true)
    setError(null)
    setStepError(null)
    try {
      const payload = buildPayload()
      if (ENABLE_PAYMENT) {
        const { checkoutUrl } = await createCheckout(payload)
        window.location.href = checkoutUrl
        return
      }
      const booking = await createBooking(payload)
      navigate(`/prenota/conferma?booking_id=${booking.id}`)
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Errore durante la prenotazione',
      )
    } finally {
      setSubmitting(false)
    }
  }

  const goNext = () => {
    if (!validateCurrentStep()) return
    setStepError(null)
    if (step < STEPS.length - 1) setStep(step + 1)
    else handleSubmit()
  }

  const goBack = () => {
    if (step > 0) {
      setStep(step - 1)
      setStepError(null)
    }
  }

  const handleCustomerChange = (next: typeof customer) => {
    setCustomer(next)
    if (Object.keys(customerTouched).length > 0) {
      setCustomerErrors(validateCustomerForm(next))
    }
  }

  return (
    <div className="pb-28 sm:pb-8">
      <nav aria-label="Progresso prenotazione" className="mb-8">
        <p className="mb-3 text-sm font-medium text-charcoal/70 sm:hidden">
          Passo {step + 1} di {STEPS.length} — {STEPS[step]}
        </p>
        <ol className="hidden flex-wrap gap-2 sm:flex">
          {STEPS.map((label, i) => (
            <li
              key={label}
              className={`rounded-full px-3 py-1 text-xs uppercase tracking-wider ${
                i === step
                  ? 'bg-charcoal text-cream'
                  : i < step
                    ? 'bg-rose-gold-light text-charcoal'
                    : 'bg-cream-dark text-charcoal/50'
              }`}
            >
              {label}
            </li>
          ))}
        </ol>
      </nav>

      <div ref={alertRef}>
        {error && (
          <div
            className="mb-6 rounded-xl border border-blush/50 bg-blush/10 px-4 py-3 text-sm text-charcoal"
            role="alert"
          >
            {error}
          </div>
        )}

        {stepError && (
          <div
            className="mb-6 rounded-xl border border-blush/50 bg-blush/10 px-4 py-3 text-sm text-charcoal"
            role="alert"
          >
            {stepError}
          </div>
        )}
      </div>

      {step === 0 && (
        <div>
          <h2 className="mb-4 text-xl sm:text-2xl">Scegli il servizio</h2>
          <select
            value={serviceId}
            onChange={(e) => {
              setServiceId(e.target.value)
              setStepError(null)
            }}
            aria-invalid={stepError && !serviceId ? true : undefined}
            className={`w-full min-h-[44px] rounded-xl border bg-white px-4 py-3 text-base focus:outline-none focus:ring-1 sm:text-sm ${
              stepError && !serviceId
                ? 'border-blush focus:border-blush focus:ring-blush'
                : 'border-cream-dark focus:border-rose-gold focus:ring-rose-gold'
            }`}
          >
            <option value="">Seleziona un servizio</option>
            {services.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} — {s.priceLabel}
              </option>
            ))}
          </select>
          {service && (
            <p className="mt-3 text-sm text-charcoal/70">{service.description}</p>
          )}
        </div>
      )}

      {step === 1 && (
        <div>
          <h2 className="mb-4 text-xl sm:text-2xl">Scegli la data</h2>
          <DatePicker
            value={date}
            onChange={(d) => {
              setDate(d)
              setStepError(null)
            }}
            onInvalidDay={() =>
              setStepError('La domenica il salone è chiuso. Scegli un altro giorno.')
            }
          />
        </div>
      )}

      {step === 2 && (
        <div>
          <h2 className="mb-4 text-xl sm:text-2xl">Scegli l&apos;orario</h2>
          <TimeSlotGrid
            slots={service && date ? slots : []}
            value={time}
            onChange={(t) => {
              setTime(t)
              setStepError(null)
            }}
            loading={Boolean(service && date && slotsLoading)}
          />
        </div>
      )}

      {step === 3 && (
        <div>
          <h2 className="mb-4 text-xl sm:text-2xl">I tuoi dati</h2>
          <CustomerForm
            value={customer}
            onChange={handleCustomerChange}
            errors={customerErrors}
            touched={customerTouched}
            onBlur={handleCustomerBlur}
          />
        </div>
      )}

      {step === 4 && service && (
        <div>
          <h2 className="mb-4 text-xl sm:text-2xl">Conferma</h2>
          <BookingSummary
            service={service}
            date={date}
            time={time}
            customerName={customer.name.trim()}
          />
        </div>
      )}

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-cream-dark bg-cream/95 p-4 pb-[max(1rem,env(safe-area-inset-bottom))] backdrop-blur-md sm:static sm:mt-10 sm:border-0 sm:bg-transparent sm:p-0">
        <div className="mx-auto flex max-w-3xl flex-col gap-3 sm:flex-row sm:flex-wrap">
          {step > 0 && (
            <Button
              type="button"
              variant="outline"
              onClick={goBack}
              disabled={submitting}
              className="w-full sm:w-auto"
            >
              Indietro
            </Button>
          )}
          <Button
            type="button"
            variant="primary"
            onClick={goNext}
            disabled={submitting}
            className="w-full sm:w-auto sm:min-w-[200px]"
          >
            {submitting
              ? 'Attendere…'
              : step === STEPS.length - 1
                ? ENABLE_PAYMENT
                  ? 'Paga e conferma'
                  : 'Conferma prenotazione'
                : 'Continua'}
          </Button>
        </div>
      </div>
    </div>
  )
}
