(function( $ ) {
	'use strict';

	jQuery(document).ready(function($) {
		if (
			document.getElementsByClassName("captcha-field").length > 0 &&
			ccf_settings &&
			ccf_settings.captcha_key
		) {
			var script = document.createElement("script");
			script.type = "text/javascript";
			script.src = "https://www.google.com/recaptcha/api.js";
			document.body.appendChild(script);
			var captchaInt = setInterval(() => {
				if (window.grecaptcha && window.grecaptcha.render) {
					var captchaFields = document.getElementsByClassName("captcha-field");
					for (var i = 0; i < captchaFields.length; i++) {
						grecaptcha.render(captchaFields[i], {
							sitekey: ccf_settings.captcha_key,
						});
					}
					clearInterval(captchaInt);
				}
			}, 500);
		}

		if (jQuery(".wp-block-contact-form .datepicker").length > 0) {
			jQuery(".datepicker").datepicker({
				yearRange: "c-100:c+10",
				dateFormat: "mm/dd/yy", // Set the date format as needed
				changeMonth: true, // Allow the month to be changed directly
				changeYear: true, // Allow the year to be changed directly
			});
			jQuery("#tour_date").datepicker("setDate", "today");
			jQuery("#Date_Requested, #tour_date").datepicker("option", "minDate", 0); // Enable only future dates

			if (jQuery("#gf_end_date").length > 0) {
				var minDate = new Date();
				minDate.setDate(minDate.getDate() + 60); // Set the start of the range to 60 days from now

				var maxDate = new Date(minDate);
				maxDate.setFullYear(maxDate.getFullYear() + 1); // Set the end of the range to 12 months from the minDate

				jQuery("#gf_end_date").datepicker("option", "minDate", minDate);
				jQuery("#gf_end_date").datepicker("option", "maxDate", maxDate);
				jQuery("#gf_end_date").datepicker("setDate", minDate);

				jQuery(".datepicker").each(function () {
					var $this = jQuery(this);
					if ($.datepicker._getInst($this[0])) {
						$this.keydown(function (e) {
							return false; // Prevent keydown events
						});
					}
				});
			}
		}


         // Add a custom validation method for mobile number
		$.validator.addMethod("validMobile", function (value, element) {
			// This checks if the value matches the pattern of 10 or more digits
			return this.optional(element) || /^[0-9]{10,}$/.test(value);
		}, "Please enter a valid mobile number (10 or more digits).");


		if ($(".gdi-custom-form-block .contact-form").length) {
            
			// Loop through each contact form
			$(".gdi-custom-form-block .contact-form").each(function () {
				var $form = $(this);
				var rules = {};
				var messages = {};

				// Loop through each field-wrap to build the rules and messages
				$form.find(".field-wrap.required").each(function () {
					var $fieldWrap = $(this);
					var $input = $fieldWrap.find("input, select, textarea"); // Include textarea

					var fieldName = $input.attr("name");
					var fieldLabel = $fieldWrap
						.find(".field-label")
						.text()
						.replace("*", "")
						.trim();

					// Add a required rule for this field
					rules[fieldName] = {
						required: true,
					};

					// Add a dynamic error message based on the label text
					messages[fieldName] = {
						required: `${fieldLabel} is field required.`,
					};

					// Handle specific input types
					if ($input.attr("type") === "email") {
						rules[fieldName].email = true;
						messages[fieldName].email = "Please enter a valid email address.";
					} else if ($input.attr("type") === "tel") {
						// Use the custom method for mobile number validation
						rules[fieldName].validMobile = true;
						messages[fieldName].validMobile = "Please enter a valid mobile number.";
					} else if ($input.attr("type") === "checkbox") {
						// Custom rule for checkbox (ensure at least one checkbox is checked)
						var checkboxGroupName = fieldName; // Use the name attribute for grouping
						rules[checkboxGroupName] = {
							required: true,
						};
						messages[checkboxGroupName] = {
							required: `Please select at least one ${fieldLabel.toLowerCase()}.`,
						};
					} else if ($input.is("textarea")) {
						// Additional validation for textareas can go here if needed
					} else if ($input.attr("type") === "file") {
						// Custom file validation
						rules[fieldName] = {
							required: true,
							extension: "pdf,doc,png,xlsx,pptx,jpg", // Specify allowed file types
						};
						messages[fieldName] = {
							required: `${fieldLabel} field is required.`,
							extension: `Please upload a valid file type (pdf, doc, png, xlsx, pptx, jpg).`,
						};
					}
				});

				// Initialize validation for the current form
				$form.validate({
					rules: rules,
					messages: messages,
					errorElement: "div",
					errorPlacement: function (error, element) {
						error.addClass("error-message");
						error.insertAfter(element.closest(".field-container"));
					},
					submitHandler: function (form) {
						var $currentContactForm = $(form);
						var $currentFormContainer = $currentContactForm.closest(".wp-block-contact-form"); // Parent container for the form
						var $contactloader;

						// Check if loader is inside or outside the form container
						if ($currentFormContainer.find(".contact-form-loader").length > 0) {
							// Loader is inside the form container
							$contactloader = $currentFormContainer.find(".contact-form-loader");
						} else if ($currentFormContainer.prev(".contact-form-loader").length > 0) {
							// Loader is outside the form container (directly above)
							$contactloader = $currentFormContainer.prev(".contact-form-loader");
						}

						if ($contactloader) {
							$contactloader.show(); // Show the loader
						}

                        // Clear any previous messages
						$form.closest(".wp-block-contact-form").find(".contact-form-message").html("");
						// Perform an AJAX call on form submission
						$.ajax({
							url: ccf_settings.ajaxUrl,
							dataType: "json",
							type: "POST",
							data: {
								action: "gdi_validate_form_submission", // Action for the callback
								formData: $form.serialize(), // Serialize form data
							},
							success: function (response) {
                              
								if (response.submitted) {
                                    if (response.success_msg) {
                                        $form
                                            .closest(".wp-block-contact-form")
                                            .find(".contact-form-message")
                                            .html(
                                                '<div class="form-success">' +
                                                response.success_msg +
                                                "</div>"
                                            );
                                    }
                                    $form.hide();
									$form[0].reset(); // Reset the form fields
								} else {
									let errorData = response.error_data;
									// Check if errorData exists and if it contains an err_msg property
									if (errorData && errorData.err_msg) {
										const $errorContainer = $form
											.closest(".wp-block-contact-form")
											.find(".contact-form-message");

										const alertDiv = document.createElement("div");
										alertDiv.classList.add("alert", "alert-danger");
										alertDiv.textContent = errorData.err_msg; // Using textContent prevents HTML injection

										$errorContainer.html(''); // Clear existing messages
										$errorContainer.append(alertDiv); // Safely append the new message
									}

									else {
										// Optional: Handle the case where there is no error message, if needed

										$form
											.closest(".wp-block-contact-form")
											.find(".contact-form-message")
											.html('<div class="alert alert-danger">An unexpected error occurred. Please try again.</div>');
									}
									
								}
								$form[0].reset(); // This resets the form fields to their initial values

								$contactloader.hide(); // Hide the loader
							},
							error: function (jqXHR, textStatus, errorThrown) {
								$contactloader.hide(); // Hide the loader
								
							},
						});
					},
				});

				// Additional checkbox validation for groups (if needed)
				$form.find('input[type="checkbox"]').each(function () {
					var $checkboxGroup = $(this).closest(".field-wrap.required");
					var $checkboxes = $checkboxGroup.find('input[type="checkbox"]');
					var checkboxName = $checkboxes.first().attr("name");

					$checkboxes.on("change", function () {
						var isChecked = $checkboxes.is(":checked");
						// If at least one checkbox is checked, remove error
						if (isChecked) {
							$form.validate().settings.messages[checkboxName].required = ""; // Clear required message
						} else {
							$form.validate().settings.messages[
								checkboxName
							].required = `Please select at least one ${fieldLabel.toLowerCase()}.`;
						}
					});
				});
			});
		}
        
        });

})( jQuery );

if (
	jQuery("select[multiple]").length > 0 &&
	ccf_settings &&
	ccf_settings.select2_css &&
	ccf_settings.select2_js
) {
	// Load Select2 CSS
	var link = document.createElement("link");
	link.rel = "stylesheet";
	link.type = "text/css";
	link.href = ccf_settings.select2_css;
	document.head.appendChild(link);

	// Load Select2 JS
	jQuery.getScript(ccf_settings.select2_js, function () {
		// Load select2Sortable JS after Select2 JS is loaded
		jQuery("select[multiple]").each(function () {
			var placeholder = jQuery(this).siblings("label").text(); // Get the text of the associated label
			placeholder = placeholder.replace("*", ""); // Remove the asterisk
			jQuery(this)
				.select2({
					placeholder: placeholder, // Set the placeholder
				})
				.on("select2:select", function (evt) {
					var id = evt.params.data.id;
					var element = jQuery(this).children("option[value=" + id + "]");
					moveElementToEndOfParent(element);
					jQuery(this).trigger("change");
				});
		});
	});

	moveElementToEndOfParent = function (element) {
		var parent = element.parent();
		element.detach();
		parent.append(element);
	};
}
