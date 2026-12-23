var e=`package org.toolshed.loans;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

interface LoanRepository extends JpaRepository<Loan, String> {
    List<Loan> findByMemberIdAndReturnedOnIsNull(String memberId);
    List<Loan> findByMemberIdOrderByDueOnDesc(String memberId);
}
`;export{e as default};