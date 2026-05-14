import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { authRepository } from "../../../infrastructure/repositories/authRepository";

const SECRET_KEY = process.env.JWT_SECRET || "clave_super_secreta";

export const authService = {

  async register(data: any) {
    const { nombre, apellido, usuario, correo, password } = data;

    // Sequelize devuelve objeto o null
    const exists = await authRepository.findUserByUsuarioOrCorreo(usuario, correo);

    if (exists) {
      throw new Error("El usuario ya existe");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const nuevoUsuario = await authRepository.createUser({
      nombre,
      apellido,
      usuario,
      correo,
      password: hashedPassword
    });

    // obtener id desde Sequelize
    const usuarioId = nuevoUsuario.getDataValue("id");

    await authRepository.createPerfil(usuarioId);

    return {
      message: "Registro exitoso"
    };
  },

  async login(usuario: string, password: string) {
    const user = await authRepository.findUserByUsuario(usuario);

    // Sequelize devuelve null si no existe
    if (!user) {
      throw new Error("Credenciales inválidas");
    }

    const validPassword = await bcrypt.compare(
      password,
      user.getDataValue("password")
    );

    if (!validPassword) {
      throw new Error("Credenciales inválidas");
    }

    const payload = {
      id: user.getDataValue("id"),
      usuario: user.getDataValue("usuario"),
      correo: user.getDataValue("correo")
    };

    const token = jwt.sign(payload, SECRET_KEY, {
      expiresIn: "1h"
    });

    return {
      token,
      user
    };
  },

  async cambiarPassword(usuarioId: number, nuevaPassword: string) {
    const historial = await authRepository.getHistorial(usuarioId);

    for (const row of historial) {
      const esIgual = await bcrypt.compare(
        nuevaPassword,
        row.password
      );

      if (esIgual) {
        throw new Error("No puedes usar una contraseña anterior");
      }
    }

    const hashed = await bcrypt.hash(nuevaPassword, 10);

    await authRepository.updatePassword(usuarioId, hashed);
    await authRepository.saveHistorial(usuarioId, hashed);

    return {
      message: "Contraseña actualizada correctamente"
    };
  }

};