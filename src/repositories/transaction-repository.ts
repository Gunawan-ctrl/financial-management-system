import type { FilterQuery, UpdateQuery } from "mongoose";
import transactionModel from "../models/transaction-model.ts";
import categoryRepository from "./category-repository.ts";
import type { TransactionRecord } from "../types/domain.ts";

const create = async (data: TransactionRecord): Promise<TransactionRecord> => {
  return await transactionModel.create(data);
};

const getAll = async (): Promise<TransactionRecord[]> => {
  const transactions = await transactionModel.find({}, { _id: 0, __v: 0 }).lean().exec();
  const categories = await categoryRepository.getAll();

  return transactions.map((transaction) => {
    const category = categories.find((cat) => cat.id === transaction.categoryId);
    return {
      ...transaction,
      category,
    };
  });
};

const getById = async (id: FilterQuery<TransactionRecord>): Promise<TransactionRecord | null> => {
  return await transactionModel.findOne(id, { _id: 0, __v: 0 }).lean().exec();
};

const updateOne = async (id: FilterQuery<TransactionRecord>, body: UpdateQuery<TransactionRecord>) => {
  return await transactionModel.updateOne(id, body, { new: true }).exec();
};

const deleteOne = async (id: FilterQuery<TransactionRecord>) => {
  return await transactionModel.deleteOne(id).exec();
};

export default {
  getAll,
  getById,
  create,
  updateOne,
  deleteOne,
};