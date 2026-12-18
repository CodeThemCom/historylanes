<?php
/**
 * Remove the Historylanes settings when the plugin is deleted.
 * Timelines in post content are left untouched.
 *
 * @package historylanes
 */

if ( ! defined( 'WP_UNINSTALL_PLUGIN' ) ) {
	exit;
}

delete_option( 'historylanes_settings' );
