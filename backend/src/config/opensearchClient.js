const { Client } = require('@opensearch-project/opensearch')

const client = new Client({
  node: 'https://localhost:9200',
  auth: {
    username: 'admin',
    password: 'Arun09122001@@'
  },
  ssl: {
    rejectUnauthorized: false
  }
})

module.exports = client