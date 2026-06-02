import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
import { contactSchema } from '@/lib/validations'
import { type ApiResponse } from '@/types'

/**
 * API Route de contact — validation Zod + envoi email Nodemailer
 * Protection honeypot anti-spam côté serveur
 */
export async function POST(request: NextRequest): Promise<NextResponse<ApiResponse>> {
  try {
    const body: unknown = await request.json()

    // Validation côté serveur avec Zod
    const parsed = contactSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, message: 'Données invalides. Veuillez vérifier le formulaire.' },
        { status: 400 }
      )
    }

    const { nom, email, telephone, entreprise, service, budget, description, honeypot } = parsed.data

    // Protection honeypot : si rempli = bot
    if (honeypot && honeypot.length > 0) {
      return NextResponse.json({ success: true, message: 'Message envoyé avec succès !' })
    }

    // Configuration transporteur email
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST ?? 'smtp.gmail.com',
      port: parseInt(process.env.SMTP_PORT ?? '587'),
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    })

    const serviceLabel: Record<string, string> = {
      'site-vitrine': 'Site Vitrine',
      'app-web': 'Application Web',
      'e-commerce': 'E-Commerce',
      'logiciel': 'Logiciel de Gestion',
      'back-office': 'Système Back-Office',
      'autre': 'Autre',
    }

    const budgetLabel: Record<string, string> = {
      'moins-500k': '< 500 000 FCFA',
      '500k-1m': '500 000 – 1 000 000 FCFA',
      '1m-3m': '1 000 000 – 3 000 000 FCFA',
      '3m-plus': '3 000 000+ FCFA',
    }

    const emailDestinataire = process.env.CONTACT_EMAIL ?? 'contact@axiondev.com'

    await transporter.sendMail({
      from: `"Site Axiondev" <${process.env.SMTP_USER}>`,
      to: emailDestinataire,
      replyTo: email,
      subject: `[Axiondev] Nouveau devis — ${serviceLabel[service] ?? service} | ${nom}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #0f0f1a; color: #f8fafc; border-radius: 12px;">
          <h1 style="color: #60a5fa; font-size: 24px; margin-bottom: 8px;">Nouvelle demande de devis</h1>
          <p style="color: #94a3b8; margin-bottom: 24px;">Reçue via le formulaire de contact Axiondev.</p>
          <table style="width: 100%; border-collapse: collapse;">
            <tr><td style="padding: 8px 0; color: #94a3b8; width: 140px;">Nom</td><td style="padding: 8px 0; font-weight: bold;">${nom}</td></tr>
            <tr><td style="padding: 8px 0; color: #94a3b8;">Email</td><td style="padding: 8px 0;"><a href="mailto:${email}" style="color: #60a5fa;">${email}</a></td></tr>
            ${telephone ? `<tr><td style="padding: 8px 0; color: #94a3b8;">Téléphone</td><td style="padding: 8px 0;">${telephone}</td></tr>` : ''}
            ${entreprise ? `<tr><td style="padding: 8px 0; color: #94a3b8;">Entreprise</td><td style="padding: 8px 0;">${entreprise}</td></tr>` : ''}
            <tr><td style="padding: 8px 0; color: #94a3b8;">Service</td><td style="padding: 8px 0;">${serviceLabel[service] ?? service}</td></tr>
            <tr><td style="padding: 8px 0; color: #94a3b8;">Budget</td><td style="padding: 8px 0;">${budgetLabel[budget] ?? budget}</td></tr>
          </table>
          <div style="margin-top: 20px; padding: 16px; background: rgba(255,255,255,0.05); border-radius: 8px; border-left: 3px solid #60a5fa;">
            <p style="color: #94a3b8; margin: 0 0 8px; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">Description du projet</p>
            <p style="margin: 0; line-height: 1.6;">${description.replace(/\n/g, '<br>')}</p>
          </div>
        </div>
      `,
    })

    return NextResponse.json({
      success: true,
      message: 'Votre demande a été envoyée avec succès ! Nous vous répondrons sous 24h.',
    })
  } catch (error) {
    console.error('[API Contact] Erreur envoi email:', error)
    return NextResponse.json(
      { success: false, message: 'Erreur serveur. Veuillez réessayer plus tard.' },
      { status: 500 }
    )
  }
}
