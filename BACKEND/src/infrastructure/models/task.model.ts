import { DataTypes }
from "sequelize";

import { sequelize }
from "../../database";

import { Project }
from "./project.model";

export const Task =
sequelize.define("tasks", {

  id: {

    type: DataTypes.INTEGER,

    primaryKey: true,

    autoIncrement: true

  },

  titulo: {

    type: DataTypes.STRING,

    allowNull: false

  },

  descripcion: {

    type: DataTypes.STRING

  },

  estado: {

    type: DataTypes.STRING

  },

  projectId: {

    type: DataTypes.INTEGER

  }

}, {

  timestamps: true

});

Project.hasMany(Task, {

  foreignKey: "projectId"

});

Task.belongsTo(Project, {

  foreignKey: "projectId"

});