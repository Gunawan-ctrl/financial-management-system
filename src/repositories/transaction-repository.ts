import type { FilterQuery, UpdateQuery } from "mongoose";
import transactionModel from "../models/transaction-model.ts";
import categoryRepository from "./category-repository.ts";
import type { TransactionRecord } from "../types/domain.ts";

const create = async (data: TransactionRecord): Promise<TransactionRecord> => {
  return await transactionModel.create(data);
};

const getAll = async (): Promise<TransactionRecord[]> => {
  return await transactionModel.aggregate([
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
      $project: {
        // untuk transaction, kita ingin menghilangkan field _id, __v, createdAt, updatedAt
        _id: 0,
        __v: 0,
        createdAt: 0,
        updatedAt: 0,
        // untuk category, kita ingin menghilangkan field _id, __v, createdAt, updatedAt
        "category._id": 0,
        "category.__v": 0,
        "category.createdAt": 0,
        "category.updatedAt": 0,
      },
    },
  ])
};

const getById = async (id: FilterQuery<TransactionRecord>): Promise<TransactionRecord | null> => {
  const data = await transactionModel.aggregate([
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
      $project: {
        // untuk transaction, kita ingin menghilangkan field _id, __v, createdAt, updatedAt
        _id: 0,
        __v: 0,
        createdAt: 0,
        updatedAt: 0,
        // untuk category, kita ingin menghilangkan field _id, __v, createdAt, updatedAt
        "category._id": 0,
        "category.__v": 0,
        "category.createdAt": 0,
        "category.updatedAt": 0,
      },
    },
  ]);
  return data[0] || null;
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