var e=`package org.toolshed.loans;\r
\r
import com.fasterxml.jackson.core.JsonProcessingException;\r
import com.fasterxml.jackson.databind.ObjectMapper;\r
import java.util.Map;\r
import org.springframework.kafka.core.KafkaTemplate;\r
import org.springframework.stereotype.Component;\r
\r
/** Tells the rest of the library that a tool went out or came back (the notify worker emails the member). */\r
@Component\r
public class LoanEvents {\r
    static final String TOPIC = "loan-events";\r
\r
    private final KafkaTemplate<String, String> kafkaTemplate;\r
    private final ObjectMapper json = new ObjectMapper();\r
\r
    public LoanEvents(KafkaTemplate<String, String> kafkaTemplate) {\r
        this.kafkaTemplate = kafkaTemplate;\r
    }\r
\r
    public void borrowed(Loan loan, Member member) {\r
        publish(loan, member, "borrowed");\r
    }\r
\r
    public void returned(Loan loan, Member member) {\r
        publish(loan, member, "returned");\r
    }\r
\r
    private void publish(Loan loan, Member member, String type) {\r
        var event = Map.of(\r
                "type", type,\r
                "loanId", loan.id,\r
                "toolId", loan.toolId,\r
                "email", member.email,\r
                "dueOn", loan.dueOn.toString(),\r
                "lateFeeCents", loan.lateFeeCents);\r
        try {\r
            kafkaTemplate.send(TOPIC, loan.id, json.writeValueAsString(event));\r
        } catch (JsonProcessingException e) {\r
            throw new IllegalStateException(e);\r
        }\r
    }\r
}\r
`;export{e as default};