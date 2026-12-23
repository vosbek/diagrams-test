var e=`syntax = "proto3";

package toolshed.loans;

option go_package = "toolshed/proto/loans";
option java_package = "org.toolshed.loans.grpc";
option java_multiple_files = true;

// Lending: a member borrows a tool from the library and brings it back.
service Loans {
  rpc Borrow(BorrowRequest) returns (Loan);
  rpc ReturnTool(ReturnRequest) returns (Loan);
  rpc ListLoans(ListLoansRequest) returns (LoanList);
}

message BorrowRequest {
  string member_id = 1;
  string tool_id = 2;
  int32 days = 3;
}

message ReturnRequest {
  string loan_id = 1;
}

message ListLoansRequest {
  string member_id = 1;
}

message Loan {
  string id = 1;
  string member_id = 2;
  string tool_id = 3;
  string due_on = 4;
  string returned_on = 5;
  int64 late_fee_cents = 6;
}

message LoanList {
  repeated Loan loans = 1;
}
`;export{e as default};