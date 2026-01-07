'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkUpdate('Users',
      {
        gender: "1",
        address: "Hải Phòng"
      },
      {},
    );
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Users', {
      gender: null,
      address: null
    }, {});
  }
};
