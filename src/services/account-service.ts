import type { FilterQuery, UpdateQuery } from "mongoose";
import accountRepository from "../repositories/account-repository.ts";
import type { AccountRecord, AccountFilter } from "../types/account.ts";

const create = async (data: AccountRecord): Promise<AccountRecord> => {
  if (!data.name) {
    throw { status: 400, message: "Nama akun wajib diisi" };
  }
  if (!data.type) {
    throw { status: 400, message: "Tipe akun wajib diisi" };
  }
  const validateUniqueName = await accountRepository.getById({ name: data.name });
  if (validateUniqueName) {
    throw { status: 400, message: "Nama akun sudah ada" };
  }
  return await accountRepository.create(data);
};

const getAll = async (req: AccountFilter): Promise<AccountRecord[]> => {
  // const type = req.type;
  // if (!type) {
  //   throw { status: 400, message: "Tipe akun wajib diisi" };
  // }
  const data = await accountRepository.getAll();
  
  if (!data.length) {
    throw { status: 404, message: "Tidak ada akun yang ditemukan" };
  }
  return data;
};

const getById = async (id: FilterQuery<AccountRecord>): Promise<AccountRecord | null> => {
  return await accountRepository.getById(id);
};

const updateOne = async (id: FilterQuery<AccountRecord>, body: UpdateQuery<AccountRecord>) => {
  const data = await accountRepository.updateOne(id, body);
  if (data.matchedCount === 0) {
    throw { status: 404, message: "Akun tidak ditemukan" };
  }
  return data;
};

const deleteOne = async (id: FilterQuery<AccountRecord>) => {
  const data = await accountRepository.deleteOne(id);
  if (data.deletedCount === 0) {
    throw { status: 404, message: "Akun tidak ditemukan" };
  }
  return data;
};

export default {
  getAll,
  getById,
  create,
  updateOne,
  deleteOne,
};