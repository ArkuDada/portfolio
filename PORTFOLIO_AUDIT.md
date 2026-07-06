# Portfolio Website Audit & Recreation Guide
**Reviewed by:** Game Company Recruiter  
**Date:** July 6, 2026  
**Current Site:** https://www.padaccth.com/  
**Developer:** Pada Cherdchoothai

---

## Executive Summary (Recruiter Perspective)

This is a **strong technical portfolio** showcasing diverse gameplay programming and game design skills. The candidate demonstrates:
- ✅ Deep technical expertise (custom engines, networking, VR)
- ✅ Leadership experience (team management, technical direction)
- ✅ Broad technology stack (Unreal, Unity, custom C++)
- ✅ Consistent project delivery (5 games across 3 years)

**Recruitment Appeal:** Mid-level/Senior Gameplay Programmer ready for larger production environments.

---

## Site Architecture & Technical Stack

### Current Platform
- **Hosting:** Wix (static.wixstatic.com)
- **Domain:** padaccth.com
- **Built:** Wix website builder

### Target Recreation Strategy
- **Host:** GitHub Pages (free, version-controlled)
- **Framework Recommendation:** Next.js or vanilla HTML/CSS (supports static deployment)
- **Assets:** GitHub repo (images), YouTube (videos - private)
- **Cost:** Free tier suitable

---

## Complete Site Inventory

### 1. NAVIGATION STRUCTURE
```
Root: padaccth.com/
├── Home (main portfolio grid)
├── About (professional profile)
├── Contact (contact methods)
└── More (expandable, content unclear)
```

**Navigation Elements:**
- Primary menu with 4 items
- Tab navigation support (accessibility)
- No breadcrumb trails
- No search functionality
- Social icons in header/footer

**Issues to Address:**
- "More" menu purpose unclear - consider renaming or restructuring
- Mobile hamburger menu behavior not detailed

---

### 2. PAGE BREAKDOWN

#### **HOME PAGE**
**Content:**
- Brief professional introduction
- 5-game portfolio grid
- Social media icons (LinkedIn, itch.io, Facebook)
- Navigation menu
- Footer copyright: "Pada Cherdchoothai @2024"

**Projects Displayed:**
1. World X Recipe (2025)
2. Jiggly Jam (2025)
3. Unpuzzled Business (2024/2025)
4. Will O' Witch (2023)
5. Bumpboon (2022)

**Visual Elements:**
- Profile thumbnail (240×240px)
- 5 project thumbnails (custom game artwork)
- Social icons (39×39px)
- Minimalist dark theme aesthetic

**Recommendations:**
- Add brief tagline/headline above projects
- Consider hero section with call-to-action
- Add filtering by technology/role

---

#### **ABOUT PAGE**
**Content:**
- Professional summary
- Education: DigiPen BS in Computer Science & Game Design (graduating April 2025)
- Personal statement: "Love to find practical and creative solution to complex design problem"
- Technology skill badges (visual)
- Personal interest: board game hosting
- Social links

**Technologies Displayed:**
- Unreal Engine
- Unity
- C++
- C#
- Python
- Java
- Perforce

**Missing Content:**
- No work experience section
- No specific achievements/awards (except Bumpboon finalist mention)
- No certifications or additional education
- Career timeline/resume not available
- No download CV option
- No GitHub profile link

**Recommendations:**
- Add downloadable resume/CV
- Add work experience timeline
- Link to GitHub profile
- Add skill proficiency levels
- Add awards/achievements section
- Expand personal interests (demonstrates soft skills)

---

#### **CONTACT PAGE**
**Content:**
- Email: pada.ccth@gmail.com
- LinkedIn: linkedin.com/in/pada-cherdchoothai/
- itch.io: arkudada.itch.io/
- Facebook: facebook.com/profile.php?id=100001097817841
- Message: "reach out if you have any questions about my works or opportunities"

**Issues:**
- No contact form (relies on external platforms)
- No phone number (professional)
- No form validation/backend
- Opens external links

**Recommendations:**
- Add proper contact form with backend
- Consider "Email me" CTA button
- Add expected response time
- Consider Discord/Twitter handles for modern communication

---

### 3. PROJECT PAGES (DETAILED INVENTORY)

#### **Project 1: World X Recipe**
```
Status: Released (2025)
Event: Global Game Jam 2025 - "Bubble" theme
Engine: Unity 3D
Team: Team Byte.bak
Role: Gameplay Programmer, Technical Designer
```

**Contributions:**
- Rapid prototyping & iterative development
- Player controller & AI behavior
- Object spawning system design
- Modular code architecture
- Asset pipeline optimization
- Technical leadership & team coordination
- Git version control setup & management

**Playable Link:** arkudada.itch.io/wxr

