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
        //A constant called form is created which selects registration_form from the DOM
        const form = $("#registration_form");
        //If node is null this code below will make the form the parent node and it will be inserted before the ul
        form.parentNode.insertBefore(ul, form);
    }
    //If the node is not empty the node will replace the ul
    else {
        node.parentNode.replaceChild(ul, node);
    }
}

/*A constant called processEntires is created. It creates constants firstName, lastName, email, phone, address, city, postcode, terms and an empty array called msgs
  Each constant is assigned to the element in the DOM with its corresdonding ID. For example firstName is assigned to the element with the ID first_name and so on with
  the other elements*/
const processEntries = evt => {
    evt.preventDefault();
    const firstName = $("#first_name");
    const lastName = $("#last_name");
    const email = $("#email_address");
    const phone = $("#phone");
    const address = $("#address_1");
    const city = $("#city");
    const postcode = $("#postcode");
    const comments = $("#comments");
    const terms = $("#terms");
    const msgs = [];

    //IF statement is created to say if the value in firstName is empty add the following text to the empty array msgs
    if (firstName.value === "") {
        msgs[msgs.length] = "Please enter your first name";
    }
    //IF statement is created to say if the value in lastName is empty add the following text to the empty array msgs
    if (lastName.value === "") {
        msgs[msgs.length] = "Please enter your last name";
    }
    //IF statement is created to say if the value in email is empty add the following text to the empty array msgs
    if (email.value === "") {
        msgs[msgs.length] = "Please enter your email address";
    }
    //IF statement is created to say if the value in phone is empty add the following text to the empty array msgs
    if (phone.value === "") {
        msgs[msgs.length] = "Please enter your phone number";
    }
    //IF statement is created to say if the value in address is empty add the following text to the empty array msgs
    if (address.value === "") {
        msgs[msgs.length] = "Please enter the first line of your address"
    }
    //IF statement is created to say if the value in city is empty add the following text to the empty array msgs
    if (city.value === "") {
        msgs[msgs.length] = "Please enter the city"
    }
    //IF statement is created to say if the value in postcode is empty add the following text to the empty array msgs
    if (postcode.value === "") {
        msgs[msgs.length] = "Please enter your postcode"
    }
    //IF statement is created to say if the value in comments is empty add the following text to the empty array msgs
    if (comments.value === "") {
        msgs[msgs.length] = "Please enter a comment, if you have no comments please enter N/A"
    }
    //IF statement is created to say if the box is not checked for terms add the following text to the empty array msgs
    if (terms.checked === false) {
        msgs[msgs.length] = "You must agree to the terms of service";
    }
    //If there are no error messages, the form will be submitted
    if (msgs.length === 0) {
        $("#registration_form").submit();
    }
    //If there are error messages, display the messages.
    else {
        displayErrorMsgs(msgs);
    }
};

//A constant called resetForm is created 
const resetForm = () => {
    //This will clear all the values in the form
    $("#registration_form").reset();
    //This will remove all of the ul elements from the page when the function is called
    $(".messages").remove();
    //This will set the focus back to the field with the ID first_name
    $("#first_name").focus();
};

/*Adds an event handler to the document
  Once all the of contents of the DOM have been loaded the following functions can be called*/
document.addEventListener("DOMContentLoaded", () => {
    //Once the register button is clicked, execute the function associated with processEntries
    $("#registration_form").addEventListener("submit", processEntries);
    //One the reset_form button is clicked, the function resetForm is executed
    $("#reset_form").addEventListener("click", resetForm);
    //This will set the focus back to the field with the ID first_name
    $("#first_name").focus();
});