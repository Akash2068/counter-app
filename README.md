# Counter App - React Application

A modern, responsive React application that allows users to increment/decrement a counter, add values to a list, and sort the list in ascending or descending order.

## ✨ Features

### Core Functionality
- **Counter Management**: Increment/decrement with + and - buttons
- **Smart Validation**: Counter cannot go below 0
- **List Addition**: Add current counter value to list (only if > 0)
- **Auto-reset**: Counter automatically resets to 0 after adding to list

### List Management
- **Dynamic Display**: Shows all added numbers in a responsive grid
- **Sorting**: Toggle between ascending (↑) and descending (↓) order
- **Visual Indicators**: Highest and lowest numbers are highlighted with badges
- **Statistics**: Display total count, highest, and lowest values

### Bonus Features
- **localStorage Persistence**: Your list survives page refreshes
- **Reset Functionality**: Clear the entire list with one click
- **Responsive Design**: Works perfectly on all device sizes
- **Modern UI**: Beautiful gradients, shadows, and hover effects

## 🚀 Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm (comes with Node.js)

### Installation

1. **Clone or download** this project to your local machine

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm start
   ```

4. **Open your browser** and navigate to `http://localhost:3000`

### Available Scripts

- `npm start` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm run eject` - Ejects from Create React App (one-way operation)

## 🎯 How to Use

### Counter Section
1. Use the **+** button to increment the counter
2. Use the **-** button to decrement (won't go below 0)
3. Click **"Add to List"** to add the current number to your list
4. The counter automatically resets to 0 after adding

### List Section
1. **Sort Button**: Click to toggle between ascending and descending order
2. **Reset List**: Clear all numbers from the list
3. **Visual Feedback**: Highest numbers show green badges, lowest show red badges
4. **Statistics**: View total count, highest, and lowest values below the list

## 🎨 Design Features

- **Modern UI**: Clean, professional design with gradient backgrounds
- **Responsive Layout**: Adapts to all screen sizes (desktop, tablet, mobile)
- **Interactive Elements**: Hover effects, smooth transitions, and visual feedback
- **Color Coding**: Different colors for different button types and states
- **Accessibility**: Proper contrast ratios and disabled states

## 📱 Responsive Design

The application is fully responsive and works on:
- **Desktop**: Full layout with optimal spacing
- **Tablet**: Adjusted layout for medium screens
- **Mobile**: Stacked layout for small screens

## 🚀 Deployment

### Deploy to Vercel

1. **Push to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Connect to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Sign in with GitHub
   - Import your repository
   - Deploy automatically

### Build for Production

```bash
npm run build
```

This creates a `build` folder with optimized production files.

## 🛠 Technical Details

- **Framework**: React 18 with modern hooks
- **State Management**: React useState and useEffect
- **Styling**: Custom CSS with modern design patterns
- **Data Persistence**: localStorage for list data
- **Build Tool**: Create React App
- **Browser Support**: Modern browsers (ES6+)

## 📁 Project Structure

```
counter-app/
├── public/
│   └── index.html          # Main HTML file
├── src/
│   ├── App.js              # Main application component
│   ├── App.css             # Application styles
│   └── index.js            # React entry point
├── package.json            # Dependencies and scripts
└── README.md               # This file
```

## 🔧 Customization

### Styling
- Modify `src/App.css` to change colors, fonts, and layout
- Update button styles, gradients, and animations
- Adjust responsive breakpoints for different screen sizes

### Functionality
- Add new features in `src/App.js`
- Implement additional validation rules
- Add more sorting options or list management features

## 🤝 Contributing

Feel free to:
- Report bugs or issues
- Suggest new features
- Submit pull requests
- Improve the documentation

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

Built with React and modern web technologies. Special thanks to the React community for excellent documentation and tools.

---

**Happy Coding! 🎉** 