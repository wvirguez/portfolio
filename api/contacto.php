<?php
// Cabeceras CORS para permitir peticiones desde tu Landing Page
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

// Manejo de petición preflight CORS
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Solo permitimos método POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(["estado" => "error", "mensaje" => "Método no permitido"]);
    exit();
}

// Leemos el cuerpo JSON de la petición
$jsonRecibido = file_get_contents("php://input");
$datos = json_decode($jsonRecibido, true);

// Extraemos y limpiamos los datos
$nombre   = isset($datos['nombre']) ? trim(strip_tags($datos['nombre'])) : '';
$email    = isset($datos['email']) ? filter_var(trim($datos['email']), FILTER_SANITIZE_EMAIL) : '';
$telefono = isset($datos['telefono']) ? trim(strip_tags($datos['telefono'])) : '';
$mensaje  = isset($datos['mensaje']) ? trim(strip_tags($datos['mensaje'])) : '';

// Validaciones del servidor
if (empty($nombre) || empty($email) || empty($mensaje)) {
    http_response_code(400);
    echo json_encode(["estado" => "error", "mensaje" => "Por favor completa todos los campos obligatorios."]);
    exit();
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(["estado" => "error", "mensaje" => "El correo electrónico no es válido."]);
    exit();
}

// Configuración para el envío del correo electrónico
$para = "contact@wvirguezp.com"; // 👈 Cambia esto por tu email de destino
$de = "not-reply@wvirguezp.com"; // Correo Emisor 
$asunto = "Nuevo mensaje de contacto desde la Web de: $nombre";

// Construcción del Mensaje HTML
$cuerpoHTML = "
<html>
<head>
  <title>Nuevo Mensaje de Contacto</title>
</head>
<body style='font-family: Arial, sans-serif; color: #333;'>
  <h2 style='color: #2563eb;'>Has recibido una nueva consulta</h2>
  <p><strong>Nombre:</strong> {$nombre}</p>
  <p><strong>Email:</strong> {$email}</p>
  <p><strong>Teléfono:</strong> " . ($telefono ?: 'No proporcionado') . "</p>
  <p><strong>Mensaje:</strong></p>
  <blockquote style='background: #f3f4f6; padding: 10px; border-left: 4px solid #2563eb;'>
    " . nl2br($mensaje) . "
  </blockquote>
</body>
</html>
";

// Cabeceras estrictas para evitar ser marcado como Spam por el servidor Exim de Latinoamérica Hosting
$cabeceras  = "MIME-Version: 1.0" . "\r\n";
$cabeceras .= "Content-type:text/html;charset=UTF-8" . "\r\n";
$cabeceras .= "From: Formulario Web <{$de}>" . "\r\n";
$cabeceras .= "Reply-To: {$email}" . "\r\n";
$cabeceras .= "X-Mailer: PHP/" . phpversion();

// Parámetro extra '-f' para forzar que el envelope-from coincida con not-reply@wvirguezp.com en Exim/cPanel
$envioExitoso = mail($para, $asunto, $cuerpoHTML, $cabeceras, "-f{$de}");

// Intentamos enviar el correo
if ($envioExitoso) {
    http_response_code(200);
    echo json_encode([
        "estado" => "exito",
        "mensaje" => "¡Gracias! Tu mensaje ha sido enviado correctamente."
    ]);
} else {
    http_response_code(500);
    echo json_encode([
        "estado" => "error",
        "mensaje" => "Ocurrió un problema en el servidor al enviar el correo."
    ]);
}
?>