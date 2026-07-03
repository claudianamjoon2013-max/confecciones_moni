-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 02-07-2026 a las 00:15:58
-- Versión del servidor: 10.4.32-MariaDB
-- Versión de PHP: 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `confecciones_moni`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `detalle_pedidos`
--

CREATE TABLE `detalle_pedidos` (
  `id` int(11) NOT NULL,
  `pedido_id` int(11) DEFAULT NULL,
  `producto_id` int(11) DEFAULT NULL,
  `cantidad` int(11) NOT NULL,
  `precio_unitario` decimal(10,2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `pedidos`
--

CREATE TABLE `pedidos` (
  `id` int(11) NOT NULL,
  `usuario_id` int(11) DEFAULT NULL,
  `cliente` varchar(150) NOT NULL,
  `telefono` varchar(30) NOT NULL,
  `direccion` varchar(255) DEFAULT NULL,
  `productos` text NOT NULL,
  `metodo_pago` varchar(40) DEFAULT 'contraentrega',
  `total` decimal(10,2) NOT NULL,
  `estado` varchar(30) DEFAULT 'pendiente',
  `fecha_pedido` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `pedidos`
--

INSERT INTO `pedidos` (`id`, `usuario_id`, `cliente`, `telefono`, `direccion`, `productos`, `metodo_pago`, `total`, `estado`, `fecha_pedido`) VALUES
(1, NULL, 'claudia', '3217732634', 'crr11 cale 54 inter 121, medellin', 'Blusa Satín Elegance (Negro · Talla M) x1, Blusa Satín Elegance (Champagne · Talla M) x1', 'contraentrega', 136000.00, 'nuevo', '2026-07-01 22:13:45');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `productos`
--

CREATE TABLE `productos` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `descripcion` text DEFAULT NULL,
  `precio` decimal(10,2) NOT NULL,
  `tallas` varchar(50) DEFAULT NULL,
  `categoria` varchar(30) NOT NULL,
  `imagen_url` varchar(255) DEFAULT NULL,
  `stock` int(11) DEFAULT 0,
  `badge` varchar(20) DEFAULT '',
  `imagen` varchar(255) DEFAULT NULL,
  `estado` enum('activo','inactivo') DEFAULT 'activo',
  `fecha_registro` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `productos`
--

INSERT INTO `productos` (`id`, `nombre`, `descripcion`, `precio`, `tallas`, `categoria`, `imagen_url`, `stock`, `badge`, `imagen`, `estado`, `fecha_registro`) VALUES
(1, 'Pijama Satín', NULL, 30000.00, 'S, M, L, XL', 'mujer', NULL, 0, 'Nuevo', '../multimedia/satin.jpg', 'activo', '2026-06-21 01:30:30'),
(2, 'Pijama Algodón', NULL, 30000.00, 'S, M, L, XL', 'mujer', NULL, 0, '', '../multimedia/vestido_pijama1.webp', 'activo', '2026-06-21 01:30:30'),
(3, 'Top Brasier', NULL, 18000.00, 'S, M, L, XL', 'mujer', NULL, 0, '', '../multimedia/top_brasier.jpg', 'activo', '2026-06-21 01:30:30'),
(4, 'Cachetero', NULL, 8000.00, 'S, M, L, XL', 'mujer', NULL, 0, '', '../multimedia/cachetero.webp', 'activo', '2026-06-21 01:30:30'),
(5, 'Bikini Femenino', NULL, 10000.00, 'S, M, L, XL', 'mujer', NULL, 0, 'Popular', '../multimedia/bikini_femenino.webp', 'activo', '2026-06-21 01:30:30'),
(6, 'Blusa Básica', NULL, 25000.00, 'S, M, L, XL', 'mujer', NULL, 0, '', '../multimedia/blusa_basica.webp', 'activo', '2026-06-21 01:30:30'),
(7, 'Camisa Hombre', NULL, 45000.00, 'S, M, L, XL, XXL', 'hombre', NULL, 0, 'Popular', '../multimedia/camisa_hombre.webp', 'activo', '2026-06-21 01:30:30'),
(8, 'Boxer Hombre', NULL, 12000.00, 'S, M, L, XL, XXL', 'hombre', NULL, 0, '', '../multimedia/boxer_hombre1.webp', 'activo', '2026-06-21 01:30:30'),
(9, 'Ciclista', NULL, 20000.00, 'S, M, L, XL, XXL', 'hombre', NULL, 0, '', '../multimedia/ciclista_femenino.webp', 'activo', '2026-06-21 01:30:30'),
(10, 'Boxer Niña', NULL, 8000.00, '2, 4, 6, 8, 10, 12', 'niña', NULL, 0, '', '../multimedia/boxer_niña.webp', 'activo', '2026-06-21 01:30:30'),
(11, 'Cachetero Niña', NULL, 7000.00, '2, 4, 6, 8, 10, 12', 'niña', NULL, 0, '', '../multimedia/cachetero_niña.webp', 'activo', '2026-06-21 01:30:30'),
(12, 'Boxer Niño', NULL, 8000.00, '2, 4, 6, 8, 10, 12', 'niño', NULL, 0, '', '../multimedia/boxer_niño1.webp', 'activo', '2026-06-21 01:30:30'),
(13, 'Camisa Niño', NULL, 30000.00, '2, 4, 6, 8, 10, 12', 'niño', NULL, 0, '', '../multimedia/camisa_niño1.webp', 'activo', '2026-06-21 01:30:30');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `usuarios`
--

CREATE TABLE `usuarios` (
  `id` int(11) NOT NULL,
  `nombre_completo` varchar(150) NOT NULL,
  `usuario_correo` varchar(100) NOT NULL,
  `contrasena` varchar(255) NOT NULL,
  `foto_perfil` varchar(255) DEFAULT NULL,
  `rol` varchar(20) DEFAULT 'cliente',
  `fecha_registro` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `usuarios`
--

INSERT INTO `usuarios` (`id`, `nombre_completo`, `usuario_correo`, `contrasena`, `foto_perfil`, `rol`, `fecha_registro`) VALUES
(1, 'Administrador', 'admin@confeccionesmoni.com', '$2y$10$Cui8LNANtcB5H2GrTDMvHuqPSO8jVEvu91rgc.g6UC1mPjnnn3P7e', 'https://img.icons8.com/color/96/administrator-male.png', 'admin', '2026-06-20 23:40:33');

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `detalle_pedidos`
--
ALTER TABLE `detalle_pedidos`
  ADD PRIMARY KEY (`id`),
  ADD KEY `pedido_id` (`pedido_id`),
  ADD KEY `producto_id` (`producto_id`);

--
-- Indices de la tabla `pedidos`
--
ALTER TABLE `pedidos`
  ADD PRIMARY KEY (`id`),
  ADD KEY `usuario_id` (`usuario_id`);

--
-- Indices de la tabla `productos`
--
ALTER TABLE `productos`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `usuario_correo` (`usuario_correo`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `detalle_pedidos`
--
ALTER TABLE `detalle_pedidos`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `pedidos`
--
ALTER TABLE `pedidos`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT de la tabla `productos`
--
ALTER TABLE `productos`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=14;

--
-- AUTO_INCREMENT de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `detalle_pedidos`
--
ALTER TABLE `detalle_pedidos`
  ADD CONSTRAINT `detalle_pedidos_ibfk_1` FOREIGN KEY (`pedido_id`) REFERENCES `pedidos` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `detalle_pedidos_ibfk_2` FOREIGN KEY (`producto_id`) REFERENCES `productos` (`id`);

--
-- Filtros para la tabla `pedidos`
--
ALTER TABLE `pedidos`
  ADD CONSTRAINT `pedidos_ibfk_1` FOREIGN KEY (`usuario_id`) REFERENCES `usuarios` (`id`) ON DELETE SET NULL;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
