// Styles
import '../scss/theme-option.scss';

jQuery(document).ready(function ($) {
	if ($('#acf-field_last_review_sync_time').length) {
		// Make the Last Review Sync Time field read-only
		$('.review-readonly-field #acf-field_last_review_sync_time').prop('readonly', true);
	}

	//upload logo button
	$(document).on('click', '.great_day_improvements_img_upload', function (e) {
		e.preventDefault();
		const currentParent = $(this);
		const customUploader = wp
			.media({
				title: 'Select Image',
				button: {
					text: 'Use This Image',
				},
				multiple: false, // Set this to true to allow multiple files to be selected
			})
			.on('select', function () {
				const attachment = customUploader
					.state()
					.get('selection')
					.first()
					.toJSON();
				currentParent
					.siblings('.great_day_improvements_img')
					.attr('src', attachment.url);
				currentParent.siblings('.great_day_improvements_img').attr('width', '250');
				currentParent.siblings('.great_day_improvements_img').attr('height', '140');
				currentParent.siblings('.great_day_improvements_img_url').val(attachment.url);
			})
			.open();
	});

	//remove logo button
	$(document).on('click', '.great_day_improvements_img_remove', function (e) {
		e.preventDefault();
		const currentParent = $(this);
		currentParent.siblings('.great_day_improvements_img').removeAttr('src');
		currentParent.siblings('.great_day_improvements_img').removeAttr('width');
		currentParent.siblings('.great_day_improvements_img').removeAttr('height');
		currentParent.siblings('.great_day_improvements_img_url').removeAttr('value');
	});

	//color picker custom js.
	$('[class="color-picker"]').wpColorPicker({
		hide: false,
	});

	$(document).on('click', '#fetch-reviews-button', function (event) {
		event.preventDefault(); // Prevent the default action
		event.stopPropagation(); // Stop the event from bubbling up
		var minimumRating = $('.minimum-rating-number #acf-field_minimum_rating').val(); 
		var lastSyncTime = $('#acf-field_last_review_sync_time').val(); 
		var formattedDate = '';
		var page = 1;
	
		if (lastSyncTime) {
			// Create a Date object from the last sync time
			var dateObject = new Date(lastSyncTime);
		
			// Format the date to YYYY-MM-DD
			var year = dateObject.getFullYear();
			var month = String(dateObject.getMonth() + 1).padStart(2, '0'); // Months are zero-based
			var day = String(dateObject.getDate()).padStart(2, '0');
			formattedDate = `${year}-${month}-${day}`;
		}
	
		// Initialize an empty array to hold the selected companies
		const selectedCompanies = [];
	
		// Check if the select field exists and has selected options
		const $selectField = $('.select-company #acf-field_675ab1c42e75b');
		if ($selectField.length > 0) {
			// Loop through selected options to get companyId (value) and companyName (label)
			$selectField.find('option:selected').each(function() {
				const companyId = $(this).val(); // Get the companyId (value)
				const companyName = $(this).text(); // Get the companyName (label) and remove any extra spaces
	
				// Only push if both value and label are non-empty
				if (companyId && companyName) {
					selectedCompanies.push({
						value: companyId,
						label: companyName
					});
				}
			});
		}
	
		// If no companies are selected, show an alert and return
		if (selectedCompanies.length === 0) {
			alert('Please select at least one company to fetch the reviews.');
			return; // Stop further execution
		}
	
		// Show the full section loader
		$('#full-section-loader').show(); // Display the full section loader
		$('#message-display').text('').css('color', ''); // Clear previous messages
		fetchReviewsAjax(minimumRating, formattedDate, selectedCompanies, page);
	});
	

	/**
	 * Fetch reviews using AJAX.
	 *
	 * @param {number} minimumRating Minimum rating filter for reviews.
	 * @param {string} formattedDate Last sync date in YYYY-MM-DD format.
	 * @param {Array} selectedCompanies List of selected companies with `value` and `label`.
	 * @param {number} page Current page number for pagination.
	 */
	function fetchReviewsAjax(minimumRating, formattedDate, selectedCompanies, page) {
		// Validate input parameters
		if (!themeConfig.ajaxUrl || !themeConfig.ajax_nonce) {
			console.error('Invalid AJAX configuration.');
			return;
		}

		// Make the AJAX request
		$.ajax({
			type: 'POST',
			dataType: 'json',
			url: themeConfig.ajaxUrl,
			data: {
				action: 'gdi_reviews_sync',
				minimum_rating: minimumRating,
				last_sync_time: formattedDate,
				selected_companies: selectedCompanies,
				page: page,
				ajax_nonce: themeConfig.ajax_nonce
			},
			success: function (response) {
				// Check if response is successful
				if (response.success) {
					const data = response.data;

					// If there are more pages, recursively fetch reviews
					if (data && data.pagination) {
						fetchReviewsAjax(minimumRating, formattedDate, selectedCompanies, page + 1);
					} else {
						// All reviews fetched, display success message
						$('#message-display').text(data.message || 'Reviews synchronized successfully.').css('color', 'green');
						$('#full-section-loader').hide();
					}

					// Update the last sync time field
					if (data.latest_sync_time) {
						$('#acf-field_last_review_sync_time').val(data.latest_sync_time);
					}
				} else {
					// Handle server-side error
					const errorMessage = response.data && response.data.message ? response.data.message : 'An unknown error occurred.';
					$('#message-display').text('Error: ' + errorMessage).css('color', 'red');
					$('#full-section-loader').hide();
				}
			},
			error: function (xhr, textStatus, errorThrown) {
				// Handle client-side or network errors
				console.error(`AJAX Error: ${textStatus}`, errorThrown);
				$('#message-display').text('An error occurred while fetching reviews. Please try again.').css('color', 'red');
				$('#full-section-loader').hide();
			}
		});
	}

});
