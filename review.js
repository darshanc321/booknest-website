"use strict";
//A constant called $ is created which makes selecting DOM elements easier
const $ = selector => document.querySelector(selector);
//A constant called displayErrorMsgs is created
const displayErrorMsgs = msgs => {
    //A constant ul element is created and stored in memory
    const ul = document.createElement("ul");
    //A class called messages is created and added to the ul that was created and stored in memory. This is used for styling
    ul.classList.add("messages");
    //A for loop is created. This means for each message of messages
    for (let msg of msgs) {
        //Creates a constant called li. The li element is created and stored in memory
        const li = document.createElement("li");
        //A constant called text is created and a text node called msg is created
        const text = document.createTextNode(msg);
        //text is appended as the child element to li
        li.appendChild(text);
        //li is appended as the child element to ul
        ul.appendChild(li);
    }
    
    //A constant called node is created which will select the element with the class messages from the DOM
    const node = $(".messages");
    //IF statement which says if the ul is null (ul is empty) call the following function
    if (node === null) {
        //A constant called form is created which selects review_form from the DOM
        const form = $("#review_form");
        //If node is null this code below will make the form the parent node and it will be inserted before the ul
        form.parentNode.insertBefore(ul, form);
    }
    //If the node is not empty the node will replace the ul
    else {
        node.parentNode.replaceChild(ul, node);
    }
}

//A constant called processEntries is created 
const processEntries = evt => {
    //A constant called email is created and it selects the element with the ID email_address in the DOM
    evt.preventDefault();
    //A constant called firstName is created and it selects the element with the ID first_name in the DOM
    const firstName = $("#first_name");
    //A constant called lastName is created and it selects the element with the ID last_name in the DOM
    const lastName = $("#last_name");
    //A constant called review is created and it selects the element with the ID review in the DOM
    const review = $("#review");
    //A constant called msgs is created and it is assigned to an empty array
    const msgs = [];

    //IF statement is created to say if the value in firstName is empty add the following text to the empty array msgs
    if (firstName.value === "") {
        msgs[msgs.length] = "Please enter your first name";
    }
    //IF statement is created to say if the value in lastName is empty add the following text to the empty array msgs
    if (lastName.value === "") {
        msgs[msgs.length] = "Please enter your last name";
    }
    //IF statement is created to say if the value in review is empty add the following text to the empty array msgs
    if (review.value === "") {
        msgs[msgs.length] = "Please enter a review"
    }
    //If there are no error messages, the form will be submitted 
    if (msgs.length === 0) {
        $("#review_form").submit();
    }
    //If there are error messages, display the messages.
    else {
        displayErrorMsgs(msgs);
    }
};

/*Adds an event handler to the document
  Once all the of contents of the DOM have been loaded the following functions can be called*/
document.addEventListener("DOMContentLoaded", () => {
    //This will submit the form
    $("#review_form").addEventListener("submit", processEntries);
    //This will set the focus back to the first_name field
    $("#first_name").focus();
});