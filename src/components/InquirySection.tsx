import { useState, FormEvent, ChangeEvent } from 'react';
import { motion } from 'motion/react';
import { Send, Mail, Check, Copy, RotateCcw, AlertCircle } from 'lucide-react';

type InquiryType = 'Catering' | 'Party Pack' | 'Sauces';

interface InquiryFormData {
  fullName: string;
  email: string;
  inquiryType: InquiryType;
  phone: string;
  guests: string;
  estimatedBudget: string;
  pickupDate: string;
  pickupTime: string;
  notes: string;
}

const INITIAL_FORM: InquiryFormData = {
  fullName: '',
  email: '',
  inquiryType: 'Catering',
  phone: '',
  guests: '',
  estimatedBudget: '',
  pickupDate: '',
  pickupTime: '',
  notes: '',
};

const PER_HEAD_MIN = 16;
const PER_HEAD_MAX = 19;
const MAX_GUESTS = 120;

function formatBudgetRange(guestCount: number): string {
  const minTotal = guestCount * PER_HEAD_MIN;
  const maxTotal = guestCount * PER_HEAD_MAX;
  return `$${minTotal.toLocaleString()} – $${maxTotal.toLocaleString()} AUD`;
}

export function InquirySection() {
  const [form, setForm] = useState<InquiryFormData>(INITIAL_FORM);
  const [budgetManuallyEdited, setBudgetManuallyEdited] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof InquiryFormData, string>>>({});
  const [submittedData, setSubmittedData] = useState<InquiryFormData | null>(null);
  const [copied, setCopied] = useState(false);

  const todayIso = new Date().toISOString().split('T')[0];

  const handleFieldChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setErrors((prev) => {
      if (!prev[name as keyof InquiryFormData]) return prev;
      const next = { ...prev };
      delete next[name as keyof InquiryFormData];
      return next;
    });

    if (name === 'guests') {
      const numeric = Number(value);
      setForm((prev) => {
        const next: InquiryFormData = { ...prev, guests: value };
        if (!budgetManuallyEdited) {
          if (value.trim() !== '' && Number.isFinite(numeric) && numeric >= 1 && numeric <= MAX_GUESTS) {
            next.estimatedBudget = formatBudgetRange(Math.round(numeric));
          } else if (value.trim() === '') {
            next.estimatedBudget = '';
          }
        }
        return next;
      });
      return;
    }

    if (name === 'estimatedBudget') {
      setBudgetManuallyEdited(value.trim() !== '');
    }

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof InquiryFormData, string>> = {};

    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    const emailTrimmed = form.email.trim();
    if (!emailTrimmed) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    const guestNum = Number(form.guests);
    if (!form.guests.trim()) {
      nextErrors.guests = 'Enter number of guests (1–120).';
    } else if (!Number.isFinite(guestNum) || guestNum < 1 || guestNum > MAX_GUESTS) {
      nextErrors.guests = `Guests must be between 1 and ${MAX_GUESTS}.`;
    }

    if (!form.estimatedBudget.trim()) {
      nextErrors.estimatedBudget = 'Enter an estimated budget.';
    }

    if (!form.pickupDate) {
      nextErrors.pickupDate = 'Select a pickup date.';
    }

    if (!form.pickupTime) {
      nextErrors.pickupTime = 'Select a pickup time.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmittedData({ ...form });
    setCopied(false);
  };

  const buildInquiryText = (data: InquiryFormData): string => {
    const lines = [
      `Joy Korean Fried Chicken — ${data.inquiryType} Inquiry`,
      `----------------------------------------`,
      `Full Name: ${data.fullName.trim()}`,
      `Email Address: ${data.email.trim()}`,
      `Inquiry Type: ${data.inquiryType}`,
      `Phone Number: ${data.phone.trim() || 'Not provided'}`,
      `Number of Guests: ${data.guests} (Max 120)`,
      `Estimated Budget: ${data.estimatedBudget.trim()} (~$16–$19/head guide)`,
      `Pickup Date: ${data.pickupDate}`,
      `Pickup Time: ${data.pickupTime}`,
      `Flavour Preferences / Notes: ${data.notes.trim() || 'None specified'}`,
    ];
    return lines.join('\n');
  };

  const handleCopySummary = async () => {
    if (!submittedData) return;
    try {
      await navigator.clipboard.writeText(buildInquiryText(submittedData));
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleReset = () => {
    setSubmittedData(null);
    setForm(INITIAL_FORM);
    setBudgetManuallyEdited(false);
    setErrors({});
    setCopied(false);
  };

  const parsedGuests = Number(form.guests);
  const hasValidGuests =
    form.guests.trim() !== '' &&
    Number.isFinite(parsedGuests) &&
    parsedGuests >= 1 &&
    parsedGuests <= MAX_GUESTS;

  const mailtoHref = submittedData
    ? `mailto:hello@joykoreanfriedchicken.com.au?subject=${encodeURIComponent(
        `${submittedData.inquiryType} Inquiry — ${submittedData.fullName.trim()} (${submittedData.pickupDate})`
      )}&body=${encodeURIComponent(buildInquiryText(submittedData))}`
    : '#';

  const whatsappHref = submittedData
    ? `https://wa.me/61422769114?text=${encodeURIComponent(buildInquiryText(submittedData))}`
    : '#';

  const inputBaseClass =
    'w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#F4F1EA] text-[#1E1A17] placeholder:text-[#6B6258]/60 border border-[#1E1A17]/15 rounded-md transition-colors duration-150 focus:outline-none focus:border-[#C81E1E] focus:ring-1 focus:ring-[#C81E1E]';

  return (
    <section id="inquiry" className="bg-[#F4F1EA] py-8 lg:py-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 rounded-2xl overflow-hidden border border-[#1E1A17]/15">
          {/* Left Bento Column: Editorial Context & Catering Guide */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 bg-[#1E1A17] text-[#F4F1EA] p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-8"
          >
            <div>
              <p className="text-xs font-medium text-[#F28B82] mb-2">
                Email &amp; Group Orders
              </p>
              <h2 className="font-display text-2xl sm:text-3xl text-[#F4F1EA] tracking-tight leading-tight text-balance">
                Catering, Party Packs &amp; Sauces
              </h2>
              <p className="mt-4 text-sm text-[#D9D1C3] leading-relaxed">
                Planning a birthday, team lunch, or house hang in Sydney? Send your
                details below and our Enmore kitchen will email you back to lock
                in your crunch.
              </p>
            </div>

            <div className="space-y-4 pt-6 border-t border-[#F4F1EA]/12 text-xs">
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-[#D9D1C3]/70">Group Capacity</span>
                <span className="font-mono text-[#F4F1EA] tabular-nums">
                  Up to 120 guests
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-[#D9D1C3]/70">Guide Rate</span>
                <span className="font-mono text-[#F4F1EA] tabular-nums">
                  ~$16–$19 AUD / head
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-[#D9D1C3]/70">Pickup Counter</span>
                <span className="font-mono text-[#F4F1EA]">
                  212 Enmore Rd
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-[#D9D1C3]/70">Service Days</span>
                <span className="font-mono text-[#F4F1EA]">
                  Wed – Sun
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Bento Column: 5-Row Inquiry Form or Confirmation Summary */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8 bg-[#EAE5DC] p-6 sm:p-8 lg:p-10"
          >
            {submittedData ? (
              <div className="h-full flex flex-col justify-between gap-6">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-medium text-[#1E1A17] mb-3">
                    <span className="w-6 h-6 rounded-full bg-[#C81E1E] text-white inline-flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                    <span>Inquiry Ready to Send</span>
                  </div>

                  <h3 className="font-display text-2xl text-[#1E1A17] tracking-tight">
                    Thanks, {submittedData.fullName.trim()}!
                  </h3>
                  <p className="mt-1.5 text-sm text-[#6B6258] leading-relaxed">
                    Your {submittedData.inquiryType.toLowerCase()} details are formatted
                    below. Open your email app or send straight to our kitchen via
                    WhatsApp so we can confirm availability for{' '}
                    <span className="font-mono text-[#1E1A17] tabular-nums">
                      {submittedData.pickupDate}
                    </span>{' '}
                    at{' '}
                    <span className="font-mono text-[#1E1A17] tabular-nums">
                      {submittedData.pickupTime}
                    </span>
                    .
                  </p>
                </div>

                <div className="bg-[#F4F1EA] border border-[#1E1A17]/12 rounded-xl p-5 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-xs">
                  <div>
                    <p className="text-[#6B6258]">Contact</p>
                    <p className="font-medium text-[#1E1A17] mt-0.5">
                      {submittedData.fullName} · {submittedData.email}
                    </p>
                  </div>
                  <div>
                    <p className="text-[#6B6258]">Type &amp; Phone</p>
                    <p className="font-medium text-[#1E1A17] mt-0.5">
                      {submittedData.inquiryType}
                      {submittedData.phone.trim() ? ` · ${submittedData.phone}` : ''}
                    </p>
                  </div>
                  <div>
                    <p className="text-[#6B6258]">Guests &amp; Budget</p>
                    <p className="font-medium text-[#1E1A17] mt-0.5 tabular-nums">
                      {submittedData.guests} guests · {submittedData.estimatedBudget}
                    </p>
                  </div>
                  <div>
                    <p className="text-[#6B6258]">Pickup Slot</p>
                    <p className="font-medium text-[#1E1A17] mt-0.5 tabular-nums">
                      {submittedData.pickupDate} at {submittedData.pickupTime}
                    </p>
                  </div>
                  {submittedData.notes.trim() && (
                    <div className="sm:col-span-2 pt-2 border-t border-[#1E1A17]/10">
                      <p className="text-[#6B6258]">Flavour Preferences / Notes</p>
                      <p className="text-[#1E1A17] mt-0.5 leading-relaxed">
                        {submittedData.notes}
                      </p>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-xs font-medium bg-[#C81E1E] text-white rounded-md hover:bg-[#991B1B] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Mail className="w-4 h-4 shrink-0" />
                    <span>Open Email App</span>
                  </a>

                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-xs font-medium bg-[#1E1A17] text-[#F4F1EA] rounded-md hover:bg-[#2A2420] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Send className="w-3.5 h-3.5 shrink-0" />
                    <span>Send via WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 text-xs font-medium bg-[#F4F1EA] text-[#1E1A17] border border-[#1E1A17]/15 rounded-md hover:bg-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#C81E1E]" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Summary</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 py-2.5 text-xs font-medium text-[#6B6258] hover:text-[#1E1A17] transition-colors whitespace-nowrap shrink-0 cursor-pointer ml-auto"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Edit Details</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Row 1 (Contact): Full Name + Email Address */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="inquiry-full-name"
                      className="block text-xs font-medium text-[#1E1A17] mb-1.5"
                    >
                      Full Name <span className="text-[#C81E1E]">*</span>
                    </label>
                    <input
                      id="inquiry-full-name"
                      name="fullName"
                      type="text"
                      required
                      autoComplete="name"
                      value={form.fullName}
                      onChange={handleFieldChange}
                      placeholder="e.g. Alex Taylor"
                      aria-invalid={Boolean(errors.fullName)}
                      className={`${inputBaseClass} ${
                        errors.fullName ? 'border-[#C81E1E]' : ''
                      }`}
                    />
                    {errors.fullName && (
                      <p className="mt-1 flex items-center gap-1 text-[11px] text-[#C81E1E]">
                        <AlertCircle className="w-3 h-3 shrink-0" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-email"
                      className="block text-xs font-medium text-[#1E1A17] mb-1.5"
                    >
                      Email Address <span className="text-[#C81E1E]">*</span>
                    </label>
                    <input
                      id="inquiry-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={form.email}
                      onChange={handleFieldChange}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className={`${inputBaseClass} ${
                        errors.email ? 'border-[#C81E1E]' : ''
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 flex items-center gap-1 text-[11px] text-[#C81E1E]">
                        <AlertCircle className="w-3 h-3 shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Row 2 (Type & Phone): Inquiry Type + Phone Number (Optional) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="inquiry-type"
                      className="block text-xs font-medium text-[#1E1A17] mb-1.5"
                    >
                      Inquiry Type
                    </label>
                    <select
                      id="inquiry-type"
                      name="inquiryType"
                      value={form.inquiryType}
                      onChange={handleFieldChange}
                      className={`${inputBaseClass} cursor-pointer`}
                    >
                      <option value="Catering">Catering</option>
                      <option value="Party Pack">Party Pack</option>
                      <option value="Sauces">Sauces</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-phone"
                      className="block text-xs font-medium text-[#1E1A17] mb-1.5"
                    >
                      Phone Number <span className="text-[#6B6258] font-normal">(Optional)</span>
                    </label>
                    <input
                      id="inquiry-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      value={form.phone}
                      onChange={handleFieldChange}
                      placeholder="e.g. 0412 345 678"
                      className={inputBaseClass}
                    />
                  </div>
                </div>

                {/* Row 3 (Event Scale): Number of Guests (Max 120) + Estimated Budget (~$16–$19/head) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="inquiry-guests"
                      className="block text-xs font-medium text-[#1E1A17] mb-1.5"
                    >
                      Number of Guests <span className="text-[#6B6258] font-normal">(Max 120)</span>{' '}
                      <span className="text-[#C81E1E]">*</span>
                    </label>
                    <input
                      id="inquiry-guests"
                      name="guests"
                      type="number"
                      min={1}
                      max={MAX_GUESTS}
                      required
                      value={form.guests}
                      onChange={handleFieldChange}
                      placeholder="e.g. 25"
                      aria-invalid={Boolean(errors.guests)}
                      className={`${inputBaseClass} tabular-nums ${
                        errors.guests ? 'border-[#C81E1E]' : ''
                      }`}
                    />
                    {errors.guests && (
                      <p className="mt-1 flex items-center gap-1 text-[11px] text-[#C81E1E]">
                        <AlertCircle className="w-3 h-3 shrink-0" />
                        <span>{errors.guests}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-budget"
                      className="block text-xs font-medium text-[#1E1A17] mb-1.5"
                    >
                      Estimated Budget{' '}
                      <span className="text-[#6B6258] font-normal">(~$16–$19/head)</span>{' '}
                      <span className="text-[#C81E1E]">*</span>
                    </label>
                    <input
                      id="inquiry-budget"
                      name="estimatedBudget"
                      type="text"
                      required
                      value={form.estimatedBudget}
                      onChange={handleFieldChange}
                      placeholder="e.g. $400 – $475 AUD"
                      aria-invalid={Boolean(errors.estimatedBudget)}
                      className={`${inputBaseClass} tabular-nums ${
                        errors.estimatedBudget ? 'border-[#C81E1E]' : ''
                      }`}
                    />
                    {errors.estimatedBudget ? (
                      <p className="mt-1 flex items-center gap-1 text-[11px] text-[#C81E1E]">
                        <AlertCircle className="w-3 h-3 shrink-0" />
                        <span>{errors.estimatedBudget}</span>
                      </p>
                    ) : hasValidGuests ? (
                      <p className="mt-1 font-mono text-[11px] text-[#6B6258] tabular-nums">
                        Guide for {Math.round(parsedGuests)} guests:{' '}
                        {formatBudgetRange(Math.round(parsedGuests))}
                      </p>
                    ) : null}
                  </div>
                </div>

                {/* Row 4 (Pickup Time): Pickup Date + Pickup Time */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="inquiry-pickup-date"
                      className="block text-xs font-medium text-[#1E1A17] mb-1.5"
                    >
                      Pickup Date <span className="text-[#C81E1E]">*</span>
                    </label>
                    <input
                      id="inquiry-pickup-date"
                      name="pickupDate"
                      type="date"
                      min={todayIso}
                      required
                      value={form.pickupDate}
                      onChange={handleFieldChange}
                      aria-invalid={Boolean(errors.pickupDate)}
                      className={`${inputBaseClass} tabular-nums ${
                        errors.pickupDate ? 'border-[#C81E1E]' : ''
                      }`}
                    />
                    {errors.pickupDate && (
                      <p className="mt-1 flex items-center gap-1 text-[11px] text-[#C81E1E]">
                        <AlertCircle className="w-3 h-3 shrink-0" />
                        <span>{errors.pickupDate}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-pickup-time"
                      className="block text-xs font-medium text-[#1E1A17] mb-1.5"
                    >
                      Pickup Time <span className="text-[#C81E1E]">*</span>
                    </label>
                    <input
                      id="inquiry-pickup-time"
                      name="pickupTime"
                      type="time"
                      required
                      value={form.pickupTime}
                      onChange={handleFieldChange}
                      aria-invalid={Boolean(errors.pickupTime)}
                      className={`${inputBaseClass} tabular-nums ${
                        errors.pickupTime ? 'border-[#C81E1E]' : ''
                      }`}
                    />
                    {errors.pickupTime && (
                      <p className="mt-1 flex items-center gap-1 text-[11px] text-[#C81E1E]">
                        <AlertCircle className="w-3 h-3 shrink-0" />
                        <span>{errors.pickupTime}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Row 5 (Notes): Flavour Preferences / Notes (Optional) */}
                <div>
                  <label
                    htmlFor="inquiry-notes"
                    className="block text-xs font-medium text-[#1E1A17] mb-1.5"
                  >
                    Flavour Preferences / Notes{' '}
                    <span className="text-[#6B6258] font-normal">(Optional)</span>
                  </label>
                  <textarea
                    id="inquiry-notes"
                    name="notes"
                    rows={3}
                    value={form.notes}
                    onChange={handleFieldChange}
                    placeholder="Mix of Sweet & Spicy, Maple Chilli, Crispy Crust, Honey Soy, or any dietary notes..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F4F1EA] text-[#1E1A17] placeholder:text-[#6B6258]/60 border border-[#1E1A17]/15 rounded-md transition-colors duration-150 focus:outline-none focus:border-[#C81E1E] focus:ring-1 focus:ring-[#C81E1E] resize-y"
                  />
                </div>

                {/* Form Action Bar */}
                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-[#6B6258]">
                    Pickup from 212 Enmore Rd · Wed–Sun service hours.
                  </p>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 text-xs font-medium bg-[#C81E1E] text-white rounded-md hover:bg-[#991B1B] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C81E1E]"
                  >
                    <Send className="w-3.5 h-3.5 shrink-0" />
                    <span>Send Inquiry</span>
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
