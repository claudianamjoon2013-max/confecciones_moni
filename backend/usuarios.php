<?php
header('Content-Type: application/json; charset=utf-8');
require 'conexion.php';
 
$metodo = $_SERVER['REQUEST_METHOD'];
 
if ($metodo === 'GET') {
    // No se envía la contraseña por seguridad
    $consulta = $pdo->query("SELECT id, nombre_completo, usuario_correo, rol, fecha_registro
                              FROM usuarios
                              ORDER BY fecha_registro DESC");
    $usuarios = $consulta->fetchAll();
    echo json_encode($usuarios);
}
 
