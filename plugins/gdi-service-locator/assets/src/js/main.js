// Styles
import '../sass/main.scss';

// Javascript
import './frontend/index';

(function ($) {
  "use strict";
  jQuery(document).ready(function ($) {
    // Convert serviceLocatorConfig.data to serviceTypeData format
    var serviceTypeData = Object.keys(serviceLocatorConfig.serviceType).map(function (key) {
      return {
        value: key, // Use the key as the value (e.g., "gutters")
        label: serviceLocatorConfig.serviceType[key], // Use the corresponding value as the label (e.g., "Gutters")
      };
    });

  // Initialize autocomplete for elements with the class .service-locator-service-type
  $(document).on('focus', '.service-locator-service-type', function () {
    const $input = $(this); // Reference to the current input element

    if (!$input.data('ui-autocomplete')) {
        $input.autocomplete({
            minLength: 0,
            source: serviceTypeData, // Data source for autocomplete
            focus: function (event, ui) {
                $input.val(ui.item.label);
                // Set the service-type value using .attr() instead of .data()
                $input.attr('service-type', ui.item.value);
                return false; // Prevent default behavior
            },
            select: function (event, ui) {
                $input.val(ui.item.label);
                // Set the service-type value using .attr() instead of .data()
                $input.attr('service-type', ui.item.value);
                return false; // Prevent default behavior
            },
        });
    }
});

    // Validate the service locator form
    $(".service-locator-form").each(function () {
      const $form = $(this); // Reference to the current form
    
        // Custom validation method for service type
        $.validator.addMethod("serviceTypeSelected", function (value, element) {
            return $(element).attr('service-type') !== undefined && $(element).attr('service-type') !== '';
        }, "Select a service from the dropdown.");

        $form.validate({
            rules: {
                "service_type": {
                    required: true, // Service type is required
                    serviceTypeSelected: true
                },
                zip_code: {
                    required: true, // Zipcode is required
                    minlength: 3, // Minimum length for zipcode
                    maxlength: 10, // Maximum length for zipcode
                },
            },
            messages: {
                "service_type": {
                    required: "Please select a service.", // Custom message for service type
                },
                zip_code: {
                    required: "Please enter a zipcode.", // Custom message for zipcode
                    minlength: "Zipcode must be at least 3 digits.", // Custom message for minlength
                    maxlength: "Zipcode must be no more than 10 digits.", // Custom message for maxlength
                },
            },
            errorElement: "div", // Specify the error element
            errorClass: "error-message", // Specify the error class
            errorPlacement: function (error, element) {
                error.insertAfter(element); // Place error message after the input
            },
            submitHandler: function (form) {
                // Get form values
                const $serviceInput = $form.find(".service-locator-service-type");
                const serviceValue = $serviceInput.attr('service-type'); // Get the service specifier
                var zipcode = $form.find(".service-locator-zip-code").val(); // Get the zipcode value
                zipcode = zipcode.replace(/^0+/, '');
                // Call the geolocation API to validate and get location data
                $.ajax({
                    type: 'POST',
                    url: serviceLocatorConfig.ajaxUrl, // Ensure this is localized correctly in your WordPress setup
                    data: {
                        action: 'get_zipcode_data', // Action matches the PHP AJAX action
                        zipcode: zipcode, // The zipcode value from the form or input
                        ajax_nonce: serviceLocatorConfig.ajax_nonce, // Nonce for security
                    },
                    success: function (response) {

                        // Ensure response is successful and contains the expected data
                        if (response.success && response.data) {
                            const city = response.data.city.toLowerCase();
                            const state = response.data.state.toLowerCase();
                            const county = response.data.county.toLowerCase();
                
                            // Clean up service value
                            const cleanedServiceValue = serviceValue.replace("/hi/", "");
                
                            // Validate country based on county (assuming it's in the 'county' field as per response)
                            if (county === "us" || county === "can") {
                                // Build the new action URL
                                const newActionUrl = `${serviceLocatorConfig.baseUrl}/${county}/${state}/${city}?service-type=${encodeURIComponent(cleanedServiceValue)}&zipcode=${encodeURIComponent(zipcode)}`;
                
                                // Update the form action attribute
                                $form.attr("action", newActionUrl);
                
                                // Submit the form
                                form.submit();
                            } else {
                                showError("Please try again with a valid USA or Canada zip code.", $form);
                            }
                        } else {
                            // Handle case where response is not successful or data is missing
                            showError("Please try again with a valid USA or Canada zip code.", $form);
                        }
                    },
                    error: function () {
                        // Handle AJAX request error
                        showError("Please try again with a valid USA or Canada zip code.", $form);
                    },
                });
                
            },
        });

        // Clear service-type attribute when input is modified
        $form.find(".service-locator-service-type").on('input', function () {
            $(this).attr('service-type', ''); // Clear the service-type attribute
        });
    });

    /**
    * Show error message in the search bar.
    *
    * @param {string} message The error message to display.
    * @param {jQuery} $form The form where the error message should be displayed.
    */
    function showError(message, $form) {
      $form.find(".service-locator-error-message").text(message).show();
    }

    if ($('.view-quote-popup')) {
        // Review Popup
        document.querySelectorAll('.view-quote-popup').forEach(link => {
          link.addEventListener('click', function (e) {
              e.preventDefault();
              const popupContent = this.closest('.service-locator-results').querySelector('.popup-service-locator-quote').innerHTML;
              const popupHtml = `
                  <div class="service-locator-popup">
                      <div class="service-locator-popup-content-wrapper">
                          <span class="close"></span>
                          <div class="service-locator-popup-content">${popupContent}</div>
                      </div>
                  </div>`;
              document.body.insertAdjacentHTML('beforeend', popupHtml);

              // Close popup on .close button click
              document.querySelector('.service-locator-popup .close').addEventListener('click', removePopup);

              // Close popup on outside click
              document.querySelector('.service-locator-popup').addEventListener('click', function (e) {
                  if (!e.target.closest('.service-locator-popup-content')) {
                      removePopup();
                  }
              });

              // Close popup on ESC key press
              document.addEventListener('keydown', escKeyHandler);
          });
          
        });

        // Function to remove the popup
        function removePopup() {
          const popup = document.querySelector('.service-locator-popup');
          if (popup) {
              popup.remove();
          }
          // Remove the ESC key event listener when popup is removed
          document.removeEventListener('keydown', escKeyHandler);
        }

        // Function to handle ESC key press
        function escKeyHandler(e) {
          if (e.key === 'Escape') {
              removePopup();
          }
        }
    }

    if ($('.popup-service-locator-quote').length) { 
        //in the HOST page.... subscribe to the messages provided by GDI applet
        window.addEventListener("message", handleGdiMessage);
    }

  });
})(jQuery);



//this function will be called every time a GDI applet sends a message to the host
function handleGdiMessage(e){
    if (!e.data) return;//safeguard
    
    //e.data contains our message.
    //See message types below
    if (e.data.booked){
    console.log("BOOKING FINISHED!!!!!!");
    //todo: Do whatever is needed here (e.g. go to another page) when BOOKING applet is DONE
    return;
    }
    //React to IFrame size message so we do not get extra scrollbar
    if (e.data.size) {
    const ifr = document.getElementById("ifrBookingApplet");
    if (!ifr) return;
    ifr.height = `${e.data.size}px`;
    }
}

