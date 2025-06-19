<?php
/**
 * Register Autoresponder_Mail fields for the plugin
 *
 * @link       https://multidots.com
 * @since      1.0.0
 *
 * @package    Custom_Contact_Form
 * @subpackage Custom_Contact_Form/includes
 */

/**
 * Register Autoresponder_Mail fields for the plugin.
 *
 * @package    Custom_Contact_Form
 * @subpackage Custom_Contact_Form/includes
 * @author     Multidots <support@multidots.com>
 */
class Custom_Contact_Form_Autoresponder_Mail {
	/**
	 * Initialize the Autoresponder_Mail fiels in constructor.
	 *
	 * @since    1.0.0
	 */
	public function __construct() {
            add_action( 'ccf_submission', array( $this, 'ccf_submission_autoresponder_mail_callback' ), 10, 2 );
	}

	/**
	 * Autoresponder_Mail Field callback.
	 */
	public function ccf_submission_autoresponder_mail_callback( $form_id, $form_data ) {
            $autoresponder_email = get_field('autoresponder_email', $form_id );
            if( $autoresponder_email ){
                $autoresponder_to           = get_field('autoresponder_to', $form_id );
                $autoresponder_from         = get_field('autoresponder_from', $form_id );
                $autoresponder_subject      = get_field('autoresponder_subject', $form_id );
                $autoresponder_mail_body    = get_field('autoresponder_mail_body', $form_id );
                
                $autoresponder_mail_cc          = get_field('autoresponder_mail_cc', $form_id );
                $autoresponder_mail_bcc         = get_field('autoresponder_mail_bcc', $form_id );
                $autoresponder_mail_reply       = get_field('autoresponder_mail_reply_to', $form_id );
                
                $headers            = array();
                $headers[]          = 'Content-Type: text/html; charset=UTF-8';
                if( !empty( $autoresponder_from ) ){
                    $headers[]          = 'From: '. $autoresponder_from;
                }
                
                if( !empty( $autoresponder_mail_reply ) ){
                    $headers[]          = 'Reply-To: '. $autoresponder_mail_reply;
                }
                
                if( !empty( $autoresponder_mail_cc ) ){
                    $autoresponder_mails_cc = explode(",", $autoresponder_mail_cc);
                    if( !empty( $autoresponder_mails_cc ) ){
                        foreach ( $autoresponder_mails_cc as $cc_email ){
                            $headers[]          = 'Cc: '. $cc_email;
                        }
                    }
                }
                
                if( !empty( $autoresponder_mail_bcc ) ){
                    $autoresponder_mails_bcc = explode(",", $autoresponder_mail_bcc);
                    if( !empty( $autoresponder_mails_bcc ) ){
                        foreach ( $autoresponder_mails_bcc as $bcc_email ){
                            $headers[]          = 'Bcc: '. $bcc_email;
                        }
                    }
                }
                
                if( !empty( $autoresponder_to ) && !empty( $autoresponder_subject ) && !empty( $autoresponder_mail_body ) ){
                    
                    
                    foreach ( $form_data as $form_value ){
                        $value_of_data = "";
                        if( is_array( $form_value["value"] ) ){
                            $temp = array();
                            foreach ( $form_value["value"] as $form_value_inner ){
                                $temp[] = isset( $form_value_inner['text'] ) ? $form_value_inner['text']  : '';
                            }
                            $value_of_data = implode(", ", array_filter( $temp ));
                        }else{
                            $value_of_data = $form_value["value"];
                        }
                        $autoresponder_mail_body = str_ireplace('['.$form_value["name"].']', esc_attr( $value_of_data ) , $autoresponder_mail_body );
                        $autoresponder_to        = str_ireplace('['.$form_value["name"].']', esc_attr( $value_of_data ) , $autoresponder_to );
                    }
                    
                    $autoresponder_to_emails = explode(',', $autoresponder_to );
                    $autoresponder_mail_body = preg_replace('/\[[^\]]+\]/', '-', $autoresponder_mail_body);
                    wp_mail( $autoresponder_to_emails, $autoresponder_subject, $autoresponder_mail_body, $headers );
                }
            }
	}
} new Custom_Contact_Form_Autoresponder_Mail();
