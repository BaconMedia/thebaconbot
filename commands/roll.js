const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('roll')
    .setDescription('Roll a dice from 1 to 100'),
  async execute(interaction) {
    const roll = Math.floor(Math.random() * 100) + 1;
    await interaction.reply(`🎲 You rolled: **${roll}**`);
  },
};
