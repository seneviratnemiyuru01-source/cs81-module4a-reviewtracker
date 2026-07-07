// Weekly reading log
// Stores every reading session as an object inside an array.
const readingLog = [
  { day: "Monday", book: "Dune", minutes: 30 },
  { day: "Tuesday", book: "1984", minutes: 20 },
  { day: "Wednesday", book: "Dune", minutes: 25 },
  { day: "Thursday", book: "The Hobbit", minutes: 40 },
  { day: "Friday", book: "1984", minutes: 15 }
];

// This function performs an addition process of a reading entry to the reading log. 
// It accepts the day, book title, minutes read and then stores in the array. 

// Adds a new reading entry to the log
function addReadBook(day, book, minutes) {
// Creates a new object using the values recorded in the function. 
  const newEntry = { day, book, minutes };
  // Adds the new reading entry to the end of the reading log.
  readingLog.push(newEntry);
}  



// This function calculates the total number of minutes to read books. 
// It loops through each entry in the reading log and returns the total. 
// Returns total minutes spent reading all week

function totalReadingMinutes(log) {
  // Initializes a variable that will keep track of the entire reading time. 
  let total = 0;
  // Loops through each reading entry stored in the array. 
  for (let entry of log) {
    // Adds the minutes from the current reading session to the running total. 
    total += entry.minutes;
  } 
  return total;
}

// This function decides which book appears the most often in the reading log. 
// It counts each book and returns the book title of the book with the highest count. 
// Returns the book that appeared the most frequently. 
// Loops through every reading entry stored in the array. 

// Improvement: This function could be upgraded to return every tied book instead of only one if multiple books have the same highest count. 

function mostReadBook(log) {
  // Creates an object to count the total occurences of each book.
  const bookCounts = {};
  for (let entry of log) {
    // Checks whether the current book is contained in the count. 
    if (!bookCounts[entry.book]) {
      bookCounts[entry.book] = 1;
    } else {
      // Increases the count when the same book appears again. 
      bookCounts[entry.book]++;
    }
  }

  let maxBook = null;
  let maxCount = 0;
  for (let book in bookCounts) {
    if (bookCounts[book] > maxCount) {
      maxBook = book;
      maxCount = bookCounts[book];
    }
  }
  // Returns the book with the highest number of reading entries. 
  return maxBook;
}


// This function prints each day's reading insights. 
// It displays the day, minutes read and the title of the book for each entry. 
// Prints a summary of minutes read per day
function printDailySummary(log) {
  for (let entry of log) {
    console.log(`${entry.day}: ${entry.minutes} mins reading "${entry.book}"`);
  }
}

// Example usage
addReadBook("Saturday", "Dune", 50);
printDailySummary(readingLog);
console.log("Total minutes read:", totalReadingMinutes(readingLog));
console.log("Most read book:", mostReadBook(readingLog));

// Test case 
addReadBook("Sunday", "Harry Potter", 35);
printDailySummary(readingLog);