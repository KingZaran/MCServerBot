const bedrock = require('bedrock-protocol')

const client = bedrock.createClient({
  host: 'YOUR_SERVER_IP',
  port: 19132,
  username: 'AFK_Bot'
})

client.on('join', () => {
  console.log('Bot joined the server!')
})

client.on('disconnect', () => {
  console.log('Bot disconnected, reconnecting...')
  setTimeout(startBot, 5000)
})

function startBot() {
  bedrock.createClient({
    host: 'michaellovesmen.bedrock.minekeep.gg',
    port: 19132,
    username: 'AFK_Bot'
  })
}

startBot()
