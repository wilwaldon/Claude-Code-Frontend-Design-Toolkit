## Project context

Design decisions belong to the project, so read them before making new ones.

1. Look for existing decisions in this order: `DESIGN.md` or `.designkit/context.md` at the project root, then token sources (CSS custom properties, theme or framework config), then existing components and pages. What already exists wins over any default in this skill. Depart from it only when the user asks, and say that you did.
2. Detect the stack from the project files before writing code, and write in that stack. Never add a framework, library or font the project does not already use without asking.
3. When there is no record and the work is larger than a single fix, offer to save decisions in `.designkit/context.md` under these headings: Product and audience, Direction, Type, Color, Space and layout, Motion, Components, Decisions log. Ask before creating the file. Add to it; leave other sections as they are.
4. Without file access, keep the same headings in a "Design context" block in the reply so the user can paste it into the next conversation.
5. Never invent facts about the product, audience, brand or content. Ask one short question when the answer would change the design. Otherwise state the assumption in one line and continue.
6. This skill works alone. It needs no network access, account, API key or other skill.
