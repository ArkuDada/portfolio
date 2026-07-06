# Quick Reference: Portfolio Recreation Checklist

**Current Portfolio:** https://www.padaccth.com/  
**Developer:** Pada Cherdchoothai  
**Target Host:** GitHub Pages  
**Timeline:** 17-24 hours of work

---

## 📋 CONTENT INVENTORY AT A GLANCE

### Pages
- ✅ Home (project grid)
- ✅ About (education, skills, bio)
- ✅ Contact (email, socials)
- ❓ More (unclear purpose - clarify)

### Projects (5 Total)
| Title | Year | Engine | Team Size | Status |
|-------|------|--------|-----------|--------|
| World X Recipe | 2025 | Unity | 3-5 | Released |
| Jiggly Jam | 2025 | Unity | 4+ | WIP |
| Unpuzzled Business | 2024-25 | Unreal 5 | 3-5 | Released |
| Will O' Witch | 2023 | Custom C++ | 1 | Released |
| Bumpboon | 2022 | Unity | 12 | Released |

### Social Links to Include
```
LinkedIn: linkedin.com/in/pada-cherdchoothai
itch.io: arkudada.itch.io
GitHub: (ADD - currently missing!)
Facebook: facebook.com/profile.php?id=100001097817841
Email: pada.ccth@gmail.com
```

---

## 🎨 DESIGN SPECS

**Current Theme:** Dark minimalist (game-focused)

**Color Palette (Recommended):**
```
Primary Background: #0a0e27
Secondary Background: #151b3a
Text Primary: #e8eef5
Text Secondary: #a8b3c1
Accent: #6366f1
Accent Hover: #7c3aed
Border: #2d3748
```

**Typography:**
- Font: System stack (-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif)
- Headings: Bold, 700 weight
- Body: 16px base, 1.6 line-height

**Components:**
- Project cards: 300px min width, hover lift effect
- Profile avatar: 240×240px circular
- Social icons: 44×44px circular buttons
- Responsive: Mobile-first, breakpoint at 768px

---

## 📦 ASSET CHECKLIST

### Images Needed
```
✅ Profile photo (240×240px)
✅ Project thumbnails (5 images, ~300×200px each)
✅ Will O' Witch: Spell editor screenshot
❓ Bumpboon: Team photo (already listed)
❌ Project banner images (full-width, new)
❌ Gameplay GIFs/screenshots (per project)
```

### Videos (Private YouTube)
```
❌ World X Recipe gameplay trailer
❌ Jiggly Jam: gameplay footage
❌ Unpuzzled Business: walkthrough
❌ Will O' Witch: gameplay demo
❌ Bumpboon: Game Talent Showcase presentation
```

### Icons
```
LinkedIn logo/emoji: 💼
itch.io: 🎮 or custom SVG
GitHub: ⚙️ or custom SVG
Facebook: 👥
Email: ✉️
```

---

## 🔗 ALL EXISTING LINKS (Status Check)

### Portfolio Pages
- `padaccth.com/` - Home ✅
- `padaccth.com/about` - About ✅
- `padaccth.com/contact` - Contact ✅
- `padaccth.com/projects/wxr` - World X Recipe ✅
- `padaccth.com/projects/jj` - Jiggly Jam ✅
- `padaccth.com/projects/unpuzzled` - Unpuzzled Business ✅
- `padaccth.com/projects/wow` - Will O' Witch ✅
- `padaccth.com/projects/bumpboon` - Bumpboon ✅

### External Links
- itch.io: `arkudada.itch.io` ✅
  - WXR: `arkudada.itch.io/wxr` ✅
  - WOW: `arkudada.itch.io/wow` ✅
  - JJ: Not linked (WIP) ⚠️
  - Unpuzzled: Not linked ⚠️
  - Bumpboon: Not linked ⚠️
- GitLab: Mentioned for Bumpboon source ✅
- LinkedIn: `linkedin.com/in/pada-cherdchoothai` ✅
- Facebook: `facebook.com/profile.php?id=100001097817841` ✅
- GitHub: **NOT PROVIDED** ❌

