# ADR-0001: External actions require human confirmation

Status: accepted. Recorded retroactively on 2026-12-11.

## Context
Free text may ask for messages to be sent or data to be deleted.

## Decision
The model only extracts and labels tasks. A task with external intent is
flagged and the interface asks the user to confirm. Nothing is executed.

## Consequences
A wrong extraction cannot cause an external side effect.
