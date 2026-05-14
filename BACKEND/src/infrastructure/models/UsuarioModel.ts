import { DataTypes, Model } from "sequelize";
import { sequelize } from "../../database";

class Usuario extends Model {}

Usuario.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },

    nombre: {
      type: DataTypes.STRING,
      allowNull: true
    },

    apellido: {
      type: DataTypes.STRING,
      allowNull: true
    },

    usuario: {
      type: DataTypes.STRING,
      allowNull: true
    },

    correo: {
      type: DataTypes.STRING,
      allowNull: true
    },

    password: {
      type: DataTypes.STRING,
      allowNull: true
    }
  },
  {
    sequelize,
    modelName: "Usuario",
    tableName: "Usuarios",
    timestamps: false
  }
);

export default Usuario;