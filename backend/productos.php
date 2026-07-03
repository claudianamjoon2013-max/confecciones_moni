<?php
header('Content-Type: application/json; charset=utf-8');
require 'conexion.php';

$metodo = $_SERVER['REQUEST_METHOD'];

if ($metodo === 'GET') {
    // Trae todos los productos para pintarlos en la tabla del panel
    $consulta = $pdo->query("SELECT id, nombre, precio, categoria, imagen FROM productos ORDER BY id DESC");
    $productos = $consulta->fetchAll();
    echo json_encode($productos);

} elseif ($metodo === 'POST') {
    $datos = json_decode(file_get_contents('php://input'), true);

    $nombre    = $datos['nombre'] ?? '';
    $categoria = $datos['cat'] ?? '';
    $precio    = $datos['precio'] ?? 0;
    $imagen    = $datos['img'] ?? '';
    $tallas    = $datos['tallas'] ?? '';
    $badge     = $datos['badge'] ?? '';
    $estado    = $datos['estado'] ?? 'activo';

    if (isset($datos['id'])) {
        // Editar producto existente
        $sql = "UPDATE productos
                SET nombre = ?, categoria = ?, precio = ?, imagen = ?, tallas = ?, badge = ?, estado = ?
                WHERE id = ?";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([$nombre, $categoria, $precio, $imagen, $tallas, $badge, $estado, $datos['id']]);

        echo json_encode(['status' => 'success', 'message' => 'Producto actualizado']);
    } else {
        // Crear producto nuevo
        $sql = "INSERT INTO productos (nombre, categoria, precio, imagen, tallas, badge, estado)
                VALUES (?, ?, ?, ?, ?, ?, ?)";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([$nombre, $categoria, $precio, $imagen, $tallas, $badge, $estado]);

        echo json_encode(['status' => 'success', 'message' => 'Producto creado']);
    }

} elseif ($metodo === 'DELETE') {
    $id = $_GET['id'] ?? null;

    if ($id) {
        $stmt = $pdo->prepare("DELETE FROM productos WHERE id = ?");
        $stmt->execute([$id]);
        echo json_encode(['status' => 'success', 'message' => 'Producto eliminado']);
    } else {
        echo json_encode(['status' => 'error', 'message' => 'No se recibió el ID del producto']);
    }
}