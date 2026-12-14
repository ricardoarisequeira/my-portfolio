# My Portfolio

Welcome to my personal portfolio repository! This project showcases my work and skills as a software engineer, designed and developed using React and Tailwind CSS.

## Overview

This portfolio is a reflection of my journey and expertise in software development. It highlights my professional experiences, educational background, and projects that I have worked on. The application is built with React for a dynamic user interface and styled with Tailwind CSS for a modern and responsive design.

## Features

- **Responsive Design**: Ensures optimal viewing experience across a wide range of devices.
- **Interactive UI**: Built with React to provide a seamless and engaging user experience.
- **Modern Styling**: Utilizes Tailwind CSS for efficient and customizable styling.

## Getting Started

To run this project locally, follow these steps:

1. **Clone the repository**:

   ```bash
   git clone https://github.com/yourusername/my-portfolio.git
   ```

2. **Navigate to the project directory**:

   ```bash
   cd my-portfolio
   ```

3. **Install dependencies**:

   ```bash
   npm install
   ```

4. **Start the development server**:

   ```bash
   npm run dev
   ```

5. **Open your browser** and visit `http://localhost:3000` to view the portfolio.

## Hosting and releases

Netlify hosts the site: site `ricardosequeira`, connected to this repo. Netlify builds every deploy
itself; there is no deploy workflow here.

| Branch | Where it goes |
|---|---|
| `staging` | https://staging--ricardosequeira.netlify.app |
| `main` | https://ricardoarisequeira.com (the live site) |
| A pull request | Its own deploy preview, `https://deploy-preview-<number>--ricardosequeira.netlify.app` |

- **Changes** go into `staging` through pull requests. CI (`.github/workflows/ci.yml`) runs lint and
  build on every pull request.
- **Releasing** to the live site: open a pull request from `staging` into `main` and merge it.
  Netlify does not build a preview for it (its commit already built on `staging`; see `netlify.toml`).
- **Which version is live:** `/version.json` on each site returns the commit it was built from,
  for example `{"commit": "…", "branch": "staging", "context": "branch-deploy"}`. Agent Office reads
  the staging one to show when a merged pull request is live.

## Technologies Used

- **React**: JavaScript library for building user interfaces.
- **Tailwind CSS**: Utility-first CSS framework for styling.
- **Vite**: Next-generation frontend tooling for fast development.

## Contributing

Contributions are welcome! If you have suggestions or improvements, feel free to open an issue or submit a pull request.

## License

This project is open-source and available under the [MIT License](LICENSE).

## Contact

For any inquiries or feedback, please reach out to me at [ricarisequeira@gmail.com](mailto:ricarisequeira@gmail.com).

Thank you for visiting my portfolio!
