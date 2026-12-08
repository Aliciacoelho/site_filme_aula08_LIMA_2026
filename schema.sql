


DROP DATABASE IF EXISTS db_geekstore;

CREATE DATABASE db_geekstore;

USE db_geekstore;

CREATE TABLE filmes (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    categoria VARCHAR(50) NOT NULL,
    descricao TEXT NOT NULL,
    estudio VARCHAR(100) NOT NULL,
    duracao INT NOT NULL,
    imagem_url TEXT NOT NULL,
    data_lancamento DATE,
    classificacao VARCHAR(10) NOT NULL,
    data_cadastro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


INSERT INTO filmes
(nome, categoria, descricao, estudio, duracao, imagem_url, data_lancamento, classificacao)
VALUES
(
    'O Poderoso Chefão',
    'Drama',
    'A história da família Corleone, uma das famílias mais poderosas da máfia italiana nos Estados Unidos.',
    'Paramount Pictures',
    175,
    'https://play-lh.googleusercontent.com/ooMpCgZK3ftSd8b5z8pob30iilVw2sUf6V9DQoWPRd4UlvWhT-PJIJMgJEojH3WjTXt4srbfzUuEYu72J-Q',
    '1972-03-24',
    '16 anos'
),
(
    'De Volta para o Futuro',
    'Ficção científica',
    'Marty McFly viaja acidentalmente para o passado em uma máquina do tempo construída por seu amigo Doc Brown.',
    'Universal Pictures',
    116,
    'https://br.web.img3.acsta.net/medias/nmedia/18/90/95/62/20122008.jpg',
    '1985-07-03',
    'Livre'
),
(
    'Titanic',
    'Romance',
    'Dois jovens de classes sociais diferentes se apaixonam durante a viagem do famoso navio Titanic.',
    '20th Century Fox',
    194,
    'https://upload.wikimedia.org/wikipedia/pt/7/74/Titanic_3D.jpg?utm_source=pt.wikipedia.org&utm_campaign=index&utm_content=original',
    '1997-12-19',
    '12 anos'
),
(
    'Jurassic Park',
    'Aventura',
    'Um parque com dinossauros recriados por engenharia genética se transforma em um cenário de sobrevivência.',
    'Universal Pictures',
    127,
    'https://m.media-amazon.com/images/I/81AGqBcpYOL._AC_UF894,1000_QL80_.jpg',
    '1993-06-11',
    '10 anos'
);

SELECT * FROM filmes;