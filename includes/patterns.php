<?php
/**
 * Historylanes block patterns: examples of branching lanes, in a "Historylanes" category.
 *
 * @package historylanes
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Register the pattern category and the patterns in patterns/.
 */
function historylanes_register_patterns() {
	if ( ! function_exists( 'register_block_pattern' ) ) {
		return;
	}

	register_block_pattern_category(
		'historylanes',
		array(
			'label'       => __( 'Historylanes timelines', 'historylanes' ),
			'description' => __( 'Timelines whose lanes branch and merge.', 'historylanes' ),
		)
	);

	foreach ( array( 'company-history', 'our-story', 'product-roadmap' ) as $slug ) {
		$pattern = require dirname( __DIR__ ) . '/patterns/' . $slug . '.php';
		if ( is_array( $pattern ) ) {
			register_block_pattern( 'historylanes/' . $slug, $pattern );
		}
	}
}
add_action( 'init', 'historylanes_register_patterns' );
