const app = require('./index.js');

// const app = express(); // Removed because app is imported from index.js
const PORT = process.env.PORT || 3000;



app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

