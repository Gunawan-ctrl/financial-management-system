import type { FilterQuery, UpdateQuery, PipelineStage } from "mongoose";
import transactionModel from "../models/transaction-model.ts";
import type { TransactionRecord } from "../types/transaction.ts";

const create = async (data: TransactionRecord): Promise<TransactionRecord> => {
  return await transactionModel.create(data);
};

const getAll = async (): Promise<TransactionRecord[]> => {
  return await transactionModel.aggregate([
    ...transactionDetailPipeline({}),
  ])
};

const getById = async (id: FilterQuery<TransactionRecord>): Promise<TransactionRecord | null> => {
  const data = await transactionModel.aggregate([
    {
      $match: id,
    },
    ...transactionDetailPipeline(id),
  ]);
  return data[0] || null;
};

const updateOne = async (id: FilterQuery<TransactionRecord>, body: UpdateQuery<TransactionRecord>) => {
  return await transactionModel.updateOne(id, body, { new: true }).exec();
};

const deleteOne = async (id: FilterQuery<TransactionRecord>) => {
  return await transactionModel.deleteOne(id).exec();
};


const transactionDetailPipeline = (id: FilterQuery<TransactionRecord>): PipelineStage[] => [
  {
    $match: id,
  },
  {
    $lookup: {
      from: "categories",
      localField: "categoryId",
      foreignField: "id",
      as: "category",
    },
  },
  {
    $unwind: {
      path: "$category",
      preserveNullAndEmptyArrays: true,
    },
  },
  {
    $lookup: {
      from: "accounts",
      localField: "accountId",
      foreignField: "id",
      as: "account",
    },
  },
  {
    $unwind: {
      path: "$account",
      preserveNullAndEmptyArrays: true,
    },
  },
  {
    $project: {
      _id: 0,
      __v: 0,
      createdAt: 0,
      updatedAt: 0,
      "category._id": 0,
      "category.__v": 0,
      "category.createdAt": 0,
      "category.updatedAt": 0,
      "account._id": 0,
      "account.__v": 0,
      "account.createdAt": 0,
      "account.updatedAt": 0,
    },
  },
];

export default {
  getAll,
  getById,
  create,
  updateOne,
  deleteOne,
  transactionDetailPipeline,
};