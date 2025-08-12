const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('ban')
    .setDescription('Ban a member from the server')
    .addUserOption(option =>
      option.setName('target')
        .setDescription('The member to ban')
        .setRequired(true)
    )
    .addStringOption(option =>
      option.setName('reason')
        .setDescription('Reason for the ban')
        .setRequired(false)
    ),
  async execute(interaction) {
    if (!interaction.member.permissions.has('BanMembers'))
      return interaction.reply({ content: 'You do not have permission to ban members.', ephemeral: true });

    const member = interaction.guild.members.cache.get(interaction.options.getUser('target').id);

    if (!member) return interaction.reply('User not found in this server.');

    if (!member.bannable) return interaction.reply('I cannot ban this user.');

    const reason = interaction.options.getString('reason') || 'No reason provided';

    try {
      await member.ban({ reason });
      await interaction.reply(`${member.user.tag} was banned. Reason: ${reason}`);
    } catch (error) {
      await interaction.reply('Failed to ban member.');
    }
  },
};
