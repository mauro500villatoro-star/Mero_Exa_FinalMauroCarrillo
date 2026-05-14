import { DataTypes }
from "sequelize";

import { sequelize }
from "../../database";

export const Project =
sequelize.define("projects", {

  id: {

    type: DataTypes.INTEGER,

    primaryKey: true,

    autoIncrement: true

  },

  nombre: {

    type: DataTypes.STRING,

    allowNull: false

  },

  descripcion: {

    type: DataTypes.STRING

  }

}, {

  timestamps: true

});