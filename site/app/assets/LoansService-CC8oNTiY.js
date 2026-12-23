var e=`package org.toolshed.loans;

import io.grpc.Status;
import io.grpc.stub.StreamObserver;
import java.time.Clock;
import java.time.LocalDate;
import net.devh.boot.grpc.client.inject.GrpcClient;
import net.devh.boot.grpc.server.service.GrpcService;
import org.springframework.beans.factory.annotation.Value;
import org.toolshed.fees.grpc.FeesGrpc;
import org.toolshed.fees.grpc.LateFeeRequest;
import org.toolshed.loans.grpc.BorrowRequest;
import org.toolshed.loans.grpc.ListLoansRequest;
import org.toolshed.loans.grpc.LoanList;
import org.toolshed.loans.grpc.LoansGrpc;
import org.toolshed.loans.grpc.ReturnRequest;

/** Lends tools: checks the member may borrow, holds the tool, records the loan, works out late fees. */
@GrpcService
public class LoansService extends LoansGrpc.LoansImplBase {
    private final MemberRepository members;
    private final LoanRepository loans;
    private final CatalogClient catalog;
    private final LoanEvents events;
    private final Clock clock;
    private final int maxLoans;

    @GrpcClient("fees")
    private FeesGrpc.FeesBlockingStub fees;

    public LoansService(MemberRepository members, LoanRepository loans, CatalogClient catalog, LoanEvents events, Clock clock,
            @Value("\${toolshed.max-loans-per-member}") int maxLoans) {
        this.members = members;
        this.loans = loans;
        this.catalog = catalog;
        this.events = events;
        this.clock = clock;
        this.maxLoans = maxLoans;
    }

    @Override
    public void borrow(BorrowRequest req, StreamObserver<org.toolshed.loans.grpc.Loan> out) {
        Member member = members.findById(req.getMemberId()).orElse(null);
        if (member == null || member.suspended) {
            out.onError(Status.PERMISSION_DENIED.withDescription("not a member in good standing").asRuntimeException());
            return;
        }
        if (loans.findByMemberIdAndReturnedOnIsNull(member.id).size() >= maxLoans) {
            out.onError(Status.FAILED_PRECONDITION.withDescription("bring a tool back first").asRuntimeException());
            return;
        }
        LocalDate today = LocalDate.now(clock);
        int days = req.getDays() > 0 ? req.getDays() : 7;
        CatalogClient.Hold hold;
        try {
            hold = catalog.hold(req.getToolId(), member.id);
        } catch (CatalogClient.NotAvailable e) {
            out.onError(Status.FAILED_PRECONDITION.withDescription("tool is not on the shelf").asRuntimeException());
            return;
        }
        Loan loan = loans.save(Loan.open(member.id, hold.toolId(), hold.category(), today.plusDays(days)));
        events.borrowed(loan, member);
        out.onNext(toProto(loan));
        out.onCompleted();
    }

    @Override
    public void returnTool(ReturnRequest req, StreamObserver<org.toolshed.loans.grpc.Loan> out) {
        Loan loan = loans.findById(req.getLoanId()).orElse(null);
        if (loan == null || loan.returnedOn != null) {
            out.onError(Status.NOT_FOUND.withDescription("no open loan with that id").asRuntimeException());
            return;
        }
        LocalDate today = LocalDate.now(clock);
        long fee = 0;
        if (loan.isLate(today)) {
            var quote = fees.quoteLateFee(LateFeeRequest.newBuilder()
                    .setToolCategory(loan.toolCategory)
                    .setDueOn(loan.dueOn.toString())
                    .setReturnedOn(today.toString())
                    .build());
            fee = quote.getAmountCents();
        }
        loan.close(today, fee);
        loans.save(loan);
        catalog.release(loan.toolId);
        events.returned(loan, members.getReferenceById(loan.memberId));
        out.onNext(toProto(loan));
        out.onCompleted();
    }

    @Override
    public void listLoans(ListLoansRequest req, StreamObserver<LoanList> out) {
        var list = LoanList.newBuilder();
        for (Loan loan : loans.findByMemberIdOrderByDueOnDesc(req.getMemberId())) list.addLoans(toProto(loan));
        out.onNext(list.build());
        out.onCompleted();
    }

    private static org.toolshed.loans.grpc.Loan toProto(Loan loan) {
        return org.toolshed.loans.grpc.Loan.newBuilder()
                .setId(loan.id)
                .setMemberId(loan.memberId)
                .setToolId(loan.toolId)
                .setDueOn(loan.dueOn.toString())
                .setReturnedOn(loan.returnedOn == null ? "" : loan.returnedOn.toString())
                .setLateFeeCents(loan.lateFeeCents)
                .build();
    }
}
`;export{e as default};