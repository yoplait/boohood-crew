# Inspiration
BooHood brings neighbours together for Halloween. People asked for the same help at Christmas, Easter and every birthday on the street, and planning a shared table for 30 people is a job for a crew.
# What it does
A native Kiro Crew app: one form, then six agents plan the celebration (menu, allergen awareness, timeline, volunteers, shopping list, budget, invitation). Deterministic rules decide allergen statuses; the AI can only raise a warning.
# How we built it / challenges / what we learned
Spec-first with Kiro: requirements, design, tasks, steering and hooks. Validated on the real Kiro Crew 0.14.1 gateway. Challenges: tool approvals that a page cannot give, AI ingredient names that do not match a price table, and a rounding bug found by a property test. Lesson: keep safety and money deterministic and let the agents do the creative work. Full text: [Devpost-Submission.md](Devpost-Submission.md).
# What's next
Publish to the Crew App Registry, save plans to app storage, and share a plan back to a BooHood community.
