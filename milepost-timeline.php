<?php
/**
 * Plugin Name:       Milepost - Vertical & Horizontal Timeline
 * Plugin URI:        https://codethem.com/milepost-timeline
 * Description:       Mark every milestone. Beautiful vertical and horizontal timelines for the block editor with per-card colors, 94 built-in SVG icons, and emoji markers. Free forever.
 * Version:           1.0.0
 * Requires at least: 6.3
 * Requires PHP:      7.4
 * Author:            CodeThem
 * Author URI:        https://codethem.com
 * License:           GPL-2.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       milepost-timeline
 *
 * @package milepost-timeline
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'MILEPOST_VERSION', '1.0.0' );
define( 'MILEPOST_FILE', __FILE__ );

require_once __DIR__ . '/includes/settings.php';
require_once __DIR__ . '/includes/kses.php';
require_once __DIR__ . '/includes/lanes.php';
require_once __DIR__ . '/includes/patterns.php';

/**
 * Register the Timeline and Timeline Item blocks.
 */
function milepost_timeline_register() {
	// Register Timeline parent block.
	register_block_type( __DIR__ . '/build/timeline' );

	// Register Timeline Item child block.
	register_block_type( __DIR__ . '/build/timeline-item' );
}
add_action( 'init', 'milepost_timeline_register' );
