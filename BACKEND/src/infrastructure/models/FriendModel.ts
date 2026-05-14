import { DataTypes, Model } from "sequelize";
import { sequelize } from "../../database";

class Friend extends Model {}

Friend.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    name: {
      type: DataTypes.STRING
    },
    gender: {
      type: DataTypes.STRING
    }
  },
  {
    sequelize,
    modelName: "Friend",
    tableName: "my_friends",
    timestamps: false
  }
);

export default Friend;