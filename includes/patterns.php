<?php
/**
 * Milepost block patterns: examples of branching lanes, in a "Milepost" category.
 *
 * @package milepost-timeline
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Register the pattern category and the patterns in patterns/.
 */
function milepost_register_patterns() {
	if ( ! function_exists( 'register_block_pattern' ) ) {
		return;
	}

	register_block_pattern_category(
		'milepost',
		array(
			'label'       => __( 'Milepost timelines', 'milepost-timeline' ),
			'description' => __( 'Timelines whose lanes branch and merge.', 'milepost-timeline' ),
		)
	);

	foreach ( array( 'company-history', 'our-story', 'product-roadmap' ) as $slug ) {
		$pattern = require dirname( __DIR__ ) . '/patterns/' . $slug . '.php';
		if ( is_array( $pattern ) ) {
			register_block_pattern( 'milepost/' . $slug, $pattern );
		}
	}
}
add_action( 'init', 'milepost_register_patterns' );
