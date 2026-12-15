// utils/quoteEmail.ts
// Builds the quote-request email: a table-based HTML layout with inline styles (the only thing
// every mail client renders reliably) and a short, readable subject line.
import type { QuoteFormState } from '~/composables/useQuoteForm'
import { quoteMoments, quoteAddons, quoteSound, quoteLabels, quoteArtistLines, prettyQuoteDate, toHtmlEntities } from '~/composables/useQuoteForm'

const NIGHT = '#0f0d14'
const PRIMARY = '#dc2751'
const MUTED = '#8a8794'
const LINE = '#e8e6e1'
const SOFT = '#f6f5f2'
const SERIF = "Georgia, 'Times New Roman', serif"
const SANS = "'Helvetica Neue', Helvetica, Arial, sans-serif"

const esc = (value: string) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const chips = (items: string[], accent = false) =>
    items.length
        ? items
              .map(
                  (i) =>
                      `<span style="display:inline-block;margin:0 6px 6px 0;padding:6px 14px;border-radius:999px;background:${accent ? '#fbe3ea' : '#efeeea'};color:${accent ? PRIMARY : NIGHT};font-family:${SANS};font-size:13px;font-weight:700;">${esc(i)}</span>`
              )
              .join('')
        : `<span style="font-family:${SANS};font-size:14px;color:${MUTED};font-style:italic;">Not requested</span>`

const row = (label: string, valueHtml: string) =>
    `<tr>
      <td valign="top" style="padding:9px 16px 9px 0;width:140px;font-family:${SANS};font-size:13px;color:${MUTED};">${esc(label)}</td>
      <td valign="top" style="padding:9px 0;font-family:${SANS};font-size:15px;line-height:1.5;color:${NIGHT};font-weight:600;">${valueHtml}</td>
    </tr>`

const section = (title: string, inner: string) =>
    `<tr><td style="padding:28px 36px 8px 36px;">
      <div style="font-family:${SANS};font-size:11px;letter-spacing:2.5px;text-transform:uppercase;color:${PRIMARY};font-weight:700;padding-bottom:10px;border-bottom:1px solid ${LINE};">${esc(title)}</div>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${inner}</table>
    </td></tr>`

const shortDate = (date: string) =>
    date ? new Date(date + 'T12:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : ''

const asciiOnly = (value: string) =>
    value.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^\x20-\x7E]/g, '').replace(/\s+/g, ' ').trim()

export interface QuoteEmailInput {
    form: QuoteFormState
    country: string
    budget: string
}

export const buildQuoteEmail = ({ form, country, budget }: QuoteEmailInput) => {
    const fullName = `${form.firstName} ${form.lastName}`.trim()
    const where = [form.venue, form.city].filter(Boolean).join(', ')

    // Subject: easy to scan in an inbox — what, when and where.
    const subject = asciiOnly(`Quote request - ${shortDate(form.date)} - ${form.venue} (${form.city}) - ${fullName}`)

    const moments = quoteLabels(quoteMoments, form.moments)
    const addons = quoteLabels(quoteAddons, form.addons)
    const sound = quoteLabels(quoteSound, form.sound)
    const artistLines = quoteArtistLines(form)

    const artistsHtml = artistLines.length
        ? artistLines
              .map((l) =>
                  row(
                      l.label,
                      l.value === 'No preference'
                          ? `<span style="color:${MUTED};font-weight:400;font-style:italic;">No preference</span>`
                          : esc(l.value)
                  )
              )
              .join('')
        : ''

    const message = form.message.trim()
        ? esc(form.message.trim()).replace(/\r?\n/g, '<br>')
        : `<span style="color:${MUTED};font-style:italic;">No message provided</span>`

    const html = `
<div style="margin:0;padding:24px 12px;background:#ecebe7;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:640px;margin:0 auto;background:#ffffff;border-radius:18px;overflow:hidden;">
    <!-- Header -->
    <tr><td bgcolor="${NIGHT}" style="background:${NIGHT};padding:34px 36px 30px 36px;">
      <div style="font-family:${SANS};font-size:11px;letter-spacing:3px;text-transform:uppercase;color:${PRIMARY};font-weight:700;">New quote request</div>
      <div style="font-family:${SERIF};font-size:34px;line-height:1.15;color:#ffffff;margin-top:12px;">${esc(prettyQuoteDate(form.date))}</div>
      <div style="font-family:${SANS};font-size:16px;color:#cfcdd6;margin-top:8px;">${esc(where)}</div>
      <div style="margin-top:18px;">
        <span style="display:inline-block;margin:0 8px 6px 0;padding:6px 14px;border-radius:999px;background:#26222f;color:#ffffff;font-family:${SANS};font-size:13px;font-weight:700;">${esc(String(form.guests ?? '-'))} guests</span>
        <span style="display:inline-block;margin:0 8px 6px 0;padding:6px 14px;border-radius:999px;background:#26222f;color:#ffffff;font-family:${SANS};font-size:13px;font-weight:700;">${esc(budget)}</span>
      </div>
    </td></tr>

    <!-- Who -->
    ${section(
        'From',
        row('Name', esc(fullName)) +
            row('Email', `<a href="mailto:${esc(form.email)}" style="color:${PRIMARY};text-decoration:none;">${esc(form.email)}</a>`) +
            row('Country', esc(country))
    )}

    <!-- Soundtrack -->
    ${section(
        'Soundtrack',
        `<tr><td colspan="2" style="padding:14px 0 4px 0;">
          <div style="font-family:${SANS};font-size:13px;color:${MUTED};padding-bottom:8px;">Wedding day</div>${chips(moments, true)}
          <div style="font-family:${SANS};font-size:13px;color:${MUTED};padding:12px 0 8px 0;">Day before / day after</div>${chips(addons)}
          <div style="font-family:${SANS};font-size:13px;color:${MUTED};padding:12px 0 8px 0;">Sound</div>${chips(sound)}
        </td></tr>`
    )}

    ${artistsHtml ? section('Artists', artistsHtml) : ''}

    <!-- Message -->
    <tr><td style="padding:28px 36px 34px 36px;">
      <div style="font-family:${SANS};font-size:11px;letter-spacing:2.5px;text-transform:uppercase;color:${PRIMARY};font-weight:700;padding-bottom:12px;">Message</div>
      <div style="padding:16px 18px;background:${SOFT};border-left:4px solid ${PRIMARY};border-radius:6px;font-family:${SANS};font-size:15px;line-height:1.6;color:${NIGHT};">${message}</div>
    </td></tr>

    <!-- Footer -->
    <tr><td bgcolor="${SOFT}" style="background:${SOFT};padding:18px 36px;font-family:${SANS};font-size:12px;line-height:1.5;color:${MUTED};">
      Sent from the quote form on weddingdeejay.it. Reply to this email or write to <a href="mailto:${esc(form.email)}" style="color:${PRIMARY};text-decoration:none;">${esc(form.email)}</a> to answer ${esc(form.firstName)}.
    </td></tr>
  </table>
</div>`

    // The mail endpoint is not UTF-8 safe: send every non-ASCII character as an HTML entity.
    return { subject, html: toHtmlEntities(html.replace(/\n\s+/g, '\n').trim()) }
}
