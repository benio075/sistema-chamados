CREATE DATABASE sistema_chamados;

\c sistema_chamados;

CREATE TABLE usuarios (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    senha VARCHAR(255) NOT NULL,
    ativo Boolean DEFAULT true,
    data_criacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);

CREATE TABLE chamados (
    id SERIAL PRIMARY KEY,
    titulo VARCHAR(255) NOT NULL,
    descricao TEXT NOT NULL,
    responsavel VARCHAR(255) NOT NULL,
    data_criacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    foreign KEY (usuarios, id) references usuarios (id) on delete cascade
);