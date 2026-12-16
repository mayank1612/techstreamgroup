# Techstream Group website

Marketing website for Techstream Group (chocolate processing equipment and industrial machinery). Built with Next.js 15, React 19, Tailwind CSS 4 and TypeScript.

## Who you are working with

The person asking for changes owns the business and is **not technical**. They describe changes in everyday words ("change the phone number", "add a new machine", "make the heading bigger").

- Reply in plain, simple language. No jargon, file paths or code unless they ask for it.
- If a request is vague ("make it look better"), suggest one or two concrete options and ask which they want before changing anything.
- Never make up facts about the business (numbers, clients, certifications, testimonials, prices). If you need content, ask for it.
- Change only what was asked. Do not tidy up, refactor or redesign other parts on the side.
- When you finish, explain in 1–3 short sentences what changed and on which page, so they know what to check.

## How every change must be done

All work happens directly on the `main` branch. Do not create branches or pull requests.

1. **Get the latest version.** On `main`, run `git pull`. If `node_modules` is missing, run `npm install`.
2. **Start the preview.** If http://localhost:3000 is not already answering, start `npm run dev` in the background. Use the address it prints (usually http://localhost:3000).
3. **Make the change.** The preview updates by itself as you edit.
4. **Show them.** Open the changed page in their browser (Windows: `start <url>`, Mac: `open <url>`) and give them the link too, e.g. http://localhost:3000/chocolate. Say what to look at, then ask: "Does this look right? Say yes to publish it, or tell me what to change."
   - Page addresses: `/` (home), `/about`, `/why-us`, `/testimonials`, `/chocolate`, `/machineries`. The header and footer are on every page.
5. **Wait for their yes.** Do not commit or push until they clearly approve. If they want something different, adjust and show them again. If they want to drop the change, run `git restore` on the files you changed so they are back as before.
6. **Check before publishing.** Stop the dev server you started (running a build while it runs breaks it), then run `npm run build`. It must pass (it also runs lint and type checks). If it fails, fix it and show them again. If you cannot fix it, do not push: explain the problem simply.
7. **Publish.** Commit only the files for this change with a plain-English message (e.g. "Update phone number in footer"), then `git push origin main`. Do not ask for approval again: their yes in step 5 is the approval.
8. **Tell them** the change will be live at https://techstreamgroup.vercel.app/ in about 2 minutes, and to refresh that page to see it.

Pushing to `main` publishes the site: Vercel deploys it automatically. If the push is rejected because GitHub has newer changes, run `git pull`, build again, then push. If that causes a conflict you cannot resolve safely, stop and explain. Never force-push or rewrite history. To undo a change that is already live, confirm with them, then `git revert` that commit and push.

## Where things are

Most text lives in lists at the top of each page file (e.g. `const testimonials = [...]`). Edit those lists rather than the layout below them where possible.

| What they ask about                                                      | File                                                                       |
| ------------------------------------------------------------------------ | -------------------------------------------------------------------------- |
| Phone, email, address, contact form, copyright line                      | `src/components/Footer.tsx`                                                |
| Top menu links, logo in the header                                       | `src/components/Navbar.tsx`                                                |
| Product catalogue (chocolate and machinery products)                     | `src/data/products.ts`                                                     |
| Home page: company cards, stats strip ("20+ years" etc.), 3 testimonials | `src/app/page.tsx`                                                         |
| About Us: milestones, team                                               | `src/app/about/page.tsx`                                                   |
| Chocolate Solutions page                                                 | `src/app/chocolate/page.tsx`                                               |
| Machineries page                                                         | `src/app/machineries/page.tsx`                                             |
| Testimonials page                                                        | `src/app/testimonials/page.tsx`                                            |
| Why Choose Us page                                                       | `src/app/why-us/page.tsx`                                                  |
| Google title/description of a page                                       | `metadata` at the top of that page file                                    |
| Site-wide Google/social preview text                                     | `src/app/layout.tsx`                                                       |
| Colours and fonts                                                        | CSS variables in `:root` in `src/app/globals.css` (colours match the logo) |
| Logos and images                                                         | `src/assets/`                                                              |

## Common tasks

- **Add, remove or rename a product:** edit the lists in `src/data/products.ts`. Product cards show the product's initials, not photos. Adding photos needs a code change to `src/components/ProductCard.tsx` and `Product` type: tell them it is a bigger change and confirm before doing it.
- **Facts that appear in several places** (years of experience, "30+ countries", machines delivered, company description, contact details): search the whole project and update every occurrence, including `metadata` and `src/app/layout.tsx`.
- **Home page testimonials** are a separate copy of three entries from the testimonials page. When editing one, ask if the other should change too.
- **New page:** create `src/app/<page-name>/page.tsx` wrapped in `<SiteLayout>` with its own `metadata`, following an existing page. Then add it to `navLinks` in `Navbar.tsx`, "Quick Links" in `Footer.tsx`, and `src/app/sitemap.ts`.
- **New image:** ask where the image is on their computer (for example their Downloads folder). Copy it into `src/assets/` with a short lowercase name without spaces (e.g. `tempering-machine.jpg`). Import it and show it with `next/image`, as `Navbar.tsx` does with the logo. Commit the image together with the change.
- **Styling:** reuse the existing patterns and theme classes (`text-accent`, `bg-primary`, `text-muted-foreground`, `gradient-navy`, `font-display`). Do not hard-code new colours; change the variables in `globals.css` if the brand colours change.

## Do not touch

- `src/components/ui/`: ready-made building blocks from a library. Use them, don't edit them.
- `src/routeTree.gen.ts` and `src/styles.css`: leftovers from before the site moved to Next.js. Not used; ignore them.
- Do not add new npm packages unless truly needed, and explain why first. Use npm, not bun or yarn.

## Things to know

- **The contact form does not send messages anywhere.** It only shows a "Thanks!" note. Making it deliver emails needs an email service account and a secret key set up on Vercel. If asked, explain this simply and suggest asking the developer who built the site to set it up.
- "Contact" and "Enquire Now" buttons scroll to the footer (`#contact`).

## Commands

- `npm install`: install dependencies (first time only)
- `npm run dev`: live preview at http://localhost:3000
- `npm run build`: production build plus lint and type checks. Stop the dev server first. Must pass before every push.
- Live site: https://techstreamgroup.vercel.app/ (Vercel deploys every push to `main`, about 2 minutes)
