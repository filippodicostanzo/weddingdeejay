// utils/songsEmail.ts — styled HTML email for the private "music requests" form
// (same look as the quote email: table layout + inline styles for every mail client).
import { momentTitle, playRange, playlistProvider, isCovered } from '~/composables/usePrivateForm'
import type { PrivateFormState } from '~/composables/usePrivateForm'
import { toHtmlEntities } from '~/composables/useQuoteForm'

const NIGHT = '#0f0d14'
const PRIMARY = '#dc2751'
const MUTED = '#8a8794'
const LINE = '#e8e6e1'
const SOFT = '#f6f5f2'
const SERIF = "Georgia, 'Times New Roman', serif"
const SANS = "'Helvetica Neue', Helvetica, Arial, sans-serif"

const esc = (v: string) => v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const ascii = (v: string) => v.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^\x20-\x7E]/g, '').replace(/\s+/g, ' ').trim()
const pretty = (d: string) => (d ? new Date(d + 'T12:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : '')
const short = (d: string) => (d ? new Date(d + 'T12:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '')
const multiline = (v: string) => esc(v.trim()).replace(/\r?\n/g, '<br>')
const empty = `<span style="color:${MUTED};font-style:italic;font-weight:400;">None</span>`

const row = (label: string, html: string) =>
    `<tr>
      <td valign="top" style="padding:9px 16px 9px 0;width:140px;font-family:${SANS};font-size:13px;color:${MUTED};">${esc(label)}</td>
      <td valign="top" style="padding:9px 0;font-family:${SANS};font-size:15px;line-height:1.5;color:${NIGHT};font-weight:600;">${html}</td>
    </tr>`

const section = (title: string, inner: string) =>
    `<tr><td style="padding:28px 36px 8px 36px;">
      <div style="font-family:${SANS};font-size:11px;letter-spacing:2.5px;text-transform:uppercase;color:${PRIMARY};font-weight:700;padding-bottom:10px;border-bottom:1px solid ${LINE};">${esc(title)}</div>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${inner}</table>
    </td></tr>`

export const buildSongsEmail = (form: PrivateFormState, opts: { copy?: boolean } = {}) => {
    const copy = !!opts.copy
    const couple = `${form.bride} & ${form.groom}`
    const subject = copy
        ? ascii(`Your music requests - ${short(form.date)} - Wedding Deejay`)
        : ascii(`Music requests - ${short(form.date)} - ${couple} - ${form.location}`)

    const songs = form.moments.filter((m) => m.song)
    const playlists = form.playlists.filter((p) => p.url.trim())

    const songsHtml = songs.length
        ? songs.map((m, i) => row(`${i + 1}. ${momentTitle(m)}${isCovered(form, m) ? '' : ' (not in contract)'}`, esc(m.song) + (playRange(m) ? ` <span style="color:${MUTED};font-weight:400;font-size:13px;">&middot; ${esc(playRange(m))}</span>` : ''))).join('')
        : `<tr><td colspan="2" style="padding:14px 0;font-family:${SANS};font-size:14px;color:${MUTED};font-style:italic;">No specific songs requested</td></tr>`

    const playlistsHtml = playlists.length
        ? playlists
              .map((p) =>
                  row(
                      p.description.trim() || 'Playlist',
                      `<span style="font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:${PRIMARY};">${esc(playlistProvider(p.url).name)}</span><br><a href="${esc(p.url.trim())}" style="color:${PRIMARY};text-decoration:none;word-break:break-all;">${esc(p.url.trim())}</a>`
                  )
              )
              .join('')
        : ''

    const box = (text: string) =>
        `<div style="padding:16px 18px;background:${SOFT};border-left:4px solid ${PRIMARY};border-radius:6px;font-family:${SANS};font-size:15px;line-height:1.6;color:${NIGHT};">${text}</div>`

    const html = `
<div style="margin:0;padding:24px 12px;background:#ecebe7;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:640px;margin:0 auto;background:#ffffff;border-radius:18px;overflow:hidden;">
    <tr><td bgcolor="${NIGHT}" style="background:${NIGHT};padding:34px 36px 30px 36px;">
      <div style="font-family:${SANS};font-size:11px;letter-spacing:3px;text-transform:uppercase;color:${PRIMARY};font-weight:700;">${copy ? 'Your copy &middot; Music requests' : 'Music requests'}</div>
      <div style="font-family:${SERIF};font-size:32px;line-height:1.15;color:#ffffff;margin-top:12px;">${esc(couple)}</div>
      <div style="font-family:${SANS};font-size:16px;color:#cfcdd6;margin-top:8px;">${esc(pretty(form.date))} &middot; ${esc(form.location)}</div>
      <div style="margin-top:18px;">
        <span style="display:inline-block;margin:0 8px 6px 0;padding:6px 14px;border-radius:999px;background:#26222f;color:#ffffff;font-family:${SANS};font-size:13px;font-weight:700;">${songs.length} song${songs.length === 1 ? '' : 's'}</span>
        <span style="display:inline-block;margin:0 8px 6px 0;padding:6px 14px;border-radius:999px;background:#26222f;color:#ffffff;font-family:${SANS};font-size:13px;font-weight:700;">${playlists.length} playlist${playlists.length === 1 ? '' : 's'}</span>
      </div>
    </td></tr>

    ${copy ? `<tr><td style="padding:28px 36px 0 36px;">
      <div style="font-family:${SERIF};font-size:22px;line-height:1.3;color:${NIGHT};">Thank you, ${esc(form.bride)} &amp; ${esc(form.groom)}.</div>
      <div style="font-family:${SANS};font-size:15px;line-height:1.6;color:#4a4753;margin-top:10px;">
        We've received your music requests and this is a copy for your records. Our management will review your list and, if
        there is anything to clarify, we will contact you so that everything is exactly as you asked. Just reply to this email
        if you'd like to add or change something.
      </div>
    </td></tr>` : ''}

    ${section(
        'The couple',
        row('Bride', esc(form.bride)) +
            row('Groom', esc(form.groom)) +
            row('Email', `<a href="mailto:${esc(form.email)}" style="color:${PRIMARY};text-decoration:none;">${esc(form.email)}</a>`) +
            row('Country', esc(form.country)) +
            row('Guests', esc(String(form.guests ?? '-')))
    )}

    ${section('Songs', songsHtml)}

    ${playlistsHtml ? section('Playlists', playlistsHtml) : ''}

    <tr><td style="padding:28px 36px 8px 36px;">
      <div style="font-family:${SANS};font-size:11px;letter-spacing:2.5px;text-transform:uppercase;color:${PRIMARY};font-weight:700;padding-bottom:12px;">Do-not-play list</div>
      ${box(form.dontPlay.trim() ? multiline(form.dontPlay) : empty)}
    </td></tr>

    <tr><td style="padding:24px 36px 34px 36px;">
      <div style="font-family:${SANS};font-size:11px;letter-spacing:2.5px;text-transform:uppercase;color:${PRIMARY};font-weight:700;padding-bottom:12px;">Requests or questions</div>
      ${box(form.message.trim() ? multiline(form.message) : empty)}
    </td></tr>

    <tr><td bgcolor="${SOFT}" style="background:${SOFT};padding:18px 36px;font-family:${SANS};font-size:12px;line-height:1.5;color:${MUTED};">
      ${copy
          ? 'This is an automatic copy of the requests you sent from the private area on weddingdeejay.it.'
          : `Sent from the private area on weddingdeejay.it. Write to <a href="mailto:${esc(form.email)}" style="color:${PRIMARY};text-decoration:none;">${esc(form.email)}</a> to answer the couple.`}
    </td></tr>
  </table>
</div>`

    return { subject, html: toHtmlEntities(html.replace(/\n\s+/g, '\n').trim()) }
}