### Links to Verify/Update
1. Add GitHub profile link
2. Confirm all itch.io game links work
3. Check GitLab Bumpboon link
4. Update copyright year (2024 → 2026)

---

## 🚀 STEP-BY-STEP BUILD PLAN

### Week 1: Setup (5-7 hours)
- [ ] Create GitHub repo: `pada-portfolio`
- [ ] Initialize Next.js project
- [ ] Set up GitHub Pages deployment
- [ ] Create folder structure
- [ ] Design global styles (CSS)

### Week 2: Components & Pages (8-10 hours)
- [ ] Build Header component + styling
- [ ] Build Footer component + styling
- [ ] Build ProjectCard component + styling
- [ ] Create Home page
- [ ] Create About page
- [ ] Create Contact page
- [ ] Create Project detail page template

### Week 3: Content & Assets (4-6 hours)
- [ ] Organize and optimize images
- [ ] Create projects.json data file
- [ ] Copy all text content from current site
- [ ] Add project details and highlights
- [ ] Create resume.pdf
- [ ] Setup favicon

### Week 4: Polish & Deploy (2-3 hours)
- [ ] Test all links
- [ ] Mobile responsiveness testing
- [ ] Performance optimization
- [ ] SEO setup (meta tags)
- [ ] Deploy to GitHub Pages
- [ ] Verify custom domain (if applicable)
- [ ] Post-launch checks

---

## 💾 FILE STRUCTURE TEMPLATE

```
pada-portfolio/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── public/
│   ├── favicon.ico
│   ├── resume.pdf
│   └── images/
│       ├── profile.jpg
│       ├── projects/
│       │   ├── wxr.jpg
│       │   ├── jj.jpg
│       │   ├── unpuzzled.jpg
│       │   ├── wow.jpg
│       │   └── bumpboon.jpg
│       └── icons/ (if custom SVGs)
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx (home)
│   │   ├── globals.css
│   │   ├── about/
│   │   │   ├── page.tsx
│   │   │   └── about.module.css
│   │   ├── contact/
│   │   │   ├── page.tsx
│   │   │   └── contact.module.css
│   │   ├── projects/
│   │   │   ├── [slug]/
│   │   │   │   └── page.tsx
│   │   │   └── projects.module.css
│   │   └── api/
│   │       └── contact/
│   │           └── route.ts (optional)
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Header.module.css
│   │   ├── Footer.tsx
│   │   ├── Footer.module.css
│   │   ├── ProjectCard.tsx
│   │   ├── ProjectCard.module.css
│   │   ├── SocialLinks.tsx
│   │   └── SocialLinks.module.css
│   ├── data/
│   │   └── projects.ts
│   └── lib/
│       └── types.ts
├── .gitignore
├── next.config.js
├── package.json
├── tsconfig.json
├── IMPLEMENTATION_GUIDE.md
├── PORTFOLIO_AUDIT.md
└── README.md
```

---

## 🎯 CRITICAL SUCCESS FACTORS

### Must-Have
1. ✅ All 5 projects showcased
2. ✅ Responsive design (mobile, tablet, desktop)
3. ✅ All existing links working
4. ✅ Professional appearance
5. ✅ Fast loading time
6. ✅ GitHub version control visible

### Should-Have
7. ⚠️ Project videos/trailers
8. ⚠️ Resume download
9. ⚠️ GitHub profile link
10. ⚠️ Contact form

### Nice-to-Have
11. ❓ Dark/light mode toggle
12. ❓ Blog/articles section
13. ❓ Analytics
14. ❓ Testimonials

---

## ❌ COMMON MISTAKES TO AVOID

1. **Forgetting GitHub link** - Essential for technical credibility
2. **Missing video embeds** - Game portfolio NEEDS gameplay footage
3. **Broken links to itch.io** - Verify all game links work
4. **No mobile testing** - Always test responsive design
5. **Too many fonts** - Stick with 1-2 font families
6. **Unoptimized images** - Compress before uploading
7. **Complex animations** - Keep performance first
8. **Outdated copyright year** - Update to 2025/2026
9. **Missing project descriptions** - Each project needs detail
10. **No contact form backend** - Static forms won't work

