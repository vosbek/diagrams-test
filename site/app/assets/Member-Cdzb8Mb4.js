var e=`package org.toolshed.loans;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

/** A library member: who may borrow, and where their emails go. Members sign up at the front desk. */
@Entity
@Table(name = "members")
class Member {
    @Id
    String id;
    String email;
    boolean suspended;
}
`;export{e as default};