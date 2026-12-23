var e=`package main

import (
	"context"
	"os"
	"strconv"
	"time"

	"google.golang.org/grpc/codes"
	"google.golang.org/grpc/status"

	"toolshed/fees/feespb"
)

// rules are the committee's late-fee rates, in cents per day, by tool category.
type rules struct {
	perDay    map[string]int64
	fallback  int64
	graceDays int
	maxCents  int64
}

func rulesFromEnv() rules {
	return rules{
		perDay:    map[string]int64{"power-tools": 200, "garden": 100, "hand-tools": 50},
		fallback:  100,
		graceDays: atoiOr(os.Getenv("FEE_GRACE_DAYS"), 1),
		maxCents:  int64(atoiOr(os.Getenv("FEE_CAP_CENTS"), 3000)),
	}
}

type server struct {
	feespb.UnimplementedFeesServer
	rules rules
}

// QuoteLateFee charges each day past the due date, after a grace period, up to a cap.
func (s *server) QuoteLateFee(_ context.Context, req *feespb.LateFeeRequest) (*feespb.LateFee, error) {
	due, err := time.Parse(time.DateOnly, req.GetDueOn())
	if err != nil {
		return nil, status.Errorf(codes.InvalidArgument, "due_on: %v", err)
	}
	back, err := time.Parse(time.DateOnly, req.GetReturnedOn())
	if err != nil {
		return nil, status.Errorf(codes.InvalidArgument, "returned_on: %v", err)
	}
	late := int(back.Sub(due).Hours()/24) - s.rules.graceDays
	if late <= 0 {
		return &feespb.LateFee{}, nil
	}
	rate, ok := s.rules.perDay[req.GetToolCategory()]
	if !ok {
		rate = s.rules.fallback
	}
	amount := int64(late) * rate
	capped := amount > s.rules.maxCents
	if capped {
		amount = s.rules.maxCents
	}
	return &feespb.LateFee{DaysLate: int32(late), AmountCents: amount, Capped: capped}, nil
}

func atoiOr(s string, fallback int) int {
	if n, err := strconv.Atoi(s); err == nil {
		return n
	}
	return fallback
}
`;export{e as default};