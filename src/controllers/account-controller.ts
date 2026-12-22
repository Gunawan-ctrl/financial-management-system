import type { Request, Response, NextFunction } from "express";
import { v4 as uuidv4 } from "uuid";
import requestResponse from "../utils/response.ts";
import accountService from "../services/account-service.ts";
import type { AccountRecord } from "../types/account.ts";
import type { IdParams } from "../types/common.ts";

type AccountBody = Partial<AccountRecord>;

const create = async (req: Request<unknown, unknown, AccountBody>, res: Response, next: NextFunction) => {
  req.body.id = uuidv4();
  try {
    await accountService.create(req.body as AccountRecord);
    res.status(201).json(requestResponse.created());
  } catch (error) {
    next(error);
  }
};

const getAll = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const type = _req.query.type as string;
    const data = await accountService.getAll({ type });
    res.json(requestResponse.successWithData(data));
  } catch (error) {
    next(error);
  }
};

const getById = async (req: Request<IdParams>, res: Response, next: NextFunction) => {
  try {
    const data = await accountService.getById({ id: req.params.id });
    res.json(requestResponse.successWithData(data));
  } catch (error) {
    next(error);
  }
};

const updateOne = async (req: Request<IdParams, unknown, AccountBody>, res: Response, next: NextFunction) => {
  try {
    await accountService.updateOne({ id: req.params.id }, req.body);
    res.json(requestResponse.success("Data berhasil diperbarui"));
  } catch (error) {
    next(error);
  }
};

const deleteOne = async (req: Request<IdParams>, res: Response, next: NextFunction) => {
  try {
    await accountService.deleteOne({ id: req.params.id });
    res.json(requestResponse.success("Data berhasil dihapus"));
  } catch (error) {
    next(error);
  }
};

export default {
  create,
  getAll,
  getById,
  updateOne,
  deleteOne,
};