# AI Security Engineer

From IT to AI security: secure cloud platforms, pipelines and Kubernetes first, then GenAI apps,
RAG and AI agents. Interactive notebook-style lessons, built to make you job ready, with a
certification map (Security+, AZ-500, SC-200, SecAI+ and more).

**Live site:** https://gradlabs.in/learn/ai-security/

## How the site is built

Plain HTML, CSS and JavaScript, with no build step. The notebook look and the shared features come from
[study-notebook-design](https://github.com/mo-ri-ch/study-notebook-design).

```
index.html          home page, the certification map and the path of lessons
lessons/            one page per lesson
assets/course.js    this course's lesson list and the certifications each lesson helps with
assets/sec.js       this course's activities (sorting, practice problems, certification map)
assets/sec.css      their styles
```

To preview locally, run `python -m http.server` in this folder and open http://localhost:8000.
