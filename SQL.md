# 📚 Conceitos Fundamentais de Banco de Dados

## 1. Conceitos Básicos
- **Banco de Dados (DB):** Conjunto de dados estruturados.
- **Tabela:** Estrutura que organiza dados em linhas e colunas.
- **Colunas e Linhas:** Colunas definem o tipo de dado; linhas são registros.

## 2. Comandos Básicos (DML)
- `SELECT`: Consultar dados.
- `INSERT INTO`: Inserir dados em uma tabela.
- `UPDATE`: Atualizar dados existentes.
- `DELETE`: Excluir dados.

## 3. Comandos de Definição de Dados (DDL)
- `CREATE TABLE`: Criar uma tabela.
- `ALTER TABLE`: Modificar a estrutura de uma tabela.
- `DROP TABLE`: Excluir uma tabela.

## 4. Funções e Operadores
- **Funções de agregação:** `COUNT()`, `SUM()`, `AVG()`, `MIN()`, `MAX()`
- **Operadores:** `AND`, `OR`, `NOT`, `IN`, `BETWEEN`, `LIKE`, `IS NULL`
- **Funções diversas:** `CONCAT()`, `NOW()`, `ROUND()`, `UPPER()`

## 5. Filtros e Ordenação
- `WHERE`: Filtra resultados.
- `ORDER BY`: Ordena resultados.
- `LIMIT`: Limita o número de resultados.

## 6. Joins
- `INNER JOIN`: Combina registros com correspondência.
- `LEFT JOIN`: Inclui todos os registros da tabela da esquerda.
- `RIGHT JOIN`: Inclui todos os registros da tabela da direita.
- `FULL JOIN`: Inclui registros de ambas as tabelas, com ou sem correspondência.

## 7. Subconsultas (Subqueries)
- **Em `SELECT`:** Retorna valor em uma consulta.
- **Em `WHERE`:** Filtra com base em subconsulta.
- **Em `FROM`:** Cria uma tabela temporária.

## 8. Índices (Indexes)
- **Criação:** Acelera consultas.
- **Tipos:** Índice único, primário, composto.
- **Prós e contras:** Melhora leitura, pode afetar escrita.

## 9. Normalização
- **1NF:** Elimina dados duplicados.
- **2NF:** Elimina dependências parciais.
- **3NF:** Elimina dependências transitivas.

## 10. Transações e Concorrência
- **ACID:** Atomicidade, Consistência, Isolamento, Durabilidade.
- `COMMIT`: Confirma transação.
- `ROLLBACK`: Desfaz transação.
- **LOCKS:** Controle de acesso simultâneo.

## 11. Views (Vistas)
- `VIEW`: Tabelas virtuais criadas por consultas.
- **Benefícios:** Gerenciamento e segurança de dados.

## 12. Stored Procedures e Triggers
- **Stored Procedures:** Conjunto de comandos SQL armazenados.
- **Triggers:** Ações automáticas em eventos (inserção, atualização, exclusão).

## 13. Consultas Avançadas
- **CTEs:** Subconsultas temporárias (`WITH`).
- **Window Functions:** Operam sobre janelas de dados (`ROW_NUMBER()`, `RANK()`).
- `UNION` / `UNION ALL`: Combina resultados de consultas.

## 14. Performance e Tuning
- `EXPLAIN`: Analisa plano de execução.
- **Índices:** Avaliação para melhorar performance.
- **Otimização:** Reescrita de consultas.

## 15. Backup e Recuperação
- **Backup:** Cópias de segurança.
- **Restaurar:** Recuperação de dados.

``` python
print("hello")
```