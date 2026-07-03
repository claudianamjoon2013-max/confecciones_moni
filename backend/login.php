<?php
header('Content-Type: application/json; charset=utf-8');
require 'conexion.php';

$datos    = json_decode(file_get_contents('php://input'), true);
$correo   = $datos['correo'] ?? '';
$password = $datos['password'] ?? '';

$stmt = $pdo->prepare("SELECT id, nombre_completo, usuario_correo, contrasena, rol
                        FROM usuarios
                        WHERE usuario_correo = ?");
$stmt->execute([$correo]);
$usuario = $stmt->fetch();

if ($usuario && password_verify($password, $usuario['contrasena'])) {
    echo json_encode([
        'status' => 'success',
        'user' => [
            'id'     => $usuario['id'],
            'nombre' => $usuario['nombre_completo'],
            'correo' => $usuario['usuario_correo'],
            'rol'    => $usuario['rol']
        ]
    ]);
} else {
    echo json_encode(['status' => 'error', 'message' => 'Correo o contraseña incorrectos']);
}