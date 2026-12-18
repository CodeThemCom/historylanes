<?php
/**
 * Historylanes lanes: timelines whose lines branch and merge.
 *
 * The graph is a line-by-line port of src/lanes/graph.mjs; both are tested
 * against tests/lanes-fixtures.json. The rail is drawn here, at render time,
 * so saved post content only holds the lane settings.
 *
 * @package historylanes
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const HISTORYLANES_MAX_LANES    = 4;
const HISTORYLANES_LANE_PALETTE = array( '#38a169', '#ed8936', '#805ad5' );

/**
 * Compute the lanes graph. See computeGraph() in src/lanes/graph.mjs.
 *
 * @param array $lanes Lanes: arrays with id, and optional from and into.
 * @param array $items Per item, in order: a lane id, or an array with lane and mergeIn.
 * @return array{rows: array, warnings: array}
 */
function historylanes_lanes_graph( array $lanes, array $items ) {
	$index = array();
	foreach ( array_values( $lanes ) as $i => $lane ) {
		$index[ (string) ( isset( $lane['id'] ) ? $lane['id'] : '' ) ] = $i;
	}
	$lanes = array_values( $lanes );
	$count = count( $lanes );

	$lane_of  = array();
	$merge_in = array();
	foreach ( array_values( $items ) as $item ) {
		$id         = is_array( $item ) ? ( isset( $item['lane'] ) ? $item['lane'] : '' ) : $item;
		$ids        = is_array( $item ) && isset( $item['mergeIn'] ) && is_array( $item['mergeIn'] ) ? $item['mergeIn'] : array();
		$lane_of[]  = ( is_string( $id ) && '' !== $id && isset( $index[ $id ] ) ) ? $index[ $id ] : 0;
		$merge_in[] = array_values( array_filter( $ids, 'is_string' ) );
	}

	$link = function ( $id, $own ) use ( $index ) {
		return ( is_string( $id ) && '' !== $id && isset( $index[ $id ] ) && $index[ $id ] !== $own ) ? $index[ $id ] : null;
	};

	$first = array_fill( 0, $count, -1 );
	$last  = array_fill( 0, $count, -1 );
	foreach ( $lane_of as $r => $l ) {
		if ( -1 === $first[ $l ] ) {
			$first[ $l ] = $r;
		}
		$last[ $l ] = $r;
	}

	$rows = array();
	foreach ( $lane_of as $l ) {
		$rows[] = array(
			'lane'     => $l,
			'segments' => array(),
			'curves'   => array(),
			'forkFrom' => null,
			'mergesIn' => array(),
		);
	}
	$warnings = array();

	// Ends first: forks need to know how far the parent lane reaches.
	$end      = $last;
	$merge_to = array_fill( 0, $count, null );
	foreach ( $lanes as $l => $lane ) {
		$t = $link( isset( $lane['into'] ) ? $lane['into'] : '', $l );
		if ( -1 === $first[ $l ] || null === $t ) {
			continue;
		}
		// The first later item of T that asks for this lane, else T's next item.
		$row  = -1;
		$next = -1;
		$id   = (string) $lane['id'];
		for ( $r = $last[ $l ] + 1, $n = count( $lane_of ); $r < $n; $r++ ) {
			if ( $lane_of[ $r ] !== $t ) {
				continue;
			}
			if ( -1 === $next ) {
				$next = $r;
			}
			if ( in_array( $id, $merge_in[ $r ], true ) ) {
				$row = $r;
				break;
			}
		}
		if ( -1 === $row ) {
			$row = $next;
		}
		if ( -1 === $row ) {
			$warnings[] = array( 'merge', $l, $t );
			continue;
		}
		$end[ $l ]      = $row;
		$merge_to[ $l ] = $t;
	}

	foreach ( $lanes as $l => $lane ) {
		if ( -1 === $first[ $l ] ) {
			continue;
		}
		$s = $first[ $l ];

		$p = $link( isset( $lane['from'] ) ? $lane['from'] : '', $l );
		if ( null !== $p ) {
			if ( -1 !== $first[ $p ] && $first[ $p ] < $s && $end[ $p ] >= $s ) {
				$rows[ $s - 1 ]['curves'][] = array( $p, $l, $l );
				$rows[ $s ]['forkFrom']     = $p;
			} else {
				$warnings[] = array( 'fork', $l, $p );
			}
		}

		// The line runs between these two markers.
		$line_end = null === $merge_to[ $l ] ? $end[ $l ] : $end[ $l ] - 1;
		for ( $r = $s; $r <= $line_end; $r++ ) {
			$from = $r === $s ? 'marker' : 'top';
			$to   = $r === $line_end ? 'marker' : 'bottom';
			if ( ! ( 'marker' === $from && 'marker' === $to ) ) {
				$rows[ $r ]['segments'][] = array( $l, $from, $to );
			}
		}

		if ( null !== $merge_to[ $l ] ) {
			$rows[ $end[ $l ] - 1 ]['curves'][] = array( $l, $merge_to[ $l ], $l );
			$rows[ $end[ $l ] ]['mergesIn'][]   = $l;
		}
	}

	return array(
		'rows'     => $rows,
		'warnings' => $warnings,
	);
}

