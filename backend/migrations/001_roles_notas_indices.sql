USE cafe_aroma;
SET SQL_SAFE_UPDATES = 0;

-- Usuarios: activar/desactivar cuentas + fecha de alta
ALTER TABLE usuario ADD COLUMN Activo TINYINT(1) NOT NULL DEFAULT 1;
ALTER TABLE usuario ADD COLUMN FechaCreacion DATETIME NULL DEFAULT CURRENT_TIMESTAMP;
UPDATE usuario SET Rol = LOWER(TRIM(Rol));            -- 'admin' | 'trabajador' | 'cliente'

-- Todos los usuarios necesitan ficha de cliente (para pedidos y teléfono)
INSERT INTO cliente (Nombre, Telefono, Usuario_ID)
SELECT u.Nombre, '', u.id FROM usuario u
LEFT JOIN cliente c ON c.Usuario_ID = u.id WHERE c.id IS NULL;

-- Productos: descripción + fotos con ruta relativa (sirve en cualquier dominio)
ALTER TABLE producto ADD COLUMN Descripcion VARCHAR(255) NULL;
UPDATE producto SET Foto = REPLACE(Foto, 'http://127.0.0.1:8000', '')
 WHERE Foto LIKE 'http://127.0.0.1:8000%';

-- Pedidos: notas generales y por línea (personalización del producto)
ALTER TABLE pedido ADD COLUMN Notas VARCHAR(500) NULL;
ALTER TABLE detalle_pedido ADD COLUMN Notas VARCHAR(255) NULL;

-- Rendimiento y consistencia
CREATE INDEX idx_pedido_estado_fecha ON pedido (Estado, Fecha);
CREATE INDEX idx_pedido_cliente ON pedido (Cliente_ID);
CREATE INDEX idx_producto_categoria ON producto (Categoria);
CREATE UNIQUE INDEX uq_pedido_numpedido ON pedido (NumPedido);

SET SQL_SAFE_UPDATES = 1;

-- Crear un trabajador de prueba a partir de un usuario existente:
-- UPDATE usuario SET Rol = 'trabajador' WHERE Correo = 'barista@correo.com';