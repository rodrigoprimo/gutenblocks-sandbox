<?php
/**
 * Clone Post.
 *
 * @package great-day-improvements
 */

namespace GREAT_DAY_IMPROVEMENTS\Includes;

use GREAT_DAY_IMPROVEMENTS\Includes\Traits\Singleton;

/**
 * Class Assets
 */
class Clone_Post {
	use Singleton;

	/**
	 * Allowed Post Types
	 *
	 * @var array
	 */
	public $allowed_post_types = array();

	/**
	 * Construct method.
	 */
	protected function __construct() {

		$this->allowed_post_types = array(
			'post',
			'page',
		);

		// load class.
		$this->setup_hooks();
	}

	/**
	 * To register action/filter.
	 *
	 * @return void
	 * @since 1.0.0
	 */
	protected function setup_hooks() {
		/**
		 * Actions.
		 */
		add_filter( 'post_row_actions', array( $this, 'gdi_clone_post_actions' ), 10, 2 );
		add_filter( 'page_row_actions', array( $this, 'gdi_clone_post_actions' ), 10, 2 );

		// action for add admin bar menu.
		add_action( 'wp_before_admin_bar_render', array( $this, 'add_admin_bar_menu' ) );

		// Action for clone post.
		add_action( 'admin_action_copy_as_new_draft', array( $this, 'create_clone_post' ) );
	}

	/**
	 * Post Clone in Quick Actions
	 *
	 * @param array  $actions
	 * @param object $post
	 * @return array
	 * @since 1.0.0
	 */
	public function gdi_clone_post_actions( $actions, $post ) {
		
		if ( false !== in_array( $post->post_type, $this->allowed_post_types, true ) ) {
			$actions['gdi-clone'] = '<a href="' . esc_url( $this->create_clone_post_link( $post->ID ) ) . '" aria-label="Clone">Clone</a>';
		}

		return $actions;

	}

	/**
	 * Add admin bar menu link for copy new draft.
	 *
	 * @since 1.0.0
	 */
	public function add_admin_bar_menu() {

		global $wp_admin_bar;

		if ( ! is_admin_bar_showing() || ! is_admin() ) {
			return;
		}

		$draft_post_id = filter_input( INPUT_GET, 'post', FILTER_SANITIZE_NUMBER_INT );

		if ( isset( $draft_post_id ) && ! empty( $draft_post_id ) ) {

			$wp_admin_bar->add_menu(
				array(
					'id'    => 'copy_to_draft',
					'title' => 'Copy to new draft',
					'href'  => $this->create_clone_post_link( $draft_post_id ),
				)
			);
		}
	}

	/**
	 * Create clone post link for admin bar.
	 *
	 * @param int $post_id post id.
	 * @return string
	 *
	 * @since 1.0.0
	 */
	public function create_clone_post_link( $post_id ) {

		if ( ! $post_id || empty( $post_id ) ) {
			return '';
		}

		$action_name = 'copy_as_new_draft';
		$admin_url   = add_query_arg(
			array(
				'action' => $action_name,
				'post'   => $post_id,
			),
			admin_url( 'admin.php' )
		);

		return wp_nonce_url( apply_filters( 'create_clone_post_link', $admin_url, $post_id, 'display' ), 'clone_post_' . $post_id );
	}

	/**
	 * Create clone post.
	 *
	 * @since 1.0.0
	 */
	public function create_clone_post() {

		$copy_get_id     = filter_input( INPUT_GET, 'post', FILTER_SANITIZE_NUMBER_INT );
		$copy_get_action = filter_input( INPUT_GET, 'action', FILTER_SANITIZE_FULL_SPECIAL_CHARS );

		if ( ! isset( $copy_get_id ) || ( isset( $copy_get_action ) && 'copy_as_new_draft' !== $copy_get_action ) ) {
			wp_die( esc_html__( 'No post to duplicate has been supplied!', 'great-day-improvements' ) );
		}

		check_admin_referer( 'clone_post_' . $copy_get_id );

		$current_post    = get_post( $copy_get_id );
		$current_user    = wp_get_current_user();
		$new_post_author = $current_user->ID;

		if ( null !== $current_post ) {

			$new_post_args = array(
				'comment_status' => $current_post->comment_status,
				'ping_status'    => $current_post->ping_status,
				'post_author'    => $new_post_author,
				'post_content'   => $current_post->post_content,
				'post_excerpt'   => $current_post->post_excerpt,
				'post_name'      => $current_post->post_name,
				'post_parent'    => $current_post->post_parent,
				'post_password'  => $current_post->post_password,
				'post_status'    => 'draft',
				'post_title'     => $current_post->post_title,
				'post_type'      => $current_post->post_type,
				'to_ping'        => $current_post->to_ping,
				'menu_order'     => $current_post->menu_order,
			);

			$post_meta_info = get_post_meta( $copy_get_id, false, true );

			if ( is_array( $post_meta_info ) && count( $post_meta_info ) > 0 ) {

				$meta_blacklist = array( '_edit_lock', '_edit_last' );
				$fianl_meta     = array();

				foreach ( $post_meta_info as $key => $value ) {

					if ( ! in_array( $key, $meta_blacklist, true ) ) {
						$fianl_meta[ $key ] = maybe_unserialize( $value[0] );
					}
				}

				if ( count( $fianl_meta ) > 0 ) {

					$new_post_args['meta_input'] = $fianl_meta;
				}
			}

			$new_post_id = wp_insert_post( wp_slash( $new_post_args ) );

			$taxonomies = get_object_taxonomies( $current_post->post_type );

			if ( ! empty( $taxonomies ) && $taxonomies > 0 ) {

				foreach ( $taxonomies as $taxonomy ) {

					$post_terms = wp_get_object_terms( $copy_get_id, $taxonomy, array( 'fields' => 'slugs' ) );
					wp_set_object_terms( $new_post_id, $post_terms, $taxonomy, false );
				}
			}

			$admin_url = add_query_arg(
				array(
					'action' => 'edit',
					'post'   => $new_post_id,
				),
				admin_url( 'post.php' )
			);

			wp_safe_redirect( $admin_url );
			exit();

		} else {
			wp_die( esc_html__( 'Post creation failed, could not find original post', 'great-day-improvements' ) );
		}
	}


}
