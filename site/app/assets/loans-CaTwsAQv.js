var e=`// The loans service lends tools over gRPC (proto/loans.proto).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as grpc from '@grpc/grpc-js';
import * as protoLoader from '@grpc/proto-loader';

const LOANS_ADDR = process.env.LOANS_ADDR ?? 'loans:9090';
const here = path.dirname(fileURLToPath(import.meta.url));

const definition = protoLoader.loadSync(path.join(here, '../proto/loans.proto'), { keepCase: false, longs: Number, defaults: true });
const pkg = grpc.loadPackageDefinition(definition) as any;
const loans = new pkg.toolshed.loans.Loans(LOANS_ADDR, grpc.credentials.createInsecure());

export interface Loan {
  id: string;
  memberId: string;
  toolId: string;
  dueOn: string;
  returnedOn: string;
  lateFeeCents: number;
}

const call = <T>(fn: (cb: (err: grpc.ServiceError | null, out: T) => void) => void) =>
  new Promise<T>((resolve, reject) => fn((err, out) => (err ? reject(err) : resolve(out))));

export function borrowTool(memberId: string, toolId: string, days = 7): Promise<Loan> {
  return call<Loan>((cb) => loans.borrow({ memberId, toolId, days }, cb));
}

export function returnTool(loanId: string): Promise<Loan> {
  return call<Loan>((cb) => loans.returnTool({ loanId }, cb));
}

export async function loansOf(memberId: string): Promise<Loan[]> {
  const list = await call<{ loans: Loan[] }>((cb) => loans.listLoans({ memberId }, cb));
  return list.loans;
}
`;export{e as default};