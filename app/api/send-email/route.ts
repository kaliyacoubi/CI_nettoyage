import { NextResponse } from "next/server"
import { createEmailTemplate, sendEmail } from "@/lib/nodemailer"

export async function POST(request: Request) {
  try {
    // Vérifier que les variables d'environnement SMTP sont définies
    if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
      console.error("Variables d'environnement SMTP manquantes")
      return NextResponse.json(
        {
          error: "Configuration du serveur d'email incomplète",
          details: "Les paramètres SMTP ne sont pas configurés correctement",
        },
        { status: 500 },
      )
    }

    // Vérifier que l'email de destination est défini
    const emailTo = process.env.EMAIL_TO
    if (!emailTo) {
      console.error("EMAIL_TO n'est pas défini dans les variables d'environnement")
      return NextResponse.json(
        {
          error: "Configuration du serveur d'email incomplète",
          details: "L'adresse email de destination n'est pas configurée",
        },
        { status: 500 },
      )
    }

    // Récupérer et valider les données du formulaire
    const data = await request.json()
    const { name, email, phone, service, vehicleType, date, address, details } = data

    // Validation des champs requis
    if (!name || !email || !phone || !service) {
      return NextResponse.json({ error: "Veuillez remplir tous les champs obligatoires" }, { status: 400 })
    }

    // Validation du format de l'email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Format d'email invalide" }, { status: 400 })
    }

    // Validation du type de véhicule si service voiture sélectionné
    if (service === "voiture" && !vehicleType) {
      return NextResponse.json({ error: "Veuillez sélectionner le type de véhicule" }, { status: 400 })
    }

    console.log("Préparation de l'envoi d'email à:", emailTo)
    console.log("Données reçues:", { name, email, phone, service, vehicleType, date, address, details })

    // Création du template d'email avec tous les champs
    const emailHtml = createEmailTemplate({
      name,
      email,
      phone,
      service,
      vehicleType, // S'assurer que vehicleType est bien transmis
      date: date || "Non spécifiée",
      address: address || "Non spécifiée",
      details: details || "Aucun détail fourni",
    })

    // Envoi de l'email
    try {
      const result = await sendEmail(
        emailTo,
        `Nouvelle demande de devis - ${name}`,
        emailHtml,
        email, // Utiliser l'email du client comme adresse de réponse
      )

      return NextResponse.json({
        success: true,
        message: "Votre demande de devis a été envoyée avec succès !",
      })
    } catch (emailError: any) {
      console.error("Erreur détaillée lors de l'envoi de l'email:", emailError)

      return NextResponse.json(
        {
          error: "Une erreur est survenue lors de l'envoi de l'email",
          details: emailError.message || "Erreur inconnue",
        },
        { status: 500 },
      )
    }
  } catch (error: any) {
    console.error("Erreur lors du traitement de la demande:", error)
    return NextResponse.json(
      {
        error: "Une erreur est survenue lors du traitement de votre demande",
        details: error.message || "Erreur inconnue",
      },
      { status: 500 },
    )
  }
}
