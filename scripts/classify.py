"""Labels a support ticket by calling the Anthropic API directly.

Sample code for a test fixture: it is never run, and the key comes from the environment.
"""

import os

import anthropic

client = anthropic.Anthropic(api_key=os.environ["ANTHROPIC_API_KEY"])


def classify(ticket: str) -> str:
    message = client.messages.create(
        model="claude-haiku-4-5",
        max_tokens=16,
        messages=[{"role": "user", "content": f"Label this ticket as billing, bug or other: {ticket}"}],
    )
    return message.content[0].text
