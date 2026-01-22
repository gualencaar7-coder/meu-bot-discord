const { Client, GatewayIntentBits, Partials } = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessageReactions,
    GatewayIntentBits.GuildMessages
  ],
  partials: [Partials.Message, Partials.Channel, Partials.Reaction]
});

const LOG_CHANNEL_ID = "1463726595301703847";

client.once("ready", () => {
  console.log(`✅ Bot ligado como ${client.user.tag}`);
});

client.on("messageReactionAdd", async (reaction, user) => {
  if (user.bot) return;

  if (reaction.partial) await reaction.fetch();

  const logChannel = reaction.message.guild.channels.cache.get(LOG_CHANNEL_ID);
  if (!logChannel) return;

  logChannel.send(
    `🟢 **VOTO ADICIONADO**
👤 Usuário: ${user.tag}
🎯 Emoji: ${reaction.emoji.name}
📝 Mensagem: ${reaction.message.url}`
  );
});

client.on("messageReactionRemove", async (reaction, user) => {
  if (user.bot) return;

  if (reaction.partial) await reaction.fetch();

  const logChannel = reaction.message.guild.channels.cache.get(LOG_CHANNEL_ID);
  if (!logChannel) return;

  logChannel.send(
    `🔴 **VOTO REMOVIDO**
👤 Usuário: ${user.tag}
🎯 Emoji: ${reaction.emoji.name}
📝 Mensagem: ${reaction.message.url}`
  );
});

client.login(process.env.TOKEN);