/**
 * Clean the lanes attribute of a timeline: at most 4 lanes, string ids, hex colours.
 *
 * @param mixed $lanes Raw attribute.
 * @return array
 */
function historylanes_lanes_clean( $lanes ) {
	if ( ! is_array( $lanes ) ) {
		return array();
	}
	$clean = array();
	foreach ( array_slice( array_values( $lanes ), 0, HISTORYLANES_MAX_LANES ) as $lane ) {
		if ( ! is_array( $lane ) || ! isset( $lane['id'] ) || ! is_scalar( $lane['id'] ) ) {
			continue;
		}
		$clean[] = array(
			'id'    => (string) $lane['id'],
			'label' => isset( $lane['label'] ) && is_scalar( $lane['label'] ) ? (string) $lane['label'] : '',
			'color' => isset( $lane['color'] ) && is_string( $lane['color'] ) ? (string) sanitize_hex_color( $lane['color'] ) : '',
			'from'  => isset( $lane['from'] ) && is_scalar( $lane['from'] ) ? (string) $lane['from'] : '',
			'into'  => isset( $lane['into'] ) && is_scalar( $lane['into'] ) ? (string) $lane['into'] : '',
		);
	}
	return $clean;
}

/**
 * CSS colour of lane $i. See laneColor() in src/lanes/graph.mjs.
 *
 * @param array $lanes Clean lanes.
 * @param int   $i     Lane index.
 * @return string
 */
function historylanes_lane_color( array $lanes, $i ) {
	if ( ! empty( $lanes[ $i ]['color'] ) ) {
		return $lanes[ $i ]['color'];
	}
	return 0 === $i
		? 'var(--historylanes-line-color, var(--historylanes-default-line-color, #3858e9))'
		: HISTORYLANES_LANE_PALETTE[ ( $i - 1 ) % count( HISTORYLANES_LANE_PALETTE ) ];
}

/**
 * Display name of lane $i.
 *
 * @param array $lanes Clean lanes.
 * @param int   $i     Lane index.
 * @return string
 */
function historylanes_lane_label( array $lanes, $i ) {
	if ( isset( $lanes[ $i ] ) && '' !== trim( $lanes[ $i ]['label'] ) ) {
		return $lanes[ $i ]['label'];
	}
	/* translators: %d: lane number */
	return sprintf( __( 'Lane %d', 'historylanes' ), $i + 1 );
}

/**
 * The decorative rail of one row.
 *
 * @param array $row   Row from historylanes_lanes_graph().
 * @param array $lanes Clean lanes.
 * @return string
 */
function historylanes_lanes_rail_html( array $row, array $lanes ) {
	$html = '<div class="historylanes-rail" aria-hidden="true">';

	foreach ( $row['segments'] as $segment ) {
		list( $lane, $from, $to ) = $segment;
		$html                    .= sprintf(
			'<span class="historylanes-rail__line is-from-%1$s is-to-%2$s" style="--historylanes-lane:%3$d;--historylanes-lane-color:%4$s"></span>',
			esc_attr( $from ),
			esc_attr( $to ),
			$lane,
			esc_attr( historylanes_lane_color( $lanes, $lane ) )
		);
	}

	foreach ( $row['curves'] as $curve ) {
		list( $from, $to, $color ) = $curve;
		$path                      = $to > $from ? 'M0 0C0 50 100 50 100 100' : 'M100 0C100 50 0 50 0 100';
		$html                     .= sprintf(
			'<svg class="historylanes-rail__curve" style="--historylanes-curve-start:%1$d;--historylanes-curve-span:%2$d;--historylanes-lane-color:%3$s" viewBox="0 0 100 100" preserveAspectRatio="none" focusable="false"><path d="%4$s"/></svg>',
			min( $from, $to ),
			abs( $to - $from ),
			esc_attr( historylanes_lane_color( $lanes, $color ) ),
			$path
		);
	}

	return $html . '</div>';
}

/**
 * The lane label shown on a card, with forks and merges spelled out for screen readers.
 *
 * @param array $row         Row from historylanes_lanes_graph().
 * @param array $lanes       Clean lanes.
 * @param bool  $show_labels Show the label, or keep it for screen readers only.
 * @return string
 */
function historylanes_lanes_label_html( array $row, array $lanes, $show_labels ) {
	$lane  = $row['lane'];
	$name  = historylanes_lane_label( $lanes, $lane );
	$notes = array();

	if ( null !== $row['forkFrom'] ) {
		/* translators: 1: lane name, 2: the lane it branches from */
		$notes[] = sprintf( __( '%1$s branches from %2$s here.', 'historylanes' ), $name, historylanes_lane_label( $lanes, $row['forkFrom'] ) );
	}
	foreach ( $row['mergesIn'] as $merging ) {
		/* translators: 1: lane name, 2: the lane it merges into */
		$notes[] = sprintf( __( '%1$s merges into %2$s here.', 'historylanes' ), historylanes_lane_label( $lanes, $merging ), $name );
	}

	$sr = $notes ? '<span class="historylanes-sr-only"> ' . esc_html( implode( ' ', $notes ) ) . '</span>' : '';

	return sprintf(
		'<span class="historylanes-item-lane%1$s" style="--historylanes-lane-color:%2$s">%3$s%4$s</span>',
		$show_labels ? '' : ' historylanes-sr-only',
		esc_attr( historylanes_lane_color( $lanes, $lane ) ),
		esc_html( $name ),
		$sr
	);
}

