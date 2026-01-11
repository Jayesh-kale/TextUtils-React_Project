# TextUtils - Text Analysis & Manipulation Tool

A powerful and intuitive React-based web application for text analysis, manipulation, and transformation. TextUtils provides essential tools for processing and analyzing text with an elegant user interface and seamless dark/light mode support.

## 🎯 Features

- **Text Analysis**: Get detailed statistics about your text (word count, character count, reading time, etc.)
- **Text Transformation**: Convert text to uppercase, lowercase, alternate case, and more
- **Text Manipulation**: Remove extra spaces, copy to clipboard, and various formatting options
- **Dark/Light Mode**: Toggle between dark and light themes for comfortable reading
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Real-time Processing**: Instant text analysis and transformation
- **Clean UI**: Intuitive and user-friendly interface with modern styling

## 🚀 Technologies Used

- **React** - Frontend library for building interactive UI
- **Bootstrap** - Responsive CSS framework
- **CSS3** - Custom styling and animations
- **JavaScript ES6+** - Modern JavaScript features

## 📦 Project Structure

```
TextUtils/
├── public/              # Static files
├── src/
│   ├── Components/      # React components
│   │   ├── Navbar.js    # Navigation bar
│   │   ├── TextArea.js  # Text input component
│   │   └── MapComponent.js
│   ├── App.js           # Main App component
│   ├── App.css          # App styling
│   ├── Table.js         # Text analysis table
│   └── index.js         # Entry point
├── package.json         # Project dependencies
└── README.md            # Project documentation
```

## 🔧 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm (v6 or higher)

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR-USERNAME/TextUtils.git
   cd TextUtils
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```
   The app will open at [http://localhost:3000](http://localhost:3000)

## Available Scripts

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

### `npm test`

Launches the test runner in the interactive watch mode.

## 🚀 Deployment

This project can be deployed on various platforms:

### GitHub Pages
1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json:
   ```json
   "homepage": "https://YOUR-USERNAME.github.io/TextUtils"
   ```
3. Add scripts to package.json:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d build"
   ```
4. Deploy: `npm run deploy`

### Netlify
1. Connect your GitHub repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `build`
4. Auto-deploys on every push

### Vercel
1. Import your GitHub repository
2. Vercel automatically detects React and configures it
3. Auto-deploys on every push

## 📝 How to Use

1. Enter or paste any text in the text area
2. View real-time statistics and analysis
3. Use transformation tools to modify text
4. Toggle dark/light mode for comfortable viewing
5. Copy results with one click

## 🎨 Dark Mode

TextUtils includes a built-in dark mode toggle in the navigation bar. Switch between light and dark themes with a single click!

## 🤝 Contributing

Contributions are welcome! To contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

- **Jayesh Kale** - [GitHub Profile](https://github.com/YOUR-USERNAME)

## 📧 Contact

For questions or feedback, feel free to reach out at jayeshkalepathardi@gmail.com

## 🙏 Acknowledgments

- Create React App team for the excellent boilerplate
- Bootstrap for the responsive CSS framework
- React community for amazing libraries and resources

---

**Made with ❤️ by Jayesh Kale**
