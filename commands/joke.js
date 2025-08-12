const { SlashCommandBuilder } = require('discord.js');

const jokes = [
  'Why don’t scientists trust atoms? Because they make up everything!',
  'Why did the scarecrow win an award? Because he was outstanding in his field!',
  'What do you call fake spaghetti? An impasta!',
  'Why did the bicycle fall over? Because it was two-tired!',
];

module.exports = {
  data: new SlashCommandBuilder()
    .setName('joke')
    .setDescription('Tells a random joke'),
  async execute(interaction) {
    const joke = jokes[Math.floor(Math.random() * jokes.length)];
    await interaction.reply(joke);
  },
};
