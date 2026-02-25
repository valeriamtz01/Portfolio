// Part 3: Dynamic content using JavaScript. Requirements:
// • Create a function to validate user’s input. This function should:
    // o Enforce a 160-character limit per tweet
    // o If the limit is exceeded, prevent submission by disabling the ‘tweet’ button
    // CSCI 3342
    // Project #1
    // o Use the text in the label to show a clear message about this 160-char limit
// • Create another function that is called every time users enter text in the textArea.
    // This function should:
    // o Update the label where you display the number of remaining characters.


// get elements from html (variables connect js to html elements to control them dynamically)
const tweetInput = document.getElementById("tweet-input");
const tweetBtn = document.getElementById("tweetBtn");
const charCount = document.getElementById("char-count");

const maxChars = 160; // setting the maximum allowed characters per tweet

//function to update character counter
//runs every time the user types in the textarea (calculating how many characters are left and updating label on screen)
function updateCharCount() {
    const current = tweetInput.value.length; //gets how many characters are currently types
    const remaining = maxChars - current; //subtracting types characters from max limit
    
    validateTweet(remaining); //call validation function to check if user exceeds the 160 character limit and updating label
}

//function validate user's input 
//checks if user has exceeded character limit
function validateTweet(remaining) {
    if (remaining < 0)
    {
        tweetBtn.disabled = true; //disabled button so it can't be clicked
        charCount.textContent = "Character limit exceeded!"; //change the label to show an error message
        charCount.style.color = "red"; //change text color to red for warning
    }
    else
    {
        tweetBtn.disabled = false; //within limit, enable button
        charCount.textContent = remaining + " characters remaining"; //updates text inside character counter label
        charCount.style.color = "black"; //reset label color back to normal
    }
}

//event listener
//listens for when the user types inside the textarea
//every time user types or deletes the functino updateCharCount() runs automatically
tweetInput.addEventListener("input", updateCharCount);