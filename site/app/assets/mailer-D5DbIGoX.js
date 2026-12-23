var e=`"""Sends email through the library's mail relay, an outside service with an HTTP API."""
import os

import requests

MAIL_API_KEY = os.environ.get("MAIL_API_KEY", "")
FROM_ADDRESS = os.environ.get("MAIL_FROM", "desk@toolshed.example")


def send(to: str, subject: str, body: str) -> None:
    res = requests.post(
        "https://mail-relay.example.com/v1/messages",
        headers={"Authorization": f"Bearer {MAIL_API_KEY}"},
        json={"from": FROM_ADDRESS, "to": to, "subject": subject, "text": body},
        timeout=10,
    )
    res.raise_for_status()
`;export{e as default};