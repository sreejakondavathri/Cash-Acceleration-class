import { contracts, cashKicks } from "../mocks/cashAccelerationMock";
import type { Contract, CashKick } from "../types/cashAcceleration.types";

export default class CashAccelerationService {
  static getContracts(): Promise<Contract[]> {
    return new Promise((resolve) => {
      setTimeout(() => resolve(contracts), 1000);
    });
    // throw new Error("API Error");
  }

  static getCashKicks(): Promise<CashKick[]> {
    return new Promise((resolve) => {
      setTimeout(() => resolve(cashKicks), 1000);
    });
  }
}