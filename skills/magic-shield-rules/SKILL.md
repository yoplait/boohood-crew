---
name: magic-shield-rules
description: Rules the BooHood Magic Shield uses to classify dishes against declared allergens, with precedence and wording.
triggers: [allergen, allergens, allergy, allergies, gluten, nuts, magic shield, dietary]
always: false
---

# Magic Shield rules

Magic Shield gives dietary awareness. It does not certify food safety.

## Allergens

Use the 14 allergens that EU Regulation 1169/2011 requires on labels, with these ids:
gluten, crustaceans, eggs, fish, peanuts, soy, milk, tree_nuts, celery, mustard, sesame, sulphites, lupin, molluscs.

## Statuses, in order of severity

| Status | When | Wording |
|---|---|---|
| DECLARED_CONFLICT | An ingredient contains a declared allergen, or the source states it. | "Contains tree nuts (walnuts)." |
| POSSIBLE_CONFLICT | An ingredient commonly may contain a declared allergen: traces, oats for gluten, chocolate for nuts. | "May contain gluten (store-bought stock)." |
| INFORMATION_MISSING | The source gave no allergen information, there is no ingredient list, or a processed product's label must be read. | "Check the label of: ready-made pastry." |
| NO_DECLARED_CONFLICT | None of the above for the declared allergens. | "No declared allergen found in the listed ingredients." |

Pick the most severe status that applies.

## Hard rules

1. The deterministic check in the app runs first. An AI review may keep or raise a status. It may never lower or clear one, so a DECLARED_CONFLICT always stays.
2. A free-from claim ("gluten-free flour") removes the "contains" match for that allergen but not the "may contain" check. Labels still need reading.
3. Never use the words "safe", "allergen-free" or "certified" for a dish.
4. Every status is written in words next to its icon. Colour is never the only signal.
5. Add the disclaimer to every report:
   "BooHood Event Crew provides dietary awareness based on declared ingredients and AI-assisted suggestions. It does not certify food safety. Ingredients, product labels and possible cross-contamination must be independently verified."
