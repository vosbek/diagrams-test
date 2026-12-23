var e=`package org.toolshed.loans;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.time.LocalDate;
import java.util.UUID;

/** One tool lent to one member, from the day it left the shelf until it came back. */
@Entity
@Table(name = "loans")
class Loan {
    @Id
    String id;
    String memberId;
    String toolId;
    String toolCategory;
    LocalDate dueOn;
    LocalDate returnedOn;
    long lateFeeCents;

    protected Loan() {}

    static Loan open(String memberId, String toolId, String toolCategory, LocalDate dueOn) {
        Loan loan = new Loan();
        loan.id = UUID.randomUUID().toString();
        loan.memberId = memberId;
        loan.toolId = toolId;
        loan.toolCategory = toolCategory;
        loan.dueOn = dueOn;
        return loan;
    }

    boolean isLate(LocalDate on) {
        return on.isAfter(dueOn);
    }

    void close(LocalDate on, long feeCents) {
        returnedOn = on;
        lateFeeCents = feeCents;
    }
}
`;export{e as default};