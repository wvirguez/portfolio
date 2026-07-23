import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: NextRequest) {
  try {
    const { name, email, phone, subject, message } = await request.json();

    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, message: "Faltan campos obligatorios" },
        { status: 400 }
      );
    }

    await resend.emails.send({
      from: "Portfolio Vladimir <onboarding@resend.dev>", // Cambia después de verificar dominio
      to: "wvirguezp@gmail.com", // Tu correo real
      subject: `Nuevo mensaje: ${subject || 'Sin asunto'}`,
      html: `
        <h2>📩 Nuevo mensaje desde el Portafolio</h2>
        <p><strong>Nombre:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Teléfono:</strong> ${phone || 'No proporcionado'}</p>
        <p><strong>Asunto:</strong> ${subject || 'General'}</p>
        <hr />
        <p><strong>Mensaje:</strong></p>
        <p style="white-space: pre-wrap;">${message}</p>
      `,
    });

    return NextResponse.json({ 
      success: true, 
      message: "Mensaje enviado correctamente" 
    });

  } catch (error) {
    console.error("Error enviando email:", error);
    return NextResponse.json({ 
      success: false, 
      message: "Error al enviar el mensaje" 
    }, { status: 500 });
  }
}