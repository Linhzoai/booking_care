'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.addColumn('Users', 'positionId', {
      type: Sequelize.STRING,
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.removeColumn('Users', 'image');
    await queryInterface.removeColumn('Users', 'roleId');
    await queryInterface.removeColumn('Users', 'roleId');
    await queryInterface.removeColumn('Users', 'phoneNumber');
    await queryInterface.removeColumn('Users', 'positionId');
    await queryInterface.addColumn('Users', 'keyRole', {
      type: Sequelize.STRING,
    });
    await queryInterface.addColumn('Users', 'typeRole', {
      type: Sequelize.STRING,
    });
  }
};
