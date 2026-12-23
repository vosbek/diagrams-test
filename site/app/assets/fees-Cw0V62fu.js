var e=`syntax = "proto3";

package toolshed.fees;

option go_package = "toolshed/fees/feespb";
option java_package = "org.toolshed.fees.grpc";
option java_multiple_files = true;

// Late fees: what a member owes for bringing a tool back after its due date.
service Fees {
  rpc QuoteLateFee(LateFeeRequest) returns (LateFee);
}

message LateFeeRequest {
  string tool_category = 1;
  string due_on = 2;
  string returned_on = 3;
}

message LateFee {
  int32 days_late = 1;
  int64 amount_cents = 2;
  bool capped = 3;
}
`;export{e as default};