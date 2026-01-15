-- Создание таблицы магазинов
CREATE TABLE IF NOT EXISTS shops (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    address TEXT NOT NULL,
    district VARCHAR(100),
    phone VARCHAR(20),
    email VARCHAR(100),
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    rating DECIMAL(3, 2) DEFAULT 0.00,
    reviews_count INTEGER DEFAULT 0,
    working_hours VARCHAR(50),
    delivery_available BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Создание таблицы категорий товаров
CREATE TABLE IF NOT EXISTS categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    slug VARCHAR(100) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Создание таблицы товаров
CREATE TABLE IF NOT EXISTS products (
    id SERIAL PRIMARY KEY,
    shop_id INTEGER REFERENCES shops(id),
    category_id INTEGER REFERENCES categories(id),
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    stock INTEGER DEFAULT 0,
    image_url TEXT,
    assembly_time INTEGER DEFAULT 15,
    is_available BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Создание таблицы заказов
CREATE TABLE IF NOT EXISTS orders (
    id SERIAL PRIMARY KEY,
    shop_id INTEGER REFERENCES shops(id),
    customer_name VARCHAR(255) NOT NULL,
    customer_phone VARCHAR(20) NOT NULL,
    customer_email VARCHAR(100),
    delivery_address TEXT,
    delivery_method VARCHAR(20) DEFAULT 'delivery',
    status VARCHAR(50) DEFAULT 'new',
    total_amount DECIMAL(10, 2) NOT NULL,
    payment_status VARCHAR(50) DEFAULT 'pending',
    payment_id VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Создание таблицы товаров в заказе
CREATE TABLE IF NOT EXISTS order_items (
    id SERIAL PRIMARY KEY,
    order_id INTEGER REFERENCES orders(id),
    product_id INTEGER REFERENCES products(id),
    product_name VARCHAR(255) NOT NULL,
    quantity INTEGER NOT NULL DEFAULT 1,
    price DECIMAL(10, 2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Индексы для быстрого поиска
CREATE INDEX IF NOT EXISTS idx_shops_location ON shops(latitude, longitude);
CREATE INDEX IF NOT EXISTS idx_products_shop ON products(shop_id);
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category_id);
CREATE INDEX IF NOT EXISTS idx_orders_shop ON orders(shop_id);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_order_items_order ON order_items(order_id);

-- Вставка тестовых категорий
INSERT INTO categories (name, slug) VALUES
('Розы', 'roses'),
('Тюльпаны', 'tulips'),
('Лилии', 'lilies'),
('Пионы', 'peonies'),
('Букеты', 'bouquets'),
('Композиции', 'compositions')
ON CONFLICT (slug) DO NOTHING;

-- Вставка тестовых магазинов в Москве
INSERT INTO shops (name, address, district, phone, email, latitude, longitude, rating, reviews_count, working_hours) VALUES
('Цветочная лавка', 'ул. Ленина, 45', 'Центральный', '+7 (495) 123-45-67', 'shop1@flowers.ru', 55.751244, 37.618423, 4.9, 342, '9:00-21:00'),
('Флора Арт', 'пр. Мира, 12', 'Северный', '+7 (495) 234-56-78', 'shop2@flowers.ru', 55.779899, 37.631278, 4.7, 198, '10:00-20:00'),
('Розовый сад', 'ул. Тверская, 89', 'Центральный', '+7 (495) 345-67-89', 'shop3@flowers.ru', 55.764931, 37.605553, 4.8, 276, '8:00-22:00'),
('Букетная мастерская', 'ул. Арбат, 23', 'Центральный', '+7 (495) 456-78-90', 'shop4@flowers.ru', 55.752023, 37.593241, 4.6, 156, '9:00-21:00'),
('Сад цветов', 'Ленинский пр., 78', 'Южный', '+7 (495) 567-89-01', 'shop5@flowers.ru', 55.697722, 37.558889, 4.5, 89, '10:00-19:00')
ON CONFLICT DO NOTHING;

-- Вставка тестовых товаров
INSERT INTO products (shop_id, category_id, name, description, price, stock, image_url, assembly_time) VALUES
(1, 1, 'Розовый закат', 'Элегантный букет из розовых роз с эвкалиптом', 3500, 12, 'https://cdn.poehali.dev/projects/a1417085-134c-4b39-8e31-3898ec1d6922/files/53e0d009-adcb-4c43-8da7-97ed32819676.jpg', 15),
(1, 2, 'Весенняя радость', 'Яркие тюльпаны различных оттенков', 2800, 8, 'https://cdn.poehali.dev/projects/a1417085-134c-4b39-8e31-3898ec1d6922/files/6f88a2e2-c79c-454e-8986-321a051c749b.jpg', 10),
(1, 3, 'Королевская лилия', 'Роскошные белые лилии с зеленью', 4200, 5, 'https://cdn.poehali.dev/projects/a1417085-134c-4b39-8e31-3898ec1d6922/files/fe39652f-151b-434c-a3d7-f65a402344de.jpg', 20),
(2, 5, 'Нежность', 'Пастельная композиция из пионов и роз', 5500, 6, 'https://cdn.poehali.dev/projects/a1417085-134c-4b39-8e31-3898ec1d6922/files/53e0d009-adcb-4c43-8da7-97ed32819676.jpg', 25),
(2, 1, 'Классика', 'Красные розы в элегантной упаковке', 3200, 15, 'https://cdn.poehali.dev/projects/a1417085-134c-4b39-8e31-3898ec1d6922/files/6f88a2e2-c79c-454e-8986-321a051c749b.jpg', 15),
(3, 4, 'Пионовый рай', 'Пышные розовые пионы', 6800, 4, 'https://cdn.poehali.dev/projects/a1417085-134c-4b39-8e31-3898ec1d6922/files/fe39652f-151b-434c-a3d7-f65a402344de.jpg', 30)
ON CONFLICT DO NOTHING;
