

USE negocio_db;

-- ========== USUARIOS DE PRUEBA ==========
INSERT INTO usuarios (nombre, usuario, password, rol) VALUES
('Nacho Marquez', 'admin', 'admin123', 'admin'),
('Virginia', 'vendedor', '123456', 'vendedor'),
('Lopez', 'cajero', '123456', 'cajero');

-- ========== PRODUCTOS DE PRUEBA ==========
INSERT INTO productos (nombre, descripcion, precio, stock) VALUES
('Coca Cola 2L', 'Gaseosa Coca Cola 2 Litros', 350.00, 50),
('Leche La Serenísima 1L', 'Leche entera La Serenísima', 280.00, 30),
('Pan Lactal Bimbo', 'Pan de molde grande', 420.00, 25),
('Arroz Gallo Oro 1kg', 'Arroz blanco tipo 1', 480.00, 40),
('Fideos Matarazzo 500g', 'Fideos secos tallarines', 320.00, 60),
('Aceite Cocinero 900ml', 'Aceite de girasol', 890.00, 35),
('Azúcar Ledesma 1kg', 'Azúcar blanca refinada', 520.00, 45),
('Café Nescafé 170g', 'Café instantáneo', 1450.00, 20),
('Yerba Playadito 1kg', 'Yerba mate con palo', 680.00, 55),
('Dulce de Leche La Paulina 400g', 'Dulce de leche repostero', 590.00, 30);
('Queso Cremoso La Paulina 200g', 'Queso cremoso en barra', 750.00, 25),
('Manteca Sancor 200g', 'Manteca sin sal', 480.00, 40),
('Jabón en Polvo Ala 800g', 'Detergente en polvo', 650.00, 50),
('Shampoo Sedal 400ml', 'Shampoo para todo tipo de cabello', 720.00, 30),
('Papel Higiénico Higienol x4', 'Papel higiénico x4 rollos', 300.00, 60);