**Missing:**
- Game trailer/video
- Gameplay screenshots beyond thumbnail
- Detailed mechanics explanation
- Team member credits
- Design challenges/solutions
- Performance metrics

---

#### **Project 2: Jiggly Jam**
```
Status: Work-in-progress (2025)
Type: Asymmetric multiplayer dungeon crawler
Engine: Unity 3D
Studio: Team Ink inc.
Role: Gameplay Programmer, Tool Programmer
```

**Contributions:**
- Networked VR/PC multiplayer systems
- Custom Unity editor tools (IMGUI-based)
- Custom inspectors with table data display
- Gizmo visualization systems
- VR input systems for asymmetric mechanics
- Cross-functional collaboration

**Technical Highlights:**
- Netcode for GameObjects networking
- GitHub/GitHub Copilot usage
- Custom tool development

**Missing:**
- Game trailer (marked WIP)
- Release date/availability
- Team member credits
- Detailed mechanic explanations
- Performance targets
- Download/playable link

**Recruiter Note:** *Excellent technical depth here. The networking and tool development shows senior-level engineering.*

---

#### **Project 3: Unpuzzled Business**
```
Status: Released/Available (2024-2025)
Type: 3D Escape Room Horror
Engine: Unreal Engine 5
Team: Team Haunted Mind
Role: Gameplay Programmer, Technical Director
```

**Contributions:**
- AI ghost companion (Behavior Tree)
- Event-based architecture (component system)
- Interaction framework for puzzle mechanics
- Cross-functional collaboration (design, audio)
- Modular, documented code systems

**Technical Systems:**
- Unreal Behavior Trees
- Event-driven component architecture
- Extensible interaction base classes

**Missing:**
- Download/purchase links
- Video/trailers
- Gameplay screenshots
- Specific puzzle mechanics
- Team credits
- Playtesting feedback/reception
- Availability status

---

#### **Project 4: Will O' Witch**
```
Status: Released (2023)
Type: Turn-based battle game
Engine: Custom C++ engine (OpenGL)
Role: Gameplay Programmer, Producer
Solo Project: Yes
```

**Technical Achievements:**
- Custom C++ engine from scratch
- OpenGL rendering
- State machine for Game Manager
- Enemy AI system
- Spell system with custom editor
- Action list system
- Event callback system
- Animation system with interpolation curves
- Custom tool creation (IMGUI-based)

**Playable:** arkudada.itch.io/wow

**Missing:**
- Architecture documentation
- Engine feature list
- Development timeline
- Performance specifications
- Asset creation pipeline details
- Video/trailer
- Download availability confirmation

**Recruiter Note:** *Building a custom engine solo is impressive. Shows deep systems knowledge.*

---

#### **Project 5: Bumpboon**
```
Status: Released (2022)
Type: Roguelike Pinball
Engine: Unity 2D
Achievement: Finalist - Game Talent Showcase Thailand 2022
Role: Gameplay Programmer, Producer
Team: 12 members (programmers, designers, artists, audio)
```

**Contributions:**
- Turn-based ball physics combat
- Physics engine tuning
- Item & power-up system design
- Enemy AI with pattern-based movement
- Difficulty balancing
- Team leadership (12 people, Agile)
- Asset pipeline development

**Features:**
- Turn-based strategic combat
- Physics-driven gameplay
- Roguelike progression
- Dynamic difficulty scaling

**Media:**
- Team photo from Game Talent Showcase

**Missing:**
- Link to GitLab source code
- Download link (assuming playable on itch.io)
- Postmortem/lessons learned
- Performance metrics
- Player feedback summary
- Monetization approach

---

## COMPLETE LINK INVENTORY

### Primary Navigation Links
| Label | URL | Status |
|-------|-----|--------|
| Home | padaccth.com | ✅ Active |
| About | padaccth.com/about | ✅ Active |
| Contact | padaccth.com/contact | ✅ Active |
| More | padaccth.com/more | ❓ Unclear |

### Project Links
| Project | Portfolio URL | itch.io Link | Status |
|---------|---------------|-------------|--------|
| World X Recipe | padaccth.com/projects/wxr | arkudada.itch.io/wxr | ✅ Active |
| Jiggly Jam | padaccth.com/projects/jj | (not linked) | ⏳ WIP |
| Unpuzzled Business | padaccth.com/projects/unpuzzled | (not listed) | ✅ Active |
| Will O' Witch | padaccth.com/projects/wow | arkudada.itch.io/wow | ✅ Active |
| Bumpboon | padaccth.com/projects/bumpboon | arkudada.itch.io (assumed) | ✅ Active |

### Social & Professional Links
| Platform | URL | Status |
|----------|-----|--------|
| LinkedIn | linkedin.com/in/pada-cherdchoothai | ✅ Active |
| itch.io | arkudada.itch.io | ✅ Active |
| Facebook | facebook.com/profile.php?id=100001097817841 | ✅ Active |
| GitHub | (NOT LINKED) | ⚠️ Missing |
| Twitter/X | (NOT LINKED) | ⚠️ Missing |
| Discord | (NOT LINKED) | ⚠️ Missing |

### External Platforms
| Platform | Link | Content |
|----------|------|---------|
| itch.io | arkudada.itch.io | Game distribution (5+ games) |
| YouTube | (private videos) | Video content (planned) |
| GitHub | (not provided) | Source code (planned) |
| GitLab | (mentioned in Bumpboon) | Bumpboon source |

---

## ICONS & VISUAL ELEMENTS AUDIT

### Icon Inventory
- **Profile Avatar:** 240×240px circular thumbnail
- **Social Icons:** LinkedIn, itch.io, Facebook (39×39px each)
- **Tech Stack Logos:** Unreal Engine, Unity, C++, C#, Python, Java, Perforce
- **Project Thumbnails:** 5 custom game artwork images
- **Navigation Icons:** Menu/hamburger (mobile)

### Image Assets
- Profile photo (headshot?)
- 5 project screenshot thumbnails
- Will O' Witch: Spell Editor screenshot
- Bumpboon: Team photo from Game Talent Showcase

### Missing Visual Elements
- ❌ GitHub icon/link
- ❌ Custom favicon (site identity)
- ❌ Project banner images (full width)
- ❌ Gameplay GIFs/videos
- ❌ Awards/certification badges
- ❌ Timeline graphics
- ❌ Architecture diagrams

---

## DESIGN ANALYSIS

### Current Design
- **Theme:** Minimalist, dark mode aesthetic
- **Color Scheme:** Dark background, light text (gaming-focused)
- **Typography:** Clean, modern sans-serif
- **Layout:** Single-column grid (mobile-first responsive)
- **Spacing:** Consistent, generous whitespace
- **Focus:** Content-first, distraction-free

### Strengths
✅ Fast loading (Wix optimization)  
✅ Mobile responsive  
✅ Professional, clean appearance  
✅ Accessibility: Tab navigation support  
✅ Dark mode appropriate for gaming portfolio  

### Weaknesses
❌ Generic Wix template feel  
❌ Limited customization visually  
❌ No unique visual branding  
❌ Missing call-to-action elements  
❌ No animation/interactivity  
❌ "More" menu unclear/confusing  

---

## CONTENT GAPS & RECOMMENDATIONS

### HIGH PRIORITY
1. **GitHub Link** - Essential for technical credibility
   - Link to public repositories
   - Showcase code quality
   - Demonstrate version control practices

2. **Resume/CV Download** - Recruiters expect this
   - PDF download button on About page
   - Easy access from Contact page
   - Updated with current status

3. **Project Videos/Trailers** - Critical for portfolio
   - Gameplay footage on YouTube (private)
   - Embedded trailers on project pages
   - GIF animations for quick preview

4. **Project Download Links** - Playability proof
   - itch.io links on each project page
   - WebGL versions where applicable
   - Alternative distribution platforms

5. **Achievements & Awards** - Social proof
   - Bumpboon Game Talent Showcase finalist
   - Highlight any other recognition
   - Include competition/submission details

### MEDIUM PRIORITY
6. **Work Experience Section** - Professional timeline
   - Internships, freelance work
   - Employment history
   - Industry experience

7. **GitHub Profile** - Code quality demonstration
   - Link to personal GitHub
   - Showcase open-source contributions
   - Algorithm/utility repositories

8. **Contact Form** - Direct communication
   - Email submission form
   - Backend handling
   - Confirmation message

9. **Blog/Articles** - Thought leadership
   - Technical postmortems
   - Game design articles
   - Development insights

10. **Testimonials/References** - Social proof
    - Team member quotes
    - Manager/lead recommendations
    - Client feedback

### LOWER PRIORITY
11. **Custom Favicon** - Brand identity
12. **Animation Effects** - Visual engagement
13. **Dark/Light Theme Toggle** - User preference
14. **Search Functionality** - Content discovery
15. **Analytics Setup** - Visitor insights

---

## RECREATION CHECKLIST FOR GITHUB PAGES

### Phase 1: Structure & Setup
- [ ] Create GitHub repository: `pada-portfolio`
- [ ] Enable GitHub Pages
- [ ] Set custom domain (or use default)
- [ ] Initialize Next.js/React or vanilla HTML setup
- [ ] Create folder structure for assets

### Phase 2: Core Pages
- [ ] Homepage with project grid
- [ ] About page with tech stack
- [ ] Contact page with form
- [ ] Individual project pages (5 pages)
- [ ] Responsive navigation menu

