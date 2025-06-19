/**
 * Form Setup.
 *
 * @package Howmet-Core
 */
var $       = jQuery;
var postID  = $( '#post_ID' ).val();
var formObj = formObj;

function HandleBrowseClick(fileinput) {
	var browse       = $( '#' + fileinput ).parents( '.field-group' ).find( '.form-control' ).attr( 'id' );
	var fileinputDom = document.getElementById( browse );
	fileinputDom.click();
}

function Handlechange(fileinput) {
	var textinput    = $( '#' + fileinput ).parents( '.file-upload-wrap' ).find( '.filename' ).attr( 'id' );
	var textinputDom = document.getElementById( textinput );
	var fileinputDom = document.getElementById( fileinput );

	textinputDom.value = fileinputDom.value;
}
