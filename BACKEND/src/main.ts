import app from "./app";
import { sequelize }
from "./database";

sequelize.authenticate()
.then(() => {

  console.log(
    "Conectado con Sequelize"
  );

  app.listen(3000, () => {

    console.log(
      "Servidor en puerto 3000"
    );

  });

})
.catch((error) => {

  console.log(error);

});