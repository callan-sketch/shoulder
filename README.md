# Shoulder short courses

Core Learning short courses on the shoulder for physiotherapists. Built on the same
pattern as `ai-ethics`: **stand-alone short courses, not modules**. Each course has its
own courseId, quiz and certificate, and is internally a one-module course.

## Two tracks

| Track | Organised by | Courses |
|---|---|---|
| `sport` | A sport or movement (what the athlete does) | Throwing (first), Swimmer's, CrossFit, Lifter's, Pull-Ups, Climber's |
| `injury` | A specific injury (what is injured) | Impingement, Rotator Cuff Strains and Tears, Labral Tears |

The home page keeps the tracks apart by layout and by light against dark, not by hue alone.

Every course covers assessment, diagnosis, treatment, rehabilitation and return to sport.

## Decisions

- First author: Dr Megan Dutton. Course developer: Chris Allan. Megan to approve her bio before launch.
- Every course opens with a shared primer: **Shoulder applied biomechanics**.
- Pull-Ups and Climber's stay separate courses.
- Address: `shoulder.corelearning.co.za`.

## Files

- `index.html`: home page, built from `assets/courses.js`
- `assets/courses.js`: single source of truth (ids, titles, descriptions, track, status)
- `assets/site.css`: Core Learning design system, copied from `ai-ethics`
- `assets/images/`: images (hero labels are live text in `index.html`, not part of the picture)

Add a course by adding one entry to `COURSES`. Open it by deleting its `status` line;
the button then links to `login.html`, so build that page first.

## Still to do

1. Confirm prices, CEUs and course order. Nothing about price or CEUs is shown yet.
2. Write the shared primer, then build the Throwing Shoulder: course page, written guide, activity, PDF, quiz.
3. Add `login.html`, `dashboard.html`, `terms.html`, `privacy.html`.
4. Add `CNAME` (`shoulder.corelearning.co.za`) once its DNS record exists at GoDaddy.
5. Wire up payments, signups, tracker and the hub card.
