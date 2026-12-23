var e=`"""Emails members when a tool goes out and when it comes back, from the loans service's events."""
import json
import logging
import os

from kafka import KafkaConsumer

import mailer

TOPIC = "loan-events"
log = logging.getLogger("notify")


def describe(event: dict) -> tuple[str, str]:
    if event["type"] == "borrowed":
        return "Your tool is ready", f"Please bring it back by {event['dueOn']}. Loan {event['loanId']}."
    fee = event.get("lateFeeCents", 0)
    owed = f" A late fee of {fee / 100:.2f} is due at the front desk." if fee else ""
    return "Thanks for bringing it back", f"Loan {event['loanId']} is closed.{owed}"


def main() -> None:
    consumer = KafkaConsumer(
        TOPIC,
        bootstrap_servers=os.environ.get("KAFKA_BOOTSTRAP", "kafka:9092"),
        group_id="notify",
        value_deserializer=lambda b: json.loads(b.decode("utf-8")),
    )
    for message in consumer:
        event = message.value
        subject, body = describe(event)
        try:
            mailer.send(event["email"], subject, body)
        except Exception:  # a failed email must not stop the others
            log.exception("could not email loan %s", event.get("loanId"))


if __name__ == "__main__":
    logging.basicConfig(level=logging.INFO)
    main()
`;export{e as default};