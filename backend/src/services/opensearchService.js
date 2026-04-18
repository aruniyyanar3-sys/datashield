const { Client } = require("@opensearch-project/opensearch")

const client = new Client({
  node: "https://localhost:9200",
  auth: {
    username: "admin",
    password: "Arun09122001@@"
  },
  ssl: {
    rejectUnauthorized: false
  }
})

let lastTimestamp = null

async function fetchLogs() {

  try {

    let query = {
      match_all: {}
    }

    if (lastTimestamp) {
      query = {
        range: {
          "@timestamp": {
            gt: lastTimestamp
          }
        }
      }
    }

    const response = await client.search({
      index: "datashield-logs",
      size: 100,
      body: {
        query: query,
        sort: [
          {
            "@timestamp": {
              order: "asc"
            }
          }
        ]
      }
    })

    const logs = response.body.hits.hits

    if (logs.length > 0) {
      lastTimestamp = logs[logs.length - 1]._source["@timestamp"]
    }

    return logs

  } catch (error) {

    console.error("OpenSearch fetch error:", error.message)
    return []

  }

}

module.exports = fetchLogs