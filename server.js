import Fastify from 'fastify'
import pkg from 'pg'

const { Pool } = pkg

const servidor = Fastify()

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'sistema_chamados',
  password: 'senai',
  port: 5432
})

servidor.get('/', async () => {
  return 'API funcionando'
})

servidor.post('/usuarios', async (request, reply) => {
  const { nome, email, senha } = request.body

  const result = await pool.query(
    'INSERT INTO usuarios (nome, email, senha) VALUES ($1, $2, $3) RETURNING *',
    [nome, email, senha]
  )

  return result.rows[0]
})

servidor.post('/login', async (request, reply) => {
  const { email, senha } = request.body

  const result = await pool.query(
    'SELECT * FROM usuarios WHERE email = $1 AND senha = $2',
    [email, senha]
  )

  if (result.rows.length === 0) {
    return reply.status(401).send({ mensagem: 'Email ou senha inválidos' })
  }

  return { mensagem: 'Login realizado com sucesso', usuario: result.rows[0] }
})

servidor.post('/chamados', async (request, reply) => {
  const { titulo, descricao, responsavel } = request.body

  const result = await pool.query(
    'INSERT INTO chamados (titulo, descricao, responsavel) VALUES ($1, $2, $3) RETURNING *',
    [titulo, descricao, responsavel]
  )

  return result.rows[0]
})

servidor.get('/chamados', async (request, reply) => {
  const { responsavel } = request.query

  if (responsavel) {
    const result = await pool.query(
      'SELECT * FROM chamados WHERE responsavel = $1',
      [responsavel]
    )
    return result.rows
  }

  const result = await pool.query('SELECT * FROM chamados')
  return result.rows
})

servidor.get('/chamados/:id', async (request, reply) => {
  const { id } = request.params

  const result = await pool.query(
    'SELECT * FROM chamados WHERE id = $1',
    [id]
  )

  return result.rows[0]
})

servidor.put('/chamados/:id', async (request, reply) => {
  const { id } = request.params
  const { titulo, descricao, responsavel } = request.body

  const result = await pool.query(
    'UPDATE chamados SET titulo=$1, descricao=$2, responsavel=$3 WHERE id=$4 RETURNING *',
    [titulo, descricao, responsavel, id]
  )

  return result.rows[0]
})

servidor.delete('/chamados/:id', async (request, reply) => {
  const { id } = request.params

  await pool.query(
    'DELETE FROM chamados WHERE id=$1',
    [id]
  )

  return { mensagem: 'Deletado com sucesso' }
})

servidor.listen({ port: 3000 })