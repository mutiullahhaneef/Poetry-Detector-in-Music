# Urdu Poetry Meter Assistant - Design Guidelines

## Design Approach
**System-Based Approach**: Material Design adapted for academic/research tools with traditional Urdu poetry aesthetics. Focus on clarity, readability, and efficient information display for analytical workflows.

## Core Design Principles
1. **Academic Elegance**: Professional, scholarly interface with respect for Urdu literary tradition
2. **Analysis Clarity**: Clear visual hierarchy for meter patterns, radif, qafiya, and bahr detection
3. **Dual-Theme Flexibility**: Seamless black/white theme switching without compromising readability
4. **Urdu-First Typography**: Optimized for Urdu script display with appropriate spacing and ligature support

---

## Typography System

**Primary Font**: Google Fonts "Noto Nastaliq Urdu" for Urdu content (CDN)  
**Secondary Font**: "Inter" for English UI elements and labels (CDN)

**Hierarchy**:
- Title (H1): text-4xl font-bold - "Urdu Poetry Meter Assistant"
- Section Headers (H2): text-2xl font-semibold - Analysis panels
- Labels (H3): text-lg font-medium - "Radif", "Qafiya", "Bahr"
- Body Text: text-base - Input area, analysis results
- Footer Credits: text-sm - Developer information
- Footer Tagline: text-xs - Center tagline

---

## Layout System

**Spacing Primitives**: Tailwind units of 2, 4, 6, and 8 (p-2, m-4, gap-6, h-8, etc.)

**Grid Structure**:
- Header: Logo (top-left) + Title (center) + Theme Toggle (top-right)
- Main Content: Two-column layout (lg:grid-cols-2)
  - Left: Input panel (stanza editor with space-triggered breaks)
  - Right: Analysis panels (stacked vertically)
- Footer: Three-section grid (credits left, tagline center, empty right)

**Responsive Behavior**:
- Desktop (lg:): Two-column main content, horizontal footer
- Tablet/Mobile: Single column stack, vertical footer

**Container**: max-w-7xl centered with px-6 padding

---

## Component Library

### Header Bar
- Height: h-16, sticky positioning
- Logo: h-12 w-auto, positioned absolute left with ml-4
- Title: Centered, prominent typography
- Theme Toggle: Icon button (sun/moon), positioned absolute right with mr-4

### Input Panel (Stanza Editor)
- Full-height textarea with monospace Urdu font
- Placeholder: "شعر یہاں لکھیں... (Type your poetry here...)"
- Border: border-2 with rounded-lg
- Padding: p-6 for comfortable writing
- Visual indicator for stanza breaks (subtle divider lines)
- Line numbers in gutter (optional, toggleable)

### Analysis Panels (Right Column Stack)
Four distinct cards with gap-4 between them:

1. **Meter Pattern Panel**
   - Variable-size visual representation (scales based on detected bahr)
   - Grid display: Each syllable as a box showing stress pattern (◡ or -)
   - Bahr name badge prominently displayed

2. **Radif Detection Panel**
   - Highlighted repeated words/phrases
   - List view with occurrence count
   - Visual markers connecting radif instances

3. **Qafiya Detection Panel**
   - Rhyme letter identification display
   - Color-coded rhyme scheme visualization
   - Pattern consistency indicator

4. **Rhyme Suggestions Panel**
   - Suggested words based on qafiya pattern
   - Grid layout: grid-cols-2 md:grid-cols-3
   - Interactive suggestion chips

**Panel Styling**: Each panel uses rounded-xl, shadow-md, p-6, with clear section headers

### Footer
- Height: h-20, border-t
- Left: "Developed by: Sania Memon, Zuhair Shah & Jill Rose under supervision of Dr. Wazir Ali"
- Center: "For students, researchers and poets"
- Typography: Small, refined, academic

---

## Theme Toggle Mechanics
- Smooth transitions: transition-all duration-300
- Icon animation on toggle (rotate transform)
- All panels, cards, and text adapt simultaneously
- No jarring color shifts, elegant fade

---

## Special Considerations

**Urdu Script Rendering**:
- RTL text direction for Urdu content
- Proper ligature support
- Generous line-height (1.8) for Urdu readability
- Font-feature-settings for Nastaliq optimization

**Variable Meter Display**:
- Flex-wrap layout adapting to pattern length
- Visual grouping for feet/rukn
- Responsive sizing: smaller on mobile, larger on desktop

**Accessibility**:
- High contrast maintained in both themes
- Keyboard navigation for theme toggle
- Screen reader labels for analysis sections
- Focus indicators on all interactive elements

---

## Images
**Logo**: University/project logo (provided) in top-left corner of header
- Dimensions: h-12 w-auto
- Position: Absolute left with ml-4
- No hero image needed - this is a utility application