<?php
/**
 * Let users without unfiltered_html (Authors, Contributors, multisite Editors)
 * save timelines with their icons.
 *
 * Timeline items save their icon as inline SVG. WordPress's post HTML filter
 * (kses) doesn't allow SVG, so for those users it removed every icon on save
 * and the items came back invalid in the editor. This allows only the tags and
 * attributes the icons in src/icons.js use: shapes and paint, nothing that can
 * load a URL or run script (no href, on* handlers, style, <use>, <a>,
 * <animate>, <foreignObject> or <script>).
 *
 * @package historylanes
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * SVG tags and attributes used by Historylanes icons. kses compares attribute
 * names in lower case, so viewBox is listed as viewbox.
 *
 * @return array<string, array<string, bool>>
 */
function historylanes_kses_icon_tags() {
	$paint = array(
		'fill'            => true,
		'stroke'          => true,
		'stroke-width'    => true,
		'stroke-linecap'  => true,
		'stroke-linejoin' => true,
	);

	return array(
		'svg'    => array_merge(
			$paint,
			array(
				'xmlns'       => true,
				'viewbox'     => true,
				'class'       => true,
				'aria-hidden' => true,
				'focusable'   => true,
			)
		),
		'path'   => array_merge( $paint, array( 'd' => true ) ),
		'circle' => array_merge(
			$paint,
			array(
				'cx' => true,
				'cy' => true,
				'r'  => true,
			)
		),
	);
}

/**
 * Add the icon tags to the 'post' kses rules, keeping anything already allowed.
 *
 * @param array<string, array<string, mixed>|bool> $tags    Allowed tags.
 * @param string|array                             $context kses context.
 * @return array<string, array<string, mixed>|bool>
 */
function historylanes_kses_allow_icons( $tags, $context ) {
	if ( 'post' !== $context || ! is_array( $tags ) ) {
		return $tags;
	}

	foreach ( historylanes_kses_icon_tags() as $tag => $attributes ) {
		$existing     = isset( $tags[ $tag ] ) && is_array( $tags[ $tag ] ) ? $tags[ $tag ] : array();
		$tags[ $tag ] = array_merge( $attributes, $existing );
	}

	return $tags;
}
add_filter( 'wp_kses_allowed_html', 'historylanes_kses_allow_icons', 10, 2 );
