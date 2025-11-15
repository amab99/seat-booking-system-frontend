
function whichBrowser() {

    /* Define which browser is used by the user and display it on the site. */

    navigatorObject = window.navigator
    var browserType, userAgent = navigator.userAgent;

    /* The order of the browser search is important here. */
    if (userAgent.indexOf("Firefox") > -1) {
        browserType = "Mozilla Firefox";
        // "Mozilla/5.0 (X11; Ubuntu; Linux x86_64; rv:61.0) Gecko/20100101 Firefox/61.0"
    } else if (userAgent.indexOf("SamsungBrowser") > -1) {
        browserType = "Samsung Internet";
        // "Mozilla/5.0 (Linux; Android 9; SAMSUNG SM-G955F Build/PPR1.180610.011) AppleWebKit/537.36 (KHTML, like Gecko) SamsungBrowser/9.4 Chrome/67.0.3396.87 Mobile Safari/537.36
    } else if (userAgent.indexOf("Opera") > -1 || userAgent.indexOf("OPR") > -1) {
        browserType = "Opera";
        // "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_14_0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/70.0.3538.102 Safari/537.36 OPR/57.0.3098.106"
    } else if (userAgent.indexOf("Trident") > -1) {
        browserType = "Microsoft Internet Explorer";
        // "Mozilla/5.0 (Windows NT 10.0; WOW64; Trident/7.0; .NET4.0C; .NET4.0E; Zoom 3.6.0; wbx 1.0.0; rv:11.0) like Gecko"
    } else if (userAgent.indexOf("Edge") > -1) {
        browserType = "Microsoft Edge (Legacy)";
        // "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/58.0.3029.110 Safari/537.36 Edge/16.16299"
    } else if (userAgent.indexOf("Edg") > -1) {
        browserType = "Microsoft Edge (Chromium)";
        // Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36 Edg/91.0.864.64
    } else if (userAgent.indexOf("Chrome") > -1) {
        browserType = "Google Chrome or Chromium";
        // "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Ubuntu Chromium/66.0.3359.181 Chrome/66.0.3359.181 Safari/537.36"
    } else if (userAgent.indexOf("Safari") > -1) {
        browserType = "Apple Safari";
        // "Mozilla/5.0 (iPhone; CPU iPhone OS 11_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/11.0 Mobile/15E148 Safari/604.1 980x1306"
    } else {
        browserType = "an unknown";
    }

    /* Getting the ID "browser" from the html document "contact.html" and identify where to display the output string with the text written below. */
    document.getElementById("browser").innerHTML="Du använder: " + browserType;
}


/*Javascript for employees and ourfleet pages */

// inserts the proper image into the main image area, and begin the animation
// The display function is called with the image path input
function display(LargeImg){
    const BigImage = document.getElementById("large-img");
    BigImage.setAttribute("src", LargeImg);
}

// Register event handlers of the employees page
// Adds click event listeners to all thumbnails on employees page

function employees(){

    document.getElementById("emp1").addEventListener(
        "click", function () { display("img/anställd1.jpg"); }, false);
    document.getElementById("emp2").addEventListener(
        "click", function () { display("img/anställd2.jpg"); }, false);
    document.getElementById("emp3").addEventListener(
        "click", function () { display("img/anställd3.jpg"); }, false);
    document.getElementById("emp4").addEventListener(
        "click", function () { display("img/anställd4.jpg"); }, false);
}


// Register event handlers of the ourfleet page
// Adds click event listeners to all thumbnails on ourfleet page
// The display function with new path input is called depending on which thumbnail the user is clicking on.

function ourfleet(){

    document.getElementById("fleet1").addEventListener(
        "click", function() { display("img/flygplan1.jpg"); }, false);
    document.getElementById("fleet2").addEventListener(
        "click", function() { display("img/flygplan2.jpg"); }, false);
    document.getElementById("fleet3").addEventListener(
        "click", function() { display("img/flygplan3.jpg"); }, false);
    document.getElementById("fleet4").addEventListener(
        "click", function() { display("img/flygplan4.jpg"); }, false);
}


