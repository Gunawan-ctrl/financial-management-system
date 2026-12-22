import type { FilterQuery, UpdateQuery } from "mongoose";
import accountModel from "../models/account-model.ts";
import type { AccountRecord } from "../types/account.ts";

const create = async (data: AccountRecord): Promise<AccountRecord> => {
  return await accountModel.create(data);
};

const getAll = async (): Promise<AccountRecord[]> => {
  return await accountModel.find({}, { _id: 0, __v: 0 }).lean().exec();
};

const getById = async (id: FilterQuery<AccountRecord>): Promise<AccountRecord | null> => {
  return await accountModel.findOne(id, { _id: 0, __v: 0 }).lean().exec();
};

const updateOne = async (id: FilterQuery<AccountRecord>, body: UpdateQuery<AccountRecord>) => {
  return await accountModel.updateOne(id, body, { new: true, runValidators: true }).exec();
};

const deleteOne = async (id: FilterQuery<AccountRecord>) => {
  return await accountModel.deleteOne(id).exec();
};

export default {
  getAll,
  getById,
  create,
  updateOne,
  deleteOne,
};