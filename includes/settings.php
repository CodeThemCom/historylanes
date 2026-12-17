<?php
/**
 * Milepost global settings: Settings → Milepost Timeline.
 *
 * Stores site-wide defaults in the `milepost_settings` option. A timeline or
 * item that leaves a setting empty in the block sidebar uses these defaults,
 * so changing them here restyles every timeline that hasn't overridden them.
 *
 * @package milepost-timeline
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MILEPOST_OPTION = 'milepost_settings';

/** Built-in colours, used when a setting is left empty. Keep in sync with the SCSS fallbacks. */
const MILEPOST_BUILTIN_COLORS = array(
	'line_color'    => '#3858e9',
	'icon_color'    => '#ffffff',
	'icon_bg_color' => '#3858e9',
	'card_bg_color' => '#f9f9f9',
);

/**
 * Allowed values for the select settings.
 *
 * @return array<string, array<string, string>>
 */
function milepost_setting_choices() {
	return array(
		'orientation'  => array(
			'vertical'   => __( 'Vertical', 'milepost-timeline' ),
			'horizontal' => __( 'Horizontal', 'milepost-timeline' ),
		),
		'hover_effect' => array(
			'none'    => __( 'None', 'milepost-timeline' ),
			'lift'    => __( 'Lift', 'milepost-timeline' ),
			'shadow'  => __( 'Shadow', 'milepost-timeline' ),
			'grow'    => __( 'Grow', 'milepost-timeline' ),
			'outline' => __( 'Outline', 'milepost-timeline' ),
		),
	);
}

/**
 * Default values for every setting.
 *
 * @return array<string, mixed>
 */
function milepost_default_settings() {
	return array(
		'orientation'      => 'vertical',
		'hover_effect'     => 'lift',
		'use_theme_colors' => false,
		'line_color'       => '',
		'icon_color'       => '',
		'icon_bg_color'    => '',
		'card_bg_color'    => '',
	);
}

/**
 * Saved settings merged over the defaults.
 *
 * @return array<string, mixed>
 */
function milepost_get_settings() {
	$saved = get_option( MILEPOST_OPTION, array() );
	return wp_parse_args( is_array( $saved ) ? $saved : array(), milepost_default_settings() );
}

/**
 * Sanitize the settings form.
 *
 * @param mixed $input Raw form values.
 * @return array<string, mixed>
 */
function milepost_sanitize_settings( $input ) {
	$input    = is_array( $input ) ? $input : array();
	$defaults = milepost_default_settings();
	$choices  = milepost_setting_choices();
	$clean    = array();

	foreach ( $choices as $key => $allowed ) {
		$value         = isset( $input[ $key ] ) ? sanitize_key( $input[ $key ] ) : '';
		$clean[ $key ] = isset( $allowed[ $value ] ) ? $value : $defaults[ $key ];
	}

	$clean['use_theme_colors'] = ! empty( $input['use_theme_colors'] );

	foreach ( array_keys( MILEPOST_BUILTIN_COLORS ) as $key ) {
		$value         = isset( $input[ $key ] ) ? sanitize_hex_color( $input[ $key ] ) : '';
		$clean[ $key ] = $value ? strtolower( $value ) : '';
	}

	return $clean;
}

/**
 * The accent colour of the active theme's palette, if it has one.
 *
 * @return array{slug: string, name: string, color: string}|null
 */
function milepost_theme_accent() {
	if ( ! function_exists( 'wp_get_global_settings' ) ) {
		return null;
	}

	$palette = wp_get_global_settings( array( 'color', 'palette', 'theme' ) );
	if ( empty( $palette ) || ! is_array( $palette ) ) {
		return null;
	}

	$by_slug = array();
	foreach ( $palette as $entry ) {
		if ( ! empty( $entry['slug'] ) && ! empty( $entry['color'] ) ) {
			$by_slug[ $entry['slug'] ] = $entry;
		}
	}

	foreach ( array( 'primary', 'accent', 'accent-1', 'secondary', 'contrast' ) as $slug ) {
		if ( isset( $by_slug[ $slug ] ) ) {
			return array(
				'slug'  => $slug,
				'name'  => isset( $by_slug[ $slug ]['name'] ) ? (string) $by_slug[ $slug ]['name'] : $slug,
				'color' => (string) $by_slug[ $slug ]['color'],
			);
		}
	}

	return null;
}

/**
 * White or near-black, whichever reads better on the given hex colour.
 *
 * @param string $hex Background colour.
 * @param string $fallback Returned when $hex isn't a hex colour.
 * @return string
 */
function milepost_contrast_color( $hex, $fallback ) {
	$hex = sanitize_hex_color( $hex );
	if ( ! $hex ) {
		return $fallback;
	}

	$hex = ltrim( $hex, '#' );
	if ( 3 === strlen( $hex ) ) {
		$hex = $hex[0] . $hex[0] . $hex[1] . $hex[1] . $hex[2] . $hex[2];
	}

	$channels = array();
	foreach ( array( 0, 2, 4 ) as $offset ) {
		$c          = hexdec( substr( $hex, $offset, 2 ) ) / 255;
		$channels[] = $c <= 0.03928 ? $c / 12.92 : pow( ( $c + 0.055 ) / 1.055, 2.4 );
	}
	$luminance = 0.2126 * $channels[0] + 0.7152 * $channels[1] + 0.0722 * $channels[2];

	// Pick the side with the higher WCAG contrast ratio against white (1.0) or #111 (~0.0056).
	return ( 1.05 / ( $luminance + 0.05 ) ) >= ( ( $luminance + 0.05 ) / 0.0556 ) ? '#ffffff' : '#111111';
}

/**
 * CSS custom properties for the global defaults, or '' when nothing differs
 * from the built-in colours (the stylesheet's fallbacks cover that case).
 *
 * @return string
 */
function milepost_default_css() {
	$settings = milepost_get_settings();
	$vars     = array();

	foreach ( MILEPOST_BUILTIN_COLORS as $key => $builtin ) {
		if ( '' !== $settings[ $key ] && $builtin !== $settings[ $key ] ) {
			$vars[ str_replace( '_', '-', $key ) ] = $settings[ $key ];
		}
	}

	if ( $settings['use_theme_colors'] ) {
		$accent = milepost_theme_accent();
		if ( $accent ) {
			$accent_var            = 'var(--wp--preset--color--' . sanitize_key( $accent['slug'] ) . ')';
			$vars['line-color']    = $accent_var;
			$vars['icon-bg-color'] = $accent_var;
			$vars['link-color']    = $accent_var;
			$vars['icon-color']    = milepost_contrast_color( $accent['color'], '#ffffff' );
		}
	} elseif ( isset( $vars['icon-bg-color'] ) ) {
		$vars['link-color'] = $vars['icon-bg-color'];
	}

	if ( ! $vars ) {
		return '';
	}

	$css = ':root{';
	foreach ( $vars as $name => $value ) {
		$css .= '--milepost-default-' . $name . ':' . $value . ';';
	}
	return $css . '}';
}

/**
 * Print the defaults with the timeline stylesheet (frontend and editor), and
 * hand the editor the defaults it needs to preview un-overridden blocks.
 */
function milepost_attach_defaults() {
	$css = milepost_default_css();
	if ( $css ) {
		wp_add_inline_style( 'milepost-timeline-style', $css );
	}

	$settings = milepost_get_settings();
	$data     = array(
		'orientation' => $settings['orientation'],
		'hoverEffect' => $settings['hover_effect'],
		'settingsUrl' => current_user_can( 'manage_options' ) ? admin_url( 'options-general.php?page=milepost' ) : '',
	);
	$script   = 'window.milepostSettings = ' . wp_json_encode( $data ) . ';';

	foreach ( array( 'milepost-timeline-editor-script', 'milepost-timeline-item-editor-script' ) as $handle ) {
		wp_add_inline_script( $handle, $script, 'before' );
	}
}
add_action( 'init', 'milepost_attach_defaults', 20 );

/**
 * Add the global orientation and hover classes to timelines that don't set their own.
 *
 * @param string $content Rendered block HTML.
 * @return string
 */
function milepost_render_timeline( $content ) {
	if ( ! class_exists( 'WP_HTML_Tag_Processor' ) ) {
		return $content;
	}

	$tags = new WP_HTML_Tag_Processor( $content );
	if ( ! $tags->next_tag() ) {
		return $content;
	}

	$classes  = (string) $tags->get_attribute( 'class' );
	$settings = milepost_get_settings();

	// Lane timelines always use the branching layout, so they get no orientation.
	if ( false === strpos( $classes, 'milepost-orientation-' ) && false === strpos( $classes, 'milepost-has-lanes' ) ) {
		$tags->add_class( 'milepost-orientation-' . $settings['orientation'] );
	}
	if ( false === strpos( $classes, 'milepost-hover-' ) ) {
		$tags->add_class( 'milepost-hover-' . $settings['hover_effect'] );
	}

	return $tags->get_updated_html();
}
add_filter( 'render_block_milepost/timeline', 'milepost_render_timeline' );

/**
 * Register the option and the settings page.
 */
function milepost_register_settings() {
	register_setting(
		'milepost',
		MILEPOST_OPTION,
		array(
			'type'              => 'array',
			'sanitize_callback' => 'milepost_sanitize_settings',
			'default'           => milepost_default_settings(),
		)
	);
}
add_action( 'admin_init', 'milepost_register_settings' );

/**
 * Add Settings → Milepost Timeline.
 */
function milepost_add_settings_page() {
	$hook = add_options_page(
		__( 'Milepost Timeline Settings', 'milepost-timeline' ),
		__( 'Milepost Timeline', 'milepost-timeline' ),
		'manage_options',
		'milepost',
		'milepost_render_settings_page'
	);

	add_action( 'admin_print_styles-' . $hook, 'milepost_settings_assets' );
}
add_action( 'admin_menu', 'milepost_add_settings_page' );

/**
 * Colour picker and page styles, on the settings page only.
 */
function milepost_settings_assets() {
	$base = plugin_dir_url( MILEPOST_FILE ) . 'assets/';

	wp_enqueue_style( 'wp-color-picker' );
	wp_enqueue_style( 'milepost-admin', $base . 'admin.css', array(), MILEPOST_VERSION );
	wp_enqueue_script( 'milepost-admin', $base . 'admin.js', array( 'wp-color-picker' ), MILEPOST_VERSION, true );
}

/**
 * "Settings" link on the Plugins screen.
 *
 * @param string[] $links Existing action links.
 * @return string[]
 */
function milepost_action_links( $links ) {
	$url = admin_url( 'options-general.php?page=milepost' );
	array_unshift( $links, '<a href="' . esc_url( $url ) . '">' . esc_html__( 'Settings', 'milepost-timeline' ) . '</a>' );
	return $links;
}
add_filter( 'plugin_action_links_' . plugin_basename( MILEPOST_FILE ), 'milepost_action_links' );

/**
 * A select field.
 *
 * @param string $key      Setting key.
 * @param string $value    Current value.
 * @param string $label_id Id for the <label>.
 */
function milepost_select_field( $key, $value, $label_id ) {
	$choices = milepost_setting_choices();
	printf( '<select id="%1$s" name="%2$s[%3$s]">', esc_attr( $label_id ), esc_attr( MILEPOST_OPTION ), esc_attr( $key ) );
	foreach ( $choices[ $key ] as $option => $label ) {
		printf( '<option value="%1$s"%2$s>%3$s</option>', esc_attr( $option ), selected( $value, $option, false ), esc_html( $label ) );
	}
	echo '</select>';
}

/**
 * A colour picker field.
 *
 * @param string $key   Setting key.
 * @param string $value Current value ('' = built-in).
 */
function milepost_color_field( $key, $value ) {
	printf(
		'<input type="text" class="milepost-color" id="milepost-%1$s" name="%2$s[%3$s]" value="%4$s" data-default-color="%5$s" />',
		esc_attr( str_replace( '_', '-', $key ) ),
		esc_attr( MILEPOST_OPTION ),
		esc_attr( $key ),
		esc_attr( $value ),
		esc_attr( MILEPOST_BUILTIN_COLORS[ $key ] )
	);
}

/**
 * Link to codethem.com, tagged so CodeThem can see where visits come from.
 *
 * @param string $path    Path on codethem.com.
 * @param string $content utm_content value.
 * @return string
 */
function milepost_codethem_url( $path, $content ) {
	return add_query_arg(
		array(
			'utm_source'   => 'milepost',
			'utm_medium'   => 'plugin-settings',
			'utm_campaign' => 'milepost-timeline',
			'utm_content'  => $content,
		),
		'https://codethem.com' . $path
	);
}

/**
 * Render Settings → Milepost Timeline.
 */
function milepost_render_settings_page() {
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}

	$settings = milepost_get_settings();
	$accent   = milepost_theme_accent();
	$name     = MILEPOST_OPTION;
	?>
	<div class="wrap milepost-settings">
		<h1><?php esc_html_e( 'Milepost Timeline Settings', 'milepost-timeline' ); ?></h1>
		<p class="milepost-settings__intro">
			<?php esc_html_e( 'Site-wide defaults for your timelines. Any timeline or item can still override them in the block sidebar. Timelines that don\'t override a setting follow these defaults, including ones you have already published.', 'milepost-timeline' ); ?>
		</p>

		<div class="milepost-settings__layout">
			<form method="post" action="options.php" class="milepost-settings__main">
				<?php settings_fields( 'milepost' ); ?>

				<h2><?php esc_html_e( 'Layout', 'milepost-timeline' ); ?></h2>
				<table class="form-table" role="presentation">
					<tr>
						<th scope="row"><label for="milepost-orientation"><?php esc_html_e( 'Default orientation', 'milepost-timeline' ); ?></label></th>
						<td><?php milepost_select_field( 'orientation', $settings['orientation'], 'milepost-orientation' ); ?></td>
					</tr>
					<tr>
						<th scope="row"><label for="milepost-hover-effect"><?php esc_html_e( 'Card hover effect', 'milepost-timeline' ); ?></label></th>
						<td>
							<?php milepost_select_field( 'hover_effect', $settings['hover_effect'], 'milepost-hover-effect' ); ?>
							<p class="description"><?php esc_html_e( 'How a card reacts when a visitor hovers over it or tabs to its link. Movement is turned off for visitors who prefer reduced motion.', 'milepost-timeline' ); ?></p>
						</td>
					</tr>
				</table>

				<h2><?php esc_html_e( 'Colors', 'milepost-timeline' ); ?></h2>
				<table class="form-table" role="presentation">
					<tr>
						<th scope="row"><?php esc_html_e( 'Theme colors', 'milepost-timeline' ); ?></th>
						<td>
							<label>
								<input type="checkbox" name="<?php echo esc_attr( $name ); ?>[use_theme_colors]" value="1" <?php checked( $settings['use_theme_colors'] ); ?> />
								<?php esc_html_e( 'Use my theme\'s accent color for the line, markers and links', 'milepost-timeline' ); ?>
							</label>
							<p class="description">
								<?php
								if ( $accent ) {
									printf(
										/* translators: 1: colour name from the theme, 2: colour value */
										esc_html__( 'Your theme\'s accent color: %1$s (%2$s). The icon color is picked automatically to stay readable on it.', 'milepost-timeline' ),
										'<strong>' . esc_html( $accent['name'] ) . '</strong>',
										'<code>' . esc_html( $accent['color'] ) . '</code>'
									);
								} else {
									esc_html_e( 'Your theme doesn\'t define an accent color, so the colors below are used instead.', 'milepost-timeline' );
								}
								?>
							</p>
						</td>
					</tr>
					<tr>
						<th scope="row"><label for="milepost-line-color"><?php esc_html_e( 'Line color', 'milepost-timeline' ); ?></label></th>
						<td><?php milepost_color_field( 'line_color', $settings['line_color'] ); ?></td>
					</tr>
					<tr>
						<th scope="row"><label for="milepost-icon-bg-color"><?php esc_html_e( 'Marker color', 'milepost-timeline' ); ?></label></th>
						<td><?php milepost_color_field( 'icon_bg_color', $settings['icon_bg_color'] ); ?></td>
					</tr>
					<tr>
						<th scope="row"><label for="milepost-icon-color"><?php esc_html_e( 'Icon color', 'milepost-timeline' ); ?></label></th>
						<td><?php milepost_color_field( 'icon_color', $settings['icon_color'] ); ?></td>
					</tr>
					<tr>
						<th scope="row"><label for="milepost-card-bg-color"><?php esc_html_e( 'Card background', 'milepost-timeline' ); ?></label></th>
						<td>
							<?php milepost_color_field( 'card_bg_color', $settings['card_bg_color'] ); ?>
							<p class="description"><?php esc_html_e( 'Leave a color empty to use Milepost\'s built-in color. With theme colors on, the line, marker and icon colors are only used if your theme has no accent color.', 'milepost-timeline' ); ?></p>
						</td>
					</tr>
				</table>

				<?php submit_button(); ?>
			</form>

			<aside class="milepost-settings__sidebar" aria-label="<?php esc_attr_e( 'About Milepost', 'milepost-timeline' ); ?>">
				<div class="milepost-card milepost-card--brand">
					<h2><?php esc_html_e( 'Built by CodeThem', 'milepost-timeline' ); ?></h2>
					<p><?php esc_html_e( 'We build custom WordPress blocks, plugins and sites. Milepost is free, all of it, forever. It\'s how we show the kind of work we do.', 'milepost-timeline' ); ?></p>
					<p><strong><?php esc_html_e( 'Need a custom block or plugin?', 'milepost-timeline' ); ?></strong></p>
					<p>
						<a class="button button-primary" href="<?php echo esc_url( milepost_codethem_url( '/contact-us/', 'hire-cta' ) ); ?>" target="_blank" rel="noopener">
							<?php esc_html_e( 'Talk to CodeThem', 'milepost-timeline' ); ?>
						</a>
					</p>
					<p><a href="<?php echo esc_url( milepost_codethem_url( '/', 'brand-link' ) ); ?>" target="_blank" rel="noopener">codethem.com</a></p>
				</div>

				<div class="milepost-card">
					<h2><?php esc_html_e( 'Enjoying Milepost?', 'milepost-timeline' ); ?></h2>
					<p><?php esc_html_e( 'A short review on WordPress.org helps other people find it.', 'milepost-timeline' ); ?></p>
					<p>
						<a href="https://wordpress.org/support/plugin/milepost-timeline/reviews/#new-post" target="_blank" rel="noopener">
							<?php esc_html_e( 'Leave a review', 'milepost-timeline' ); ?> &rarr;
						</a>
					</p>
				</div>

				<div class="milepost-card">
					<h2><?php esc_html_e( 'Help', 'milepost-timeline' ); ?></h2>
					<ul>
						<li><a href="<?php echo esc_url( milepost_codethem_url( '/milepost-timeline/', 'docs' ) ); ?>" target="_blank" rel="noopener"><?php esc_html_e( 'Guides and examples', 'milepost-timeline' ); ?></a></li>
						<li><a href="https://wordpress.org/support/plugin/milepost-timeline/" target="_blank" rel="noopener"><?php esc_html_e( 'Support forum', 'milepost-timeline' ); ?></a></li>
					</ul>
				</div>
			</aside>
		</div>
	</div>
	<?php
}
