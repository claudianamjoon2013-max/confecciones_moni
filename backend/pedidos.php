<?php
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

require 'conexion.php';

$metodo = $_SERVER['REQUEST_METHOD'];
$accion = $_GET['action'] ?? '';

// ============================================================
// CREAR NUEVO PEDIDO
// ============================================================
if ($metodo === 'POST' && $accion === 'crear') {
    $datos = json_decode(file_get_contents('php://input'), true);
    
    if (!$datos) {
        echo json_encode(['status' => 'error', 'message' => 'Datos inválidos']);
        exit;
    }
    
    try {
        $stmt = $pdo->prepare("
            INSERT INTO pedidos (cliente, telefono, direccion, productos, metodo_pago, total, estado, fecha_pedido)
            VALUES (?, ?, ?, ?, ?, ?, ?, NOW())
        ");
        
        $stmt->execute([
            $datos['cliente'] ?? '',
            $datos['tel'] ?? '',
            $datos['direccion'] ?? '',
            $datos['productos'] ?? '',
            $datos['metodo_pago'] ?? '',
            $datos['total'] ?? 0,
            $datos['estado'] ?? 'nuevo'
        ]);
        
        $idPedido = $pdo->lastInsertId();
        
        echo json_encode([
            'status' => 'success',
            'message' => 'Pedido creado correctamente',
            'id' => $idPedido
        ]);
    } catch (PDOException $e) {
        echo json_encode([
            'status' => 'error',
            'message' => 'Error al crear el pedido: ' . $e->getMessage()
        ]);
    }
}

// ============================================================
// LISTAR PEDIDOS
// ============================================================
elseif ($metodo === 'GET' && $accion === 'listar') {
    try {
        $consulta = $pdo->query("SELECT id, cliente, telefono, productos, total, estado, fecha_pedido
                                 FROM pedidos
                                 ORDER BY fecha_pedido DESC");
        $pedidos = $consulta->fetchAll(PDO::FETCH_ASSOC);
        echo json_encode($pedidos);
    } catch (PDOException $e) {
        echo json_encode(['status' => 'error', 'message' => $e->getMessage()]);
    }
}

// ============================================================
// ACTUALIZAR ESTADO DEL PEDIDO
// ============================================================
elseif ($metodo === 'POST' && $accion === 'actualizar') {
    $datos = json_decode(file_get_contents('php://input'), true);
    $id     = $datos['id'] ?? null;
    $estado = $datos['estado'] ?? 'nuevo';
    
    if ($id) {
        try {
            $stmt = $pdo->prepare("UPDATE pedidos SET estado = ? WHERE id = ?");
            $stmt->execute([$estado, $id]);
            echo json_encode(['status' => 'success', 'message' => 'Estado del pedido actualizado']);
        } catch (PDOException $e) {
            echo json_encode(['status' => 'error', 'message' => $e->getMessage()]);
        }
    } else {
        echo json_encode(['status' => 'error', 'message' => 'No se recibió el ID del pedido']);
    }
}

// ============================================================
// ACCIÓN NO VÁLIDA
// ============================================================
else {
    echo json_encode(['status' => 'error', 'message' => 'Acción no válida']);
}