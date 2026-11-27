---
title: The Home Printing Guide for Practice Printables
summary: How to print the kit cleanly on a home printer, choose paper, fix common problems, and set up a low-cost practice folder that lasts.
order: 2
---

## Why printing deserves its own guide

A printable only helps if it comes out of the printer at a usable size. A page that is cropped at the edge, printed at 80 percent, or covered in a full sheet of dark ink is harder to use than a plain sheet of notebook paper. The good news is that clean printing does not require special equipment. A basic home printer, ordinary paper, and a few settings will do the job.

This guide walks through the whole process: choosing paper, opening the print dialog, setting scale and margins, handling black-and-white printing, making the pages easier to read, and fixing the problems that show up most often. It is written for someone who wants to print a few pages, not run a print shop.

The printables in this kit are designed for **US Letter paper** with generous margins. They also print well on A4 if you choose "fit to page" or a similar setting. The layouts use light backgrounds on screen, but the print stylesheet removes those backgrounds so you do not waste ink.

## What you need

You need four things:

- A working printer with black ink or toner.
- Plain paper, ideally 20 to 24 lb (75 to 90 gsm).
- A browser that can open the HTML pages.
- A folder, binder, or clipboard for the printed pages.

A color printer is nice but not required. The pages are designed to be readable in grayscale. A printer that only prints black is perfectly fine.

You do not need special printable paper, a die-cut machine, or a laminator. Those tools can be useful later, but they are not part of the basic setup. Start with what you have.

## Open the page in a browser

The kit builds a static site in the `dist` folder. You can open `dist/index.html` directly in your browser, or run the local server if you prefer. If you are using the repository for the first time, run the build command from the project folder:

```bash
npm run build
```

Then open `dist/index.html` in your browser. Click a printable card, and the printable page will open on its own.

If you are not comfortable with a terminal, ask someone to run the build once for you, or use a copy of the `dist` folder that has already been built. After that, you can open the HTML files like any other document.

Each printable page has a **Print this page** button at the top. The button is visible on screen and hidden when the page prints. You can also use your browser's normal print command: `Ctrl+P` on Windows or Linux, `Command+P` on a Mac.

## Choose the right paper

Paper choice affects how the page feels under a pencil, how much ink it absorbs, and how well it survives in a folder.

**Standard copy paper (20 lb / 75 gsm)** is the default and works well for most practice logs. It is inexpensive, easy to find, and fine for pencil. If you write hard or erase often, the surface may pill or tear.

**Premium multipurpose paper (24 lb / 90 gsm)** is a little thicker and smoother. It feels better for handwriting and holds up to erasing. It costs more, but a ream lasts a long time if you print a few pages a week.

**Card stock (65 lb / 176 gsm or heavier)** is useful for covers, dividers, or a reusable checklist you want to keep on the music stand. Do not use card stock for every page; it is harder to flip and costs more.

**Recycled paper** works fine if it is designed for inkjet or laser printing. Very rough recycled paper can feather ink and make small text fuzzy. Check the package for the printer type.

Avoid glossy photo paper for these pages. Pencil does not write well on it, and the glare makes reading harder under a music stand lamp.

## Understand the print dialog

Every browser has a print dialog, and the labels vary. Look for these areas:

- **Destination:** the printer you want to use. If you have more than one, pick the correct one.
- **Pages:** all pages, a range, or the current page. Most printables are one or two pages.
- **Copies:** how many copies. Print one test page before printing a class set.
- **Layout:** portrait or landscape. The printables are designed for portrait.
- **Paper size:** US Letter or A4. Choose the size that matches your paper.
- **Scale:** the size of the content on the page. This is the setting that causes the most problems.
- **Margins:** default, minimum, or custom. The printables already include margins in their design.
- **Headers and footers:** the browser's extra text at the top and bottom. Turn these off unless you want the page URL printed.
- **Background graphics:** whether to print background colors and images. The print stylesheet removes most backgrounds, so this setting usually does not matter.
- **Two-sided:** print on one side or both sides. Single-sided is easier for writing.

If your print dialog has a **Preview** pane, use it. Look for cut-off text, missing columns, or a page that has shrunk into the top corner. Fix the preview before you print.

## Set scale to 100 percent

The most common printing mistake is leaving the scale on "fit to page" when the page is already designed to fit. That setting can shrink the content and leave large white borders. The second most common mistake is choosing "actual size" when the browser has added its own margins, which can crop the edge.

Start with **100 percent** or **actual size**. Look at the preview. If the page is cut off at the right or bottom, choose "fit to printable area" or "fit to page" and check again. If the page has a huge white border and tiny text, go back to 100 percent.

The printables are designed with a 0.5 inch print margin. Most home printers can print to within 0.25 inch of the edge, so 0.5 inch is safe. If your printer has a larger non-printable border, use "fit to printable area" rather than forcing actual size.

Do not use "scale to fit" for a page you plan to write on unless you have checked the result. A page scaled to 90 percent still works, but the writing rows become smaller and the page may not fit a standard binder page protector as neatly.

## Turn off browser headers and footers

Browsers often add the page title, URL, date, and page number at the top and bottom of the sheet. These extras are rarely useful for a practice log, and they can overlap the printable's own header.

In the print dialog, open **More settings** and turn off **Headers and footers**. The exact label varies: "Headers and footers", "Print headers and footers", or a checkbox under "Options". If you cannot find it, print one test page and look at the preview.

The printable's own footer already includes the kit name and a short credit line. You do not need the browser's version.

## Print in black and white to save ink

The printables are designed to look good in grayscale. Black text, thin rules, and light table shading are enough. You do not need color for the practice log, scale tracker, chord tracker, sight-reading drills, metronome routines, or recital checklist.

On a color inkjet printer, choose **Black and white** or **Grayscale** in the print dialog. This uses only the black cartridge and avoids wasting color ink on gray backgrounds. On a laser printer, grayscale is automatic.

If you want a little color for organization, print one cover page in color and the rest in black. Or use a colored folder or a colored clip. That gives you the visual cue without using color ink on every page.

## Single-sided or double-sided?

Single-sided is easier for pages you write on. The back of the page stays flat, the pencil does not press through to another printable, and you can lay the page beside the instrument without hiding the next exercise.

Double-sided is a good choice for guides you only read, such as this printing guide or the beginner practice guide. It saves paper and keeps the folder thinner. If you print double-sided, choose **Flip on long edge** for portrait pages so the back is not upside down.

For trackers you will use for several weeks, single-sided is usually worth the extra paper. For a one-time read, double-sided is fine.

## Make the pages easier to read

The default type size is designed for a typical music stand distance. If you need larger text, you have several options.

**Print at 110 to 125 percent** if your printer and paper can handle it. The page may no longer fit a standard page protector, but it will be easier to read. Check the preview for cut-off columns.

**Use your browser's zoom** before printing. On many browsers, the print dialog has a scale setting that does the same thing. A scale of 110 percent is usually enough for a small bump.

**Choose high-contrast paper.** Bright white paper with black ink gives the strongest contrast. Cream or ivory paper can be easier on the eyes for some readers, but it reduces contrast slightly.

**Use a reading stand or clip.** A page flat on a table is harder to read than a page angled toward your eyes. A simple music stand or a clipboard propped against a book works.

**Use a colored overlay or ruler** if you lose your place while reading. A plain ruler under the current line can help. Keep the tool on the stand so it is ready.

For a learner with low vision, print one page at a time and enlarge it. Do not try to fit the whole kit into a tiny font. White space is part of readability.

## Organize the printed pages

A folder with pockets is the simplest system. Put the current week's planner in the left pocket and the daily log in the right. Keep the scale and chord trackers behind the log. Keep the guides in a separate section or a separate folder.

A three-ring binder works well if you print many pages. Use dividers for **Plan**, **Log**, **Technique**, **Reading**, and **Performance**. Put the current pages at the front. Move finished pages to the back or recycle them.

A clipboard is useful for a single session. Clip the daily log and the exercise page together. When the session ends, move the log to the folder. The clipboard stays on the stand, ready for tomorrow.

Label the folder with your name and the start date. A date helps you see progress later. It also helps you decide when to start a fresh log.

## Reuse pages with a sheet protector

If you want to save paper, put a printable inside a clear sheet protector and write on it with a dry-erase marker. This works best for checklists, trackers, and pages you use repeatedly. Wipe the page clean at the end of the week.

Dry-erase markers can smudge. Use a fine-tip marker and let it dry for a moment before you turn the page. Avoid pressing hard with a pencil on top of the plastic; it can scratch the surface.

A sheet protector also protects the page from coffee, water, and pencil dust. It is a good choice for a page that travels in a gig bag.

Do not use a permanent marker on a sheet protector unless you want a permanent record. If you do, write on the outside of the plastic, not on the paper.

## Printing from a phone or tablet

You can print from a phone or tablet if the device can open the HTML page and connect to the printer. The steps vary by device.

On iPhone or iPad, open the page in Safari, tap the share button, and choose **Print**. Choose the printer, then set the options. If the preview looks wrong, tap the preview to expand it and check the scale.

On Android, open the page in Chrome, tap the three-dot menu, and choose **Share** or **Print**. Choose the printer or **Save as PDF**. The print dialog may be provided by a print service plugin.

If the phone preview crops the page, choose **Fit to page** or reduce the scale slightly. Check the preview before printing. Phone print dialogs often hide advanced settings behind a "More options" control.

If printing from a phone is frustrating, use **Save as PDF** and print the PDF from a computer later. The PDF keeps the layout stable and is easy to email to a print shop.

## Printing at a library or copy shop

A local library or copy shop is a good option if you do not own a printer or need a large number of copies. Bring the files on a USB drive or email them to yourself. Open the HTML page in a browser and print from there, or use a PDF if the shop prefers one.

Ask the staff for **Letter paper, black and white, single-sided, actual size**. Check the first page before they print the rest. If the shop's printer has a different margin, ask them to fit the page to the printable area rather than shrinking it unnecessarily.

Copy shops often charge per page. Print one test copy of a two-page printable before printing a class set. A small mistake multiplied by thirty is expensive.

## Troubleshooting common problems

### The page is cut off at the edge

This usually means the scale is too large or the printer's margins are wider than the design margins. Choose **Fit to printable area** or reduce the scale to 95 percent. Check the preview again. If the right side is still cut off, choose a smaller paper size only as a last resort; it is better to fit the page than to change the paper.

### The text is too small

Check that the scale is 100 percent and that the paper size matches the design (Letter). If the page is still small, increase the scale to 110 or 125 percent. If the columns no longer fit, print the page in landscape or use a larger paper size.

### The page has a large white border

The browser may be adding margins or scaling the content down. Set scale to 100 percent, set margins to **None** or **Default** (the print stylesheet already includes margins), and turn off headers and footers. If the border remains, check the printer's own margin settings.

### The table columns are squeezed

This can happen if the page is printed in landscape or scaled down too far. Choose portrait, actual size, and Letter paper. If you are using A4, choose "fit to page" and check the preview. The tables are designed to fit a Letter page at 100 percent.

### The ink is smudged

Inkjet ink needs a moment to dry, especially on coated or recycled paper. Give the page a minute before you handle it. If smudging is a regular problem, try a different paper or choose a "plain paper" setting instead of "photo" or "best" quality. High-quality settings put down more ink, which can smudge.

### The printer makes streaks or lines

Run the printer's built-in cleaning cycle. Check the ink or toner level. If the streaks continue, try a different paper. On a laser printer, a repeating mark can mean a worn drum or roller; a service visit may be needed.

### The page prints blank

Check that you selected the correct pages and the correct printer. If you are printing from a browser, make sure the print preview shows the content. A blank page can also mean the printer is out of ink or the file did not load fully. Refresh the page and try again.

### Double-sided pages are upside down

Change the duplex setting from **Flip on short edge** to **Flip on long edge** for portrait pages. The exact label depends on the printer. Print a two-page test before printing a longer document.

### The print button does nothing

The print button uses your browser's print function. If your browser blocks it, use the keyboard shortcut or the browser menu. You can also save the page as a PDF and print the PDF.

## Save paper without making the pages hard to use

Print only the pages you need. You do not have to print the whole kit at once. Start with the daily log and the weekly planner. Add the scale tracker when you start scales. Add the recital checklist when a performance is on the calendar.

Use the back of a misprinted page for scratch notes. Keep a small stack of "good on one side" paper near the printer. Just make sure the blank side is facing the right way before you print.

Print guides double-sided. Print trackers single-sided. Reuse checklists in a sheet protector. These three habits cut paper use without hurting usability.

## A simple printing checklist

- [ ] Open the page in a browser.
- [ ] Choose the correct printer.
- [ ] Choose US Letter or A4, portrait.
- [ ] Set scale to 100 percent or actual size.
- [ ] Turn off browser headers and footers.
- [ ] Choose black and white for ink saving.
- [ ] Choose single-sided for pages you will write on.
- [ ] Check the preview for cut-off text.
- [ ] Print one test page.
- [ ] Adjust scale or margins if needed.
- [ ] Print the rest.
- [ ] Put the pages in the folder the same day.

## Frequently asked questions

### Can I print the pages on A4 paper?

Yes. Choose A4 in the print dialog and use "fit to page" if the preview shows the bottom edge cut off. The layout has enough margin for A4, but the fit setting gives a little extra safety.

### Do I need a color printer?

No. The printables are designed to be readable in black and white. Color is optional and uses more ink.

### Can I print the pages larger for a child or a learner with low vision?

Yes. Increase the scale to 110 or 125 percent. Check that the table columns still fit. You can also print one page per sheet and use a larger font in the browser's reading view.

### Can I write on the pages with a pen?

Yes, but pencil is easier to erase. If you use a pen, use one that does not bleed through the paper. A fine-tip pen works better than a wet gel pen.

### How often should I print new logs?

Print a new daily log each week, or use one log for two weeks if you practice a few times a week. Print a new weekly planner each week. The scale and chord trackers can last a month or longer.

### Can I share the printed pages with a student or friend?

Yes. The kit is released under the MIT License, and the printables are designed for personal or classroom use. Keep the credit line on the page. Do not sell the printed pages as your own product.

### What if I do not have a printer?

Use a library, a copy shop, or a friend's printer. You can also open the HTML pages on a tablet and write on them with a stylus, though paper is easier for most beginners. If you use a tablet, keep the page in a note app that supports annotation and export.

### Why do the screen pages look different from the printed pages?

The screen stylesheet uses color, shadows, and a paper-like background to make the site pleasant to browse. The print stylesheet removes those decorations, tightens the layout, and uses black text and thin rules to save ink. This is normal and intentional.

## Final checklist before you close the folder

The page is printed. The scale is correct. The table columns are visible. The browser headers are gone. The paper is in the folder. The pencil is on the stand. The first focus for tomorrow is written at the top of the log.

That is a complete printing setup. You do not need a perfect system. You need a page you can find, a pencil you can use, and a plan small enough to start.

Return to the [printables hub](../index.md), or read the [beginner practice guide](beginner-practice-guide.md) for a four-week practice plan that uses these pages.