/**
 * A random key, new on every request, that marks the lane data Historylanes itself
 * attached to an item. Post content can't know it, so an item can't bring its
 * own `__historylanesLanes` attribute and have it printed.
 *
 * @return string
 */
function historylanes_lanes_token() {
	static $token = null;
	if ( null === $token ) {
		$token = wp_generate_password( 32, false );
	}
	return $token;
}

/**
 * Before a lane timeline renders, give each of its items the rail and label of its row.
 *
 * @param array $parsed_block Parsed block.
 * @return array
 */
function historylanes_lanes_prepare( $parsed_block ) {
	if ( ! isset( $parsed_block['blockName'] ) || 'historylanes/timeline' !== $parsed_block['blockName'] ) {
		return $parsed_block;
	}

	$lanes = historylanes_lanes_clean( isset( $parsed_block['attrs']['lanes'] ) ? $parsed_block['attrs']['lanes'] : null );
	if ( count( $lanes ) < 2 || empty( $parsed_block['innerBlocks'] ) ) {
		return $parsed_block;
	}

	$positions = array();
	$items     = array();
	foreach ( $parsed_block['innerBlocks'] as $i => $inner ) {
		if ( isset( $inner['blockName'] ) && 'historylanes/timeline-item' === $inner['blockName'] ) {
			$attrs       = isset( $inner['attrs'] ) ? $inner['attrs'] : array();
			$positions[] = $i;
			$items[]     = array(
				'lane'    => isset( $attrs['lane'] ) && is_string( $attrs['lane'] ) ? $attrs['lane'] : '',
				'mergeIn' => isset( $attrs['mergeIn'] ) && is_array( $attrs['mergeIn'] ) ? $attrs['mergeIn'] : array(),
			);
		}
	}

	$graph       = historylanes_lanes_graph( $lanes, $items );
	$show_labels = ! isset( $parsed_block['attrs']['showLaneLabels'] ) || false !== $parsed_block['attrs']['showLaneLabels'];

	foreach ( $graph['rows'] as $r => $row ) {
		$parsed_block['innerBlocks'][ $positions[ $r ] ]['attrs']['__historylanesLanes'] = array(
			'rail'  => historylanes_lanes_rail_html( $row, $lanes ),
			'label' => historylanes_lanes_label_html( $row, $lanes, $show_labels ),
			'style' => sprintf( '--historylanes-lane:%d;--historylanes-lane-color:%s', $row['lane'], historylanes_lane_color( $lanes, $row['lane'] ) ),
			'token' => historylanes_lanes_token(),
		);
	}

	return $parsed_block;
}
add_filter( 'render_block_data', 'historylanes_lanes_prepare' );

/**
 * Put the rail and the lane label into a lane timeline's item.
 *
 * @param string $content Rendered item HTML.
 * @param array  $block   Parsed block.
 * @return string
 */
function historylanes_lanes_render_item( $content, $block ) {
	if ( empty( $block['attrs']['__historylanesLanes'] ) || ! is_array( $block['attrs']['__historylanesLanes'] ) ) {
		return $content;
	}
	$lanes = $block['attrs']['__historylanesLanes'];

	// Only use what historylanes_lanes_prepare() attached during this request.
	if ( ! isset( $lanes['token'], $lanes['rail'], $lanes['label'], $lanes['style'] )
		|| ! is_string( $lanes['token'] ) || ! hash_equals( historylanes_lanes_token(), $lanes['token'] )
		|| ! is_string( $lanes['rail'] ) || ! is_string( $lanes['label'] ) || ! is_string( $lanes['style'] ) ) {
		return $content;
	}

	if ( class_exists( 'WP_HTML_Tag_Processor' ) ) {
		$tags = new WP_HTML_Tag_Processor( $content );
		if ( $tags->next_tag() ) {
			$style = trim( (string) $tags->get_attribute( 'style' ) );
			$tags->set_attribute( 'style', ( $style ? rtrim( $style, ';' ) . ';' : '' ) . $lanes['style'] );
			$content = $tags->get_updated_html();
		}
	}

	// The rail goes first inside the item; the label goes first inside the card.
	$content = preg_replace_callback(
		'/^(\s*<div\b[^>]*>)/',
		function ( $m ) use ( $lanes ) {
			return $m[1] . $lanes['rail'];
		},
		$content,
		1
	);

	$card = '<div class="historylanes-item-card">';
	$at   = strpos( $content, $card );
	if ( false !== $at ) {
		$content = substr_replace( $content, $card . $lanes['label'], $at, strlen( $card ) );
	}

	return $content;
}
add_filter( 'render_block_historylanes/timeline-item', 'historylanes_lanes_render_item', 10, 2 );
