<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");

// Usar la misma conexión / base de datos que el resto del sistema (confecciones_moni)
require_once 'conexion.php';

$datosRecibidos = json_decode(file_get_contents("php://input"), true);

if (!isset($datosRecibidos['nombre']) || !isset($datosRecibidos['correo']) || !isset($datosRecibidos['clave'])) {
    echo json_encode(["success" => false, "message" => "Faltan campos obligatorios"]);
    exit;
}

$nombre = trim($datosRecibidos['nombre']);
$correo = trim($datosRecibidos['correo']);
$clave  = trim($datosRecibidos['clave']);

if (empty($nombre) || empty($correo) || empty($clave)) {
    echo json_encode(["success" => false, "message" => "Los campos no pueden estar vacíos"]);
    exit;
}

try {
    // Verificar si el correo ya existe (columna real: usuario_correo)
    $consultaBuscar = $pdo->prepare("SELECT id FROM usuarios WHERE usuario_correo = :correo");
    $consultaBuscar->bindParam(":correo", $correo);
    $consultaBuscar->execute();

    if ($consultaBuscar->rowCount() > 0) {
        echo json_encode(["success" => false, "message" => "El correo electrónico ya se encuentra registrado"]);
        exit;
    }

    $claveEncriptada = password_hash($clave, PASSWORD_BCRYPT);

    // Insertar usando las columnas reales de la tabla `usuarios`
    $consultaInsertar = $pdo->prepare(
        "INSERT INTO usuarios (nombre_completo, usuario_correo, contrasena, rol) VALUES (:nombre, :correo, :clave, 'cliente')"
    );
    $consultaInsertar->bindParam(":nombre", $nombre);
    $consultaInsertar->bindParam(":correo", $correo);
    $consultaInsertar->bindParam(":clave", $claveEncriptada);

    if ($consultaInsertar->execute()) {
        echo json_encode(["success" => true, "message" => "Usuario creado correctamente"]);
    } else {
        echo json_encode(["success" => false, "message" => "No se pudo completar el registro"]);
    }
} catch (PDOException $err) {
    echo json_encode(["success" => false, "message" => "Error interno: " . $err->getMessage()]);
}
?>