CREATE TABLE IF NOT EXISTS product (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    code VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    image VARCHAR(255),
    category VARCHAR(255),
    price DECIMAL(10,2),
    quantity INT DEFAULT 0,
    internal_reference VARCHAR(255),
    shell_id BIGINT,
    inventory_status VARCHAR(20) CHECK (inventory_status IN ('INSTOCK', 'LOWSTOCK', 'OUTOFSTOCK')),
    rating DECIMAL(2,1) CHECK (rating >= 0 AND rating <= 5),
    created_at BIGINT NOT NULL,
    updated_at BIGINT NOT NULL
);