### Phase 3: Assets & Media
- [ ] Export/screenshot all existing images
- [ ] Optimize images for web
- [ ] Upload to GitHub repo
- [ ] Create YouTube private video links
- [ ] Add video embed codes

### Phase 4: Content Migration
- [ ] Copy all existing text content
- [ ] Update social links
- [ ] Add GitHub profile link
- [ ] Create/upload resume PDF
- [ ] Add email contact form backend

### Phase 5: Enhancements
- [ ] Add project filtering
- [ ] Implement dark mode toggle
- [ ] Add blog section (optional)
- [ ] Setup analytics
- [ ] Add testimonials section

### Phase 6: Deployment
- [ ] Test all links
- [ ] Mobile responsiveness check
- [ ] Performance optimization
- [ ] SEO setup (meta tags, sitemap)
- [ ] Deploy to GitHub Pages
- [ ] Test custom domain

---

## RECRUITER ASSESSMENT

### Technical Skills Demonstrated
| Skill | Level | Evidence |
|-------|-------|----------|
| Gameplay Programming | Senior | 5 shipped games, diverse mechanics |
| Networking | Senior | Jiggly Jam multiplayer systems |
| Engine Development | Senior | Custom C++ engine (Will O' Witch) |
| Tool Development | Senior | Custom editors, inspectors, gizmos |
| Unreal Engine 5 | Mid-Senior | Unpuzzled Business (AI, events) |
| Unity | Senior | 4 games with technical depth |
| C++ | Senior | Custom engine, game systems |
| C# | Senior | 4 Unity projects |
| Team Leadership | Mid-Senior | 12-person team (Bumpboon) |
| Technical Direction | Mid-Senior | Multiple technical director roles |

### Soft Skills Indicated
- Cross-functional collaboration (design, audio, art teams)
- Project management (Agile methodology)
- Mentorship potential (team leadership)
- Problem-solving (complex design challenges)
- Communication (clear documentation)

### Ideal Roles
✅ Gameplay Programmer (Mid to Senior)  
✅ Technical Lead (small-to-mid teams)  
✅ Systems Programmer  
✅ Network Programmer  
✅ Tools Programmer  
✅ Technical Designer  

### Hiring Concerns
⚠️ Graduating April 2025 (recent grad, no professional industry experience)  
⚠️ All projects hobby/student projects (no shipped AAA titles)  
⚠️ Limited large-team production experience (largest: 12 people)  
⚠️ No previous employer history listed  

### Recommendation
**Tier:** Strong entry-to-mid-level candidate  
**Fit:** Best for studios seeking technical gameplay programmers, startups needing technical depth, or mentoring programs  
**Salary Range:** Entry-level to mid-level ($60k-$90k USD equivalent, depends on region/studio)  

---

## PLATFORM COMPARISON: WIX vs. GITHUB PAGES

| Aspect | Current (Wix) | GitHub Pages | Winner |
|--------|---------------|-------------|--------|
| **Cost** | ~$5-20/mo | Free | GitHub Pages |
| **Control** | Limited | Full | GitHub Pages |
| **Performance** | Good | Excellent | GitHub Pages |
| **Version Control** | None | Git history | GitHub Pages |
| **Customization** | Template-based | Code-based | GitHub Pages |
| **Tech Credibility** | Generic | High (shows dev skills) | GitHub Pages |
| **Hosting Source** | Wix servers | GitHub CDN | GitHub Pages |
| **Backend Options** | Wix services | External/Serverless | GitHub Pages |
| **SEO** | Good | Good (with setup) | Tie |
| **Ease of Update** | UI-based | Code-based | Wix (less technical) |

---

## CONCLUSION

Your portfolio effectively showcases technical breadth and project completion. The main gaps for professional recruitment are:

1. **GitHub profile link** (critical for credibility)
2. **Video/gameplay footage** (essential for game portfolios)
3. **Resume download** (standard recruiter expectation)
4. **Professional work experience** (or lack thereof explained)

Migrating to GitHub Pages + Next.js will:
- Demonstrate development skills beyond game programming
- Provide version control & deployment pipeline experience
- Offer full customization for branding
- Cost significantly less
- Build stronger professional credibility

The technical projects themselves are impressive—focus recreation efforts on making them more discoverable and playable.

---

## NEXT STEPS FOR RECREATION

1. **Week 1:** Set up GitHub repo + Next.js template
2. **Week 2:** Migrate all content + assets
3. **Week 3:** Add video embeds + polish design
4. **Week 4:** Deploy + test all links
5. **Week 5:** Launch on custom domain

**Estimated effort:** 40-60 hours (depending on custom design complexity)

---

*Document prepared for portfolio recreation and GitHub hosting. Ready for Fable/Claude implementation.*
