const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('kick')
    .setDescription('Kick a member from the server')
    .addUserOption(option =>
      option.setName('target')
        .setDescription('The member to kick')
        .setRequired(true)
    )
    .addStringOption(option =>
      option.setName('reason')
        .setDescription('Reason for the kick')
        .setRequired(false)
    ),
  async execute(interaction) {
    if (!interaction.member.permissions.has('KickMembers'))
      return interaction.reply({ content: 'You do not have permission to kick members.', ephemeral: true });

    const member = interaction.guild.members.cache.get(interaction.options.getUser('target').id);

    if (!member) return interaction.reply('User not found in this server.');

    if (!member.kickable) return interaction.reply('I cannot kick this user.');

    const reason = interaction.options.getString('reason') || 'No reason provided';

    try {
      await member.kick(reason);
      await interaction.reply(`${member.user.tag} was kicked. Reason: ${reason}`);
    } catch (error) {
      await interaction.reply('Failed to kick member.');
    }
  },
};
