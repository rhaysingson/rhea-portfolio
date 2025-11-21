# Rhea Portfolio

A professional portfolio website showcasing skills, experience, and achievements as a Full Stack Software Engineer and competitive athlete.

## About

This portfolio highlights:
- **Industrial Engineering Background**: Graduated with strong analytical and problem-solving skills
- **Full Stack Development**: Expertise in both frontend (Angular, React) and backend (Node.js, Python, Java) technologies
- **Athletic Achievements**: Podium finishes in 5km, 10km, 12km, and 16km running competitions

## Technologies Used

- **Frontend**: Angular 17, TypeScript, Angular Material UI
- **Styling**: Material Design Components, Custom CSS
- **Icons**: Material Icons
- **Build Tool**: Angular CLI

## Project Structure

```
src/app/
├── components/
│   ├── header/           # Navigation header with smooth scrolling
│   ├── hero/            # Landing section with introduction
│   ├── about/           # Background and highlights
│   ├── skills/          # Technical and soft skills
│   ├── experience/      # Work experience and education
│   ├── achievements/    # Running and professional awards
│   └── contact/         # Contact form and social links
├── app.component.*      # Main app component
└── app.config.ts        # App configuration with Material setup
```

## Features

- ✨ Modern, responsive design
- 🎨 Material UI components and icons
- 📱 Mobile-friendly layout
- 🎯 Smooth scroll navigation
- 🏃 Dedicated achievements section for running podiums
- 💼 Professional experience timeline
- 📧 Contact form with validation
- 🎭 Tabbed interface for different achievement categories

## Development

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

```bash
npm install
```

### Development Server

```bash
npm start
```

Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

### Build

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

## Customization

To customize this portfolio for your own use:

1. **Personal Information**: Update the content in each component (hero, about, experience, etc.)
2. **Skills**: Modify the `skillCategories` array in `skills.component.ts`
3. **Experience**: Update the `experiences` and `education` arrays in `experience.component.ts`
4. **Achievements**: Update running times and professional awards in `achievements.component.ts`
5. **Contact Info**: Update social links and contact details in `contact.component.ts` and `hero.component.ts`
6. **Colors**: Customize the theme in `styles.css` by modifying the CSS variables
7. **Profile Image**: Replace the placeholder in `hero.component` with your own image

## Contact

- Email: your.email@example.com
- LinkedIn: [Your LinkedIn]
- GitHub: [Your GitHub]

## License

This project is open source and available for personal use.