---

## 📊 TECH STACK COMPARISON

| Aspect | Next.js | Hugo | Plain HTML | Astro |
|--------|---------|------|-----------|-------|
| Learning Curve | Medium | High | Low | Medium |
| Build Time | Fast | Very Fast | None | Fast |
| Customization | High | Medium | High | High |
| GitHub Pages Support | ✅ (export) | ✅ | ✅ | ✅ |
| Best For | React devs | Static sites | Simple sites | Modern static |
| **Recommendation** | **✅ Pick this** | Good alt | Too simple | Good alt |

---

## 📞 CONTACT INFO TO MIGRATE

**Email:** pada.ccth@gmail.com  
**LinkedIn:** linkedin.com/in/pada-cherdchoothai  
**itch.io:** arkudada.itch.io  
**Facebook:** facebook.com/profile.php?id=100001097817841  
**GitHub:** (ADD LINK)  

---

## 🎓 EDUCATION & BACKGROUND

**School:** DigiPen Institute of Technology  
**Degree:** BS Computer Science & Game Design  
**Graduation:** April 2025  
**Location:** Unclear (likely USA, DigiPen main campus)  
**Skills Summary:** Gameplay programmer, technical designer, tool developer, engine builder

---

## 📈 RECRUITER NOTES

**Strengths:**
- ✅ Diverse project portfolio (5 games, 3 years)
- ✅ Multiple engine expertise (Unreal, Unity, custom C++)
- ✅ Leadership experience (12-person team)
- ✅ Technical depth (networking, custom engines, tools)
- ✅ Game Jam experience (GGJ 2025)
- ✅ Competitive recognition (Game Talent Showcase finalist)

**Concerns:**
- ⚠️ No professional industry experience listed
- ⚠️ Recent graduate (April 2025)
- ⚠️ All projects are hobby/academic
- ⚠️ Limited large production experience

**Target Roles:**
- Entry-to-mid level Gameplay Programmer
- Tools Programmer
- Technical Designer
- Junior Technical Lead (small team)

**Estimated Market Value:** $60k-$90k USD (varies by region/studio)

---

## 📅 PROJECT TIMELINE

| Project | Year | Duration | Type | Achievement |
|---------|------|----------|------|-------------|
| Bumpboon | 2022 | ~4-6 mo | Roguelike Pinball | Game Talent Showcase Finalist |
| Will O' Witch | 2023 | ~6-8 mo | Turn-based Battle | Custom Engine |
| Unpuzzled Business | 2024-25 | ~4-6 mo | Escape Room | UE5 Technical Director |
| Jiggly Jam | 2025 | Ongoing | Asymmetric Multiplayer | VR/PC Networking |
| World X Recipe | 2025 | ~2-3 days | Game Jam | GGJ 2025 Participant |

---

## 🔧 TOOLS & RESOURCES

**Development:**
- Node.js 18+ (for Next.js)
- Git & GitHub
- VS Code or preferred editor
- TypeScript

**Deployment:**
- GitHub Pages (free)
- GitHub Actions (free CI/CD)
- Custom domain (optional, $10-15/year)

**Image Tools:**
- TinyPNG.com (compression)
- ImageOptim (Mac) / FileOptimizer (Windows)
- Figma (if redesigning graphics)

**Useful Links:**
- Next.js Docs: nextjs.org/docs
- GitHub Pages: pages.github.com
- Vercel (alternative hosting): vercel.com

---

## ✅ PRE-LAUNCH CHECKLIST

- [ ] All links tested and working
- [ ] Mobile responsiveness verified
- [ ] Images optimized and loading fast
- [ ] Contact form tested
- [ ] SEO meta tags added
- [ ] Favicon set up
- [ ] 404 page created
- [ ] Analytics installed (optional)
- [ ] Performance checked (Lighthouse 90+)
- [ ] Social sharing preview tested
- [ ] Resume PDF included
- [ ] All social links verified
- [ ] Custom domain configured (if applicable)
- [ ] GitHub repo public and documented
- [ ] Deploy workflow passing

---

*Document generated: July 6, 2026*  
*Ready for Fable-powered implementation*