function booking() {

    // An empty booking array
    const seatArray = [];

    // Function uses to add previous booked seats to array
    function arrayFunc() {
        let seats = JSON.parse(sessionStorage.getItem('bookingArray'));

        if (seats != null) {
            // loop through the array
            for (let i = 0; i < seats.length; i++) {

                let bookings = seats[i].toString()
                let occupiedSeat = document.getElementById(bookings);
                // Assign occupied class name
                occupiedSeat.classList.add('occupied');
                seatArray.push(bookings);
                console.log(seatArray);
            }
        }

    }
    // Run the function above
    arrayFunc();

    // Function to set the selected seat that the user choose
    // and gets sessionStorage values for selected seat
    // to remember users selected seat info when switching pages
    function seatInput() {
        const number = sessionStorage.getItem('selected');

        if (number != null) {
            let selectedSeat = document.getElementById(number);
            selectedSeat.classList.add('selected');
            // Displays class "selected seat" in console when switching page
            // and then come back to booking page
            console.log(selectedSeat.classList);
            // Get the number of the selected seat
            const seatNumber = document.getElementById('seat_number');
            seatNumber.innerHTML = 'Du valde plats: ' + number;
            // Displays the id of the selected seat when switching page
            // and then come back to booking page
            console.log(number);
            // Get the class of the selected seat
            document.getElementById('seat_class').innerHTML =
                sessionStorage.getItem('seatClass');
        }
    }
    // Run the function above
    seatInput();

    // Function to remember the visitors input by using sessionStorage for firstName, lastName & personalNum
    // when the user switch between the pages
    function setValue() {

        const firstName = document.getElementById('first_name');
        const lastName = document.getElementById('last_name');
        const personalNum = document.getElementById('id_number');

        if (sessionStorage.getItem('firstName')) {
        firstName.value = sessionStorage.getItem('firstName')
        }
        if (sessionStorage.getItem('lastName')) {
        lastName.value = sessionStorage.getItem('lastName')
        }
        if (sessionStorage.getItem('personalNum')) {
        personalNum.value = sessionStorage.getItem('personalNum')
        }

    }
    // Run the function above
    setValue();

    // Function with 'Change' EventListener to the info that the visitor will add to the form
    function formEvents() {
        const firstName = document.getElementById('first_name');
        firstName.addEventListener('change', function () {
        sessionStorage.setItem('firstName', firstName.value);
        })
        const lastName = document.getElementById('last_name');
        lastName.addEventListener('change', function () {
        sessionStorage.setItem('lastName', lastName.value);
        })
        const personalNum = document.getElementById('id_number');
        personalNum.addEventListener('change', function () {
        sessionStorage.setItem('personalNum', personalNum.value);
        })
        const form = document.querySelector('form');
        form.addEventListener('submit', function (e) {
        e.preventDefault();
        })
    }
    // Run the function above
    formEvents();

    // 'Click' eventListener to confirm and clear button
    // The associated function is called when you click the clear or the confirm button
    const confirm = document.getElementById('booking_button');
    confirm.addEventListener('click', function () {
        confirmBooking();
    })
    const clear = document.getElementById('clear_button');
    clear.addEventListener('click', function () {
        resetValues();
    })


    // Function to reset the values from sessionStorage
    // that will be called when the user click on the reset button
    function resetValues() {
        sessionStorage.removeItem('firstName');
        sessionStorage.removeItem('lastName');
        sessionStorage.removeItem('personalNum');
        sessionStorage.removeItem('seatClass');
        sessionStorage.removeItem('selected');

        // Reset selected seat and makes all seats available
        let selectedSeat = document.querySelectorAll('.row .seat.selected');
        selectedSeat.forEach((el) => el.classList.remove('selected'));

        // Reset seatNumber and seatClass
        let seatClass = document.getElementById('seat_class');
        seatClass.innerHTML = '';
        let seatNumber = document.getElementById('seat_number');
        seatNumber.innerHTML = 'Ingen plats är vald';

    }

    // Click eventListener to the seat container to allow the visitor to select a seat
    const seatContainer = document.getElementById('seat_container');
    seatContainer.addEventListener('click', (e) => {

        // If the element class name is not a occupied seat
        if (e.target.classList.contains('seat') && !e.target.classList.contains('occupied')) {
            let selected = document.querySelectorAll('.row .seat.selected');
            selected.forEach((el) => el.classList.remove('selected'));
            // Assign selected class name
            e.target.classList.add('selected');

            // Assign selected seat number id and add to html
            if (e.target.hasAttribute('id')) {
                let number = e.target.getAttribute('id');
                sessionStorage.setItem('selected', number);
                //console.log(number);
                let seatNumber = document.getElementById('seat_number');
                seatNumber.innerHTML = 'Du valde plats: ' + number;
                let seatClass = document.getElementById('seat_class');

                // Retrieve rowIndex to determine if its business or economy class
                // If selected seat is below seat row 2,
                // then set class business class, else economy class to html
                let seatRow = e.target.closest('tr').rowIndex;
                if (seatRow < 2) {
                    sessionStorage.setItem('seatClass', 'Du valde klass: Affärsklass');
                    seatClass.innerHTML = 'Du valde klass: Affärsklass';
                } else {
                    sessionStorage.setItem('seatClass', 'Du valde klass: EkonomiKlass');
                    seatClass.innerHTML = 'Du valde klass: Ekonomiklass';
                }



            }
        }
    })


    // This function runs when the visitor clicks on Confirm button, to book a ticket
     function confirmBooking() {
         let firstName = sessionStorage.getItem('firstName');
         let lastName = sessionStorage.getItem('lastName');
         let personalNum = sessionStorage.getItem('personalNum');
         let seat_Class = sessionStorage.getItem('seatClass');
         let selected = sessionStorage.getItem('selected');

         // Booking will only be confirmed if all input fields are filled and seat has been chosen
         if (document.getElementById(selected) != null && (firstName.length > 0) && (personalNum != null && personalNum.length === 10) && (lastName != null && lastName.length > 0)) {
             // Update the occupied seat
             let occupiedSeat = document.getElementById(selected);
             occupiedSeat.classList.remove('selected');
             occupiedSeat.classList.add('occupied');

             // Push the selected seat to the booked seats array
             seatArray.push(selected);
             sessionStorage.setItem('bookingArray', JSON.stringify(seatArray));

             // Update the seat class and seat number to the html page
             // when the seat is booked and page is refreshed
             const seatClass = document.getElementById('seat_class');
             seatClass.innerHTML = '';
             const seatNumber = document.getElementById('seat_number');
             seatNumber.innerHTML = 'Ingen plats är vald ';

             // Create booking card and display it on the window,
             let boardingcard = window.open('');
             boardingcard.document.write('<!DOCTYPE html>\n' +
                 '<html lang="sv">\n' +
                 '<head>\n' +
                 '    <meta charset="\"UTF-8\">\n' +
                 '    <title> Moon Airline Boarding card </title>\n' +
                 '</head>' +
                 '<body> ' +
                 '<h2>Boarding Card</h2>' +
                 '<p>Namn: ' + firstName + ' ' + lastName +
                 '</p><p>Personnummer: ' + personalNum +
                 '</p><p>' + seat_Class +
                 '</p><p> Platsnummer: ' + selected +
                 '</body></html>');

             // Reset all information in labels and reset it to default and information in session storage.
             document.getElementById('personal_container').reset();
             boardingcard.document.close();

             // Display boardingcard adapted for printing
             boardingcard.print();

             // Remove sessionStorage for the selected seat and form input fields
             sessionStorage.removeItem('selected');
             sessionStorage.removeItem('seatClass');
             sessionStorage.removeItem('firstName');
             sessionStorage.removeItem('lastName');
             sessionStorage.removeItem('personalNum');

         }
         // Display alert box if any of the input fields are not filled and seat has not been chosen
         else {

             alert("Fyll i alla fält i formen korrekt")

             return;
         }
     }
}


// Function for page detection, the loaded page will be determined and the function of the page will executes
function whichPage() {

    // Finds page name by getting pathname by windows.location object and splits it.
    // at() method is used to get the last element.
    let pathName = window.location.pathname.split("/").at(-1);
    console.log(pathName);

    switch (pathName) {
        case 'contact.html':
            whichBrowser()
            break;
        case 'employees.html':
            employees()
            break
        case 'ourfleet.html':
            ourfleet()
            break
        case 'booking.html':
            booking()
            break

    }
}

// Calls function whichPage and run it when webpage is loaded
window.addEventListener("load", whichPage, false);
