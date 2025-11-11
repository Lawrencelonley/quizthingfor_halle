# Pizza Quiz App - Design Guidelines

## Design Approach
**System:** Custom minimal design inspired by early web apps (2015-2018 era) - intentionally straightforward to avoid "AI-polished" appearance. Think Google Forms meets Khan Academy's early interface.

**Core Principle:** Functional simplicity. Slightly imperfect spacing and casual layout choices that feel hand-coded rather than systematically designed.

---

## Typography
- **Primary Font:** System fonts only (`-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`)
- **Hierarchy:**
  - Quiz title: 28px, bold
  - Question text: 20px, regular
  - Answer options: 16px, regular
  - Feedback/score: 14px, regular
  - Fine print: 12px

---

## Layout System
**Spacing:** Use inconsistent but reasonable spacing (mix of 12px, 16px, 20px, 24px) - avoid perfect 8px grid
**Container:** Single-column centered layout, max-width: 600px, padding: 20px
**Vertical rhythm:** Relaxed spacing between elements (not overly tight or mathematical)

---

## Component Library

### Quiz Container
- Simple white background card with light gray border (1px solid #ddd)
- Subtle shadow: `0 2px 8px rgba(0,0,0,0.1)`
- Rounded corners: 8px
- Padding: 32px

### Question Display
- Question number in parentheses before question text
- Clear text hierarchy without over-styling
- Progress indicator: "Question 3 of 10" in muted text

### Answer Options
- Radio buttons or clickable cards with light border
- Cards: White background, 1px border #ccc, 12px padding
- Hover state: Light gray background (#f5f5f5)
- Selected state: Border changes to #666, background to #f9f9f9

### Buttons
- Primary (Next/Submit): Medium blue (#4A90E2), white text, 12px padding, rounded 4px
- Secondary (Restart): Light gray (#e0e0e0), dark text
- No fancy effects - simple flat design with slight hover darkening

### Feedback Section
- Correct: Green background (#d4edda), green text (#155724), border #c3e6cb
- Incorrect: Red background (#f8d7da), red text (#721c24), border #f5c6cb
- Show correct answer below in regular text

### Score Display
- Simple text summary: "You got 7 out of 10 correct!"
- Percentage below in slightly larger text
- No animated counters or charts

---

## Color Palette
- Background: #f8f9fa (light gray)
- Card/Container: #ffffff
- Borders: #dddddd, #cccccc
- Text: #333333 (primary), #666666 (secondary), #999999 (muted)
- Primary action: #4A90E2 (blue)
- Success: #28a745
- Error: #dc3545

---

## Images
**No images needed** - This is a text-based quiz app. Focus on clean typography and clear information hierarchy.

---

## Question Types Layout
1. **Multiple Choice:** Vertical list of 4 options as clickable cards
2. **Ingredient Matching:** Two-column layout showing dish name and ingredient checkboxes
3. **Flavor Identification:** Dropdown or radio selection for flavor notes

---

## Interaction Patterns
- Click answer → immediate visual feedback (border highlight)
- Click submit → reveal correct/incorrect with explanation
- Next button appears after answer revealed
- Simple score counter in header updates after each question
- No loading spinners or complex transitions - instant updates

---

## Accessibility
- Semantic HTML (radio inputs for choices)
- Clear focus states (2px blue outline)
- Sufficient color contrast (WCAG AA minimum)
- Keyboard navigation support

---

## Overall Feel
Purposefully casual and functional - like a teacher made it over a weekend. Avoid perfect alignment, symmetric spacing, or polished micro-interactions. This should feel approachable and straightforward, not slick or corporate.