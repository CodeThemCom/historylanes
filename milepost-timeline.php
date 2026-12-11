<?php
/**
 * Plugin Name:       Milepost Timeline
 * Plugin URI:        https://codethem.com/milepost-timeline
 * Description:       Mark every milestone. Beautiful vertical and horizontal timelines for the block editor with per-card colors, 55 built-in SVG icons, and emoji markers. Free forever.
 * Version:           1.0.0
 * Requires at least: 6.3
 * Requires PHP:      7.4
 * Author:            CodeThem
 * Author URI:        https://codethem.com
 * License:           GPL-2.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       milepost-timeline
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Register the Timeline and Timeline Item blocks
 */
function milepost_timeline_register() {
	// Register Timeline parent block
	register_block_type( __DIR__ . '/build/timeline' );

	// Register Timeline Item child block
	register_block_type( __DIR__ . '/build/timeline-item' );
}
add_action( 'init', 'milepost_timeline_register' );
