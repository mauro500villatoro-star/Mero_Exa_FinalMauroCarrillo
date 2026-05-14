import { friendRepository } from "../../../infrastructure/repositories/friendRepository";

export const friendService = {

  obtener: () => friendRepository.obtener(),

  actualizar: (id: number, name: string) =>
    friendRepository.actualizar(id, name)

};