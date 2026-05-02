import { apiClient } from "./apiClient";

export type TransactionStatus = "pending" | "success" | "failed";

export type TransactionPaymentMethod = "mobipaid" | "manual" | "cash";

export type Transaction = {
  _id: string;
  user: {
    _id: string;
    name: string;
    email?: string;
  };
  booking: string;
  amount: number;
  paymentMethod: TransactionPaymentMethod;
  status: TransactionStatus;
  transactionId?: string;
  proofImage?: string;
  createdAt: string;
  updatedAt: string;
};

export type CreateMobiPaidPaymentPayload = {
  bookingId: string;
};

export type CreateMobiPaidPaymentResponse = {
  paymentUrl: string;
  qrCodeLink?: string;
  transactionId: string;
};

export type RecordPaymentPayload = {
  bookingId: string;
  amount: number;
  paymentMethod: TransactionPaymentMethod;
  transactionId?: string;
  proofImage?: string;
};

export const createMobiPaidPayment = async (
  payload: CreateMobiPaidPaymentPayload
) => {
  const res = await apiClient.post<CreateMobiPaidPaymentResponse>(
    "/payments/create-intent",
    payload
  );
  return res.data;
};

export const recordPayment = async (payload: RecordPaymentPayload) => {
  const res = await apiClient.post<Transaction>("/payments/record", payload);
  return res.data;
};

export const fetchTransactions = async () => {
  const res = await apiClient.get<Transaction[]>("/payments");
  return res.data;
};

export const updateTransactionStatus = async (
  id: string,
  status: TransactionStatus
) => {
  const res = await apiClient.put<Transaction>(`/payments/${id}/status`, {
    status,
  });
  return res.data;
};

