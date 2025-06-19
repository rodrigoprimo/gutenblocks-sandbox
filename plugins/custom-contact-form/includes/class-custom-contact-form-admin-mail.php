<?php
/**
 * Register Admin_Mail fields for the plugin
 *
 * @link       https://multidots.com
 * @since      1.0.0
 *
 * @package    Custom_Contact_Form
 * @subpackage Custom_Contact_Form/includes
 */

/**
 * Register Admin_Mail fields for the plugin.
 *
 * @package    Custom_Contact_Form
 * @subpackage Custom_Contact_Form/includes
 * @author     Multidots <support@multidots.com>
 */
class Custom_Contact_Form_Admin_Mail {
	/**
	 * Initialize the Admin_Mail fiels in constructor.
	 *
	 * @since    1.0.0
	 */
	public function __construct() {
            add_action( 'ccf_submission', array( $this, 'ccf_submission_admin_mail_callback' ), 10, 2 );
	}

	/**
	 * Admin_Mail Field callback.
	 */
	public function ccf_submission_admin_mail_callback( $form_id, $form_data ) {
        $admin_email = get_field('admin_email', $form_id );
        if( $admin_email ){
            $admin_to           = get_field('admin_to', $form_id );
            $admin_from         = get_field('admin_from', $form_id );
            $admin_subject      = get_field('admin_subject', $form_id );
            $admin_mail_body    = get_field('admin_mail_body', $form_id );
            
            $admin_mail_cc          = get_field('admin_mail_cc', $form_id );
            $admin_mail_bcc         = get_field('admin_mail_bcc', $form_id );
            $admin_mail_reply       = get_field('admin_mail_reply_to', $form_id );
            
            $headers            = array();
            $headers[]          = 'Content-Type: text/html; charset=UTF-8';
            if( !empty( $admin_from ) ){
                $headers[]          = 'From: '. $admin_from;
            }
            
            if( !empty( $admin_to ) && !empty( $admin_subject ) && !empty( $admin_mail_body ) ){
                $admin_to_emails = explode(',', $admin_to );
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
                    $admin_mail_body = str_ireplace('['.$form_value["name"].']', esc_attr( $value_of_data ) , $admin_mail_body );
                    $admin_mail_reply        = str_ireplace('['.$form_value["name"].']', esc_attr( $value_of_data ) , $admin_mail_reply );
                }
                if( !empty( $admin_mail_reply ) ){
                    $admin_mail_reply_emails = explode(',', $admin_mail_reply );
                    if( !empty( $admin_mail_reply_emails ) && is_array( $admin_mail_reply_emails ) ){
                        foreach ( $admin_mail_reply_emails as $admin_mail_reply_email ){
                            $headers[]          = 'Reply-To: '. $admin_mail_reply_email;
                        }
                    }
                }
                
                if( !empty( $admin_mail_cc ) ){
                    $admin_mails_cc = explode(",", $admin_mail_cc);
                    if( !empty( $admin_mails_cc ) ){
                        foreach ( $admin_mails_cc as $cc_email ){
                            $headers[]          = 'Cc: '. $cc_email;
                        }
                    }
                }
                
                if( !empty( $admin_mail_bcc ) ){
                    $admin_mails_bcc = explode(",", $admin_mail_bcc);
                    if( !empty( $admin_mails_bcc ) ){
                        foreach ( $admin_mails_bcc as $bcc_email ){
                            $headers[]          = 'Bcc: '. $bcc_email;
                        }
                    }
                }
                
                $admin_mail_body = preg_replace('/\[[^\]]+\]/', '-', $admin_mail_body);
                wp_mail( $admin_to_emails, $admin_subject, $admin_mail_body, $headers );
            }
        }
    }
} new Custom_Contact_Form_Admin_Mail();
