const bedrock = require('bedrock-protocol')

function startBot() {

  const client = bedrock.createClient({
    host: "michaellovesmen.bedrock.minekeep.gg",
    port: 19132,
    username: "AFK_Bot"
  })

  client.on('join', () => {
    console.log("Bot joined server")
  })

  client.on('disconnect', () => {
    console.log("Disconnected, restarting bot...")
    setTimeout(startBot, 5000)
  })

}

startBot()
