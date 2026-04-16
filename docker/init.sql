CREATE TABLE research_papers (
                                 id SERIAL PRIMARY KEY,
                                 title VARCHAR(255),
                                 content TEXT,
                                 author VARCHAR(100),
                                 is_private BOOLEAN DEFAULT false
);

CREATE TABLE users (
                       id SERIAL PRIMARY KEY,
                       username VARCHAR(50),
                       password VARCHAR(100)
);

INSERT INTO research_papers (title, content, author, is_private) VALUES
                                                                     ('Вступ до DDoS', 'Текст про атаки...', 'Андрій', false),
                                                                     ('Секрети SQLi', 'Приватна інформація...', 'Admin', true);

INSERT INTO users (username, password) VALUES
                                           ('admin', 'admin_secret_2026'),
                                           ('student', 'kpi_password');