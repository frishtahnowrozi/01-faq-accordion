# FAQ Accordion - JavaScript Challenge

![Design preview for the FAQ accordion coding challenge](./preview.jpg)

## Overview

Build a responsive FAQ accordion using HTML, **Tailwind CSS**, and JavaScript. This challenge will test your skills in layout, responsive design, and making content expandable and accessible with animated show/hide behavior.

## Getting Started - Step by Step Guide

### Step 1: Fork the Repository

1. Navigate to the Rubikhub organization repository on GitHub
2. Click the **"Fork"** button in the top-right corner
3. This will create a copy of the repository in your GitHub account

### Step 2: Create a Branch with Your Name

1. Clone your forked repository to your local machine
2. Create a new branch with your name:
   ```bash
   git checkout -b your-name
   ```
3. Replace `your-name` with your actual name (e.g., `john-doe`)

### Step 3: Read the Documentation

Before writing any code, read these files carefully:

- **README.md** - Contains project overview and requirements
- **style-guide.md** - Contains color palette, typography, and layout specifications

Understanding these files will help you plan your approach and know where to start.

### Step 4: Review the Figma Design

1. Open the Figma design file: [FAQ accordion Figma Design](https://www.figma.com/design/g7a3y9QMXGXDTNMBeiubjo/faq-accordion)
2. Examine the design details including:
   - Layout structure (accordion card, heading, questions and answers)
   - Color usage (White and Purple palette)
   - Typography styles (Work Sans: 400, 600, 700)
   - Spacing and sizing
3. Take note of hover and focus states for interactive elements

## Phase 1: Design (Tailwind CSS)

In this phase you will build the static, responsive layout using **Tailwind CSS**. Work section by section, matching the design as closely as possible.

### Step 5: Set Up Tailwind CSS

1. Use Tailwind CSS v4 with the browser CDN by pasting the script into the `<head>` of your `index.html`:
   ```html
   <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
   ```
2. Set the font family (**Work Sans**) and the design tokens from `style-guide.md` using the `@theme` directive inside a `<style type="text/tailwindcss">` block

### Step 6: Build the Layout

1. Start by structuring your HTML in `index.html`:
   - Background pattern at the top of the page (desktop and mobile SVGs)
   - The **FAQs** card with the star icon and heading
   - The four question/answer accordion items
2. Use Tailwind utility classes to style:
   - The card container, heading, and star icon
   - Each FAQ item with its question, plus icon, and hidden answer
3. Use the White and Purple color palette, spacing, and border-radius values from the Figma design
4. Wire your own layout only - match the design in the JPGs and the Figma file without hand-writing custom CSS

### Step 7: Make It Responsive

1. Add `sm:`, `md:`, `lg:` responsive variants so the card and typography scale correctly
2. Ensure the layout works at the design widths (mobile: 375px, desktop: 1440px) and everything in between
3. Test on both mobile and desktop viewports
4. Add hover and focus states for the questions and plus/minus icons using Tailwind's `hover:` and `focus:` utilities

## Phase 2: Interactivity (JavaScript)

In this phase you will bring the page to life with vanilla JavaScript.

### Step 8: Implement the Accordion Toggle

1. Toggle each FAQ item open and closed when its question is clicked
2. Swap the plus and minus icons to reflect the open/closed state
3. Add a smooth expand/collapse transition for the answers
4. Keep only the clicked item open, or allow multiple items - match the behavior in the Figma design

### Step 9: Add Keyboard Navigation & Accessibility

1. Make all FAQ questions focusable and operable with the keyboard alone (kbd: Tab, Enter, Space)
2. Add ARIA attributes such as `aria-expanded` and `aria-controls` so screen readers announce open/closed state
3. Keep the semantic HTML structure (e.g., a `<button>` for each question) so the accordion works without JavaScript
4. Verify hover and focus states are clearly visible on every interactive element

### Step 10: Deploy Your App

1. Choose a hosting platform:
   - [Netlify](https://www.netlify.com/)
   - [Vercel](https://vercel.com/)
2. Connect your GitHub repository
3. Deploy your project to get a live URL
4. Save this URL - you'll need it for your PR description

### Step 11: Submit Your Solution

1. Commit your changes to your branch
2. Push your branch to your forked repository
3. Create a Pull Request (PR) to the main Rubikhub organization repository
4. In your PR description, include:
   - Your live preview URL (from Step 10)
   - Brief description of your approach
   - Any challenges you encountered

## Project Structure

```
faq-accordion/
├── assets/          # Images, fonts, and icons
├── design/          # Design files (static JPGs)
├── index.html       # Main HTML file
├── style-guide.md   # Style specifications
└── README.md        # This file
```

## Requirements

- Responsive design (mobile and desktop) built with **Tailwind CSS**
- Hide/show answers when a question is clicked
- Keyboard navigation for the questions and answers
- Hover and focus states for all interactive elements
- Clean, well-organized JavaScript and semantic HTML

## Need Help?

If you get stuck or have questions:

- Review the `style-guide.md` file
- Check the [Figma file](https://www.figma.com/design/g7a3y9QMXGXDTNMBeiubjo/faq-accordion) or design files in the /design folder
- Ask in the Rubikhub community channels

Good luck with your challenge!