<!doctype html>
<html <?php language_attributes(); ?>>
    <head>
        <meta charset="<?php bloginfo( 'charset' ); ?>">
        <?php
            $page_header_content = do_blocks( '<!-- wp:template-part {"slug":"header","tagName":"header","className":"site-header"} /-->' );
            $page_footer_content = do_blocks( '<!-- wp:template-part {"slug":"footer","tagName":"footer","className":"site-footer"} /-->' );
        ?>
        <?php wp_head(); ?>
    </head>
    <body <?php body_class(); ?>>
        <?php wp_body_open(); ?>

        <div class="wp-site-blocks wp-site-service-locator-block"> 
             <!-- Site Header -->
            <?php echo wp_kses_post($page_header_content); ?>
            <?php
            
            // Namespace declaration if needed
            use GDI_Service_Locator\Inc\Front;

            // Retrieve query variables
            $country            = get_query_var('country');
            $state              = get_query_var('state');
            $city               = urldecode( get_query_var( 'city' ) );
            $city               = ucwords( strtolower( $city ) );
            $service_type       = filter_input( INPUT_GET, 'service-type', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
            $zipcode            = filter_input( INPUT_GET, 'zipcode', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
            $zipcode            = trim( wp_unslash( $zipcode ) ); // Remove slashes and whitespace

            // Initialize the Front class
            $front = Front::get_instance();

            // Get the service_type_term object for the given service_type slug in the 'service-type' taxonomy
            $service_type_term = get_term_by( 'slug', $service_type, 'service-type' );
            $service_type_id   = isset( $service_type_term->term_id ) ? $service_type_term->term_id : '';
            ?>
            <main id="primary" class="site-main md-prime-main u-padding-t80 u-bg-lightgray">
                <div class="service-locator-main-wrapper">
                    <?php
                
                    // Check if query variables are set and valid
                    if ($country && $state && $zipcode ) {
                        $allowed_html = $front->get_allowed_html();
                  
                        // Generate the HTML for a dynamic hero banner section.
                        $front->get_dynamic_hero_banner_html( $city, $service_type_term, $zipcode );

                        // Generate HTML for corporate information based on service_type_term, zipcode, country and state.
                        $corp_info_result       = $front->generate_corp_info_html($service_type_term, $zipcode, $country, $state );
                        $brand_ids              = isset( $corp_info_result['brand_ids'] ) ? $corp_info_result['brand_ids'] : '';
         
                        $brand_ids_unique_array = array_unique($brand_ids);
                        if( is_array( $brand_ids ) && !empty( $brand_ids ) ) {
                            $corp_info_html = isset( $corp_info_result['html'] ) ? $corp_info_result['html'] : '';
                            if( !empty( $corp_info_html ) ) {
                                echo wp_kses($corp_info_html, $allowed_html );
                            }
                        } else {
                            $front->service_locator_no_results_html($service_type_id);
                        }
                        
                        // Generate the HTML for a how to guide section.
                        $front->get_how_to_guide_html( $service_type_id, $brand_ids_unique_array, $state );
                        
                    } else {

                        // Redirect to the s\Service Locator page.
                        $service_locator_page_url = esc_url( home_url());
                        wp_safe_redirect( $service_locator_page_url, 301 );
                        
                        exit();
                    }
                    ?>
                </div>	
            </main><!-- #main -->
            <!-- Site Footer as defined in template parts -->
            <?php echo wp_kses_post($page_footer_content); ?>
        </div> 

        <?php wp_footer(); ?>
    </body>
</html>