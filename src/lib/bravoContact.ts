// Integration with Bravo's public contact endpoint (POST /v1/public/contact).
// The endpoint stores the lead in portal.contact_messages for the tenant and is
// viewable/exportable from the Bravo admin panel.

const BRAVO_API_URL = 'https://bravo.goberna.us'
const TENANT = 'tejada'

// Human-readable labels for the "motivo" select, prepended to the message so the
// agency sees the intent in the panel (the API has no dedicated "subject" field).
const MOTIVO_LABELS: Record<string, string> = {
  voluntariado: 'Quiero ser voluntario',
  propuesta: 'Tengo una propuesta',
  consulta: 'Consulta general',
  otro: 'Otro',
}

export interface ContactFormValues {
  nombres: string
  apellidos: string
  correo: string
  telefono: string
  motivo: string
  mensaje: string
  /** Honeypot — must stay empty for real users; bots fill it and get dropped. */
  website?: string
}

export interface BravoContactPayload {
  tenant: string
  name: string
  email: string
  phone: string
  message: string
  website: string
}

/** Map the tejada form fields onto Bravo's contact-message schema. Pure. */
export function buildContactPayload(v: ContactFormValues): BravoContactPayload {
  const name = [v.nombres, v.apellidos].map((s) => s.trim()).filter(Boolean).join(' ')

  const parts: string[] = []
  const motivoLabel = MOTIVO_LABELS[v.motivo] ?? (v.motivo ? v.motivo : '')
  if (motivoLabel) parts.push(`Motivo: ${motivoLabel}`)
  const mensaje = v.mensaje.trim()
  if (mensaje) parts.push(mensaje)

  return {
    tenant: TENANT,
    name,
    email: v.correo.trim(),
    phone: v.telefono.trim(),
    message: parts.join('\n\n'),
    website: (v.website ?? '').trim(),
  }
}

/**
 * Submit the form to Bravo. Resolves on success (HTTP 2xx); throws with the
 * API error code (e.g. 'contact_required', 'tenant_not_found') otherwise.
 */
export async function submitContactMessage(v: ContactFormValues): Promise<void> {
  const res = await fetch(`${BRAVO_API_URL}/v1/public/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(buildContactPayload(v)),
  })
  if (!res.ok) {
    let detail = `HTTP ${res.status}`
    try {
      const body = (await res.json()) as { error?: string }
      if (body?.error) detail = body.error
    } catch {
      // non-JSON error body — keep the HTTP status
    }
    throw new Error(detail)
  }
}
