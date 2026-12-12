# Gaurav Patil — Portfolio Website

A responsive, static portfolio website for internship applications. It uses plain HTML, CSS and JavaScript, so there is no build step and no framework installation required.

## 1. Personalise your details first

Open `config.js` and add your real contact details:

```js
window.PORTFOLIO_CONFIG = {
  name: "Gaurav Shahaji Patil",
  email: "your-real-email@example.com",
  phone: "+91XXXXXXXXXX", // optional
  location: "Pune / Mumbai / Remote, India",
  linkedin: "https://www.linkedin.com/in/your-profile/",
  github: "https://github.com/your-username",
  resumeUrl: "assets/Gaurav_Patil_Resume.pdf",
  projectLinks: {
    surekh: "https://github.com/your-username/surekh-ai",
    edgelitenet: "https://github.com/your-username/edgelitenet",
    clipforge: "https://github.com/your-username/clipforge"
  }
};
```

Only add URLs that actually exist and are public. If you do not have a public project repository yet, leave that field blank; the project card will not show a broken link.

## 2. Add your resume

Copy your final PDF resume into the `assets` folder and use its exact filename in `resumeUrl`. The resume button will then open the PDF. Until you add it, the button directs visitors to the contact section.

## 3. Preview locally

You can double-click `index.html`, or run a local server from this folder:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## 4. Publish for free with GitHub Pages

1. Create a public GitHub repository, for example `gaurav-portfolio`.
2. Upload `index.html`, `styles.css`, `script.js`, `config.js`, `README.md` and the `assets` folder.
3. Open the repository's **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)`, then save.
6. GitHub will show your public website URL after deployment. It usually looks like `https://your-username.github.io/gaurav-portfolio/`.

You can also deploy the folder with Netlify Drop. A custom domain is optional and normally costs money; the free hosting URL is enough to share in internship applications.

## Content accuracy notes

- No college name, CGPA, phone number, email address, social profile, repository URL or performance metric has been invented.
- Project stages are labelled as in development, research/development or prototype concept to avoid presenting unfinished work as completed production software.
- Update the project descriptions and stage labels whenever your implementation changes.
