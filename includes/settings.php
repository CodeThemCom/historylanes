<?php
/**
 * Historylanes global settings: Settings → Historylanes.
 *
 * Stores site-wide defaults in the `historylanes_settings` option. A timeline or
 * item that leaves a setting empty in the block sidebar uses these defaults,
 * so changing them here restyles every timeline that hasn't overridden them.
 *
 * @package historylanes
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const HISTORYLANES_OPTION = 'historylanes_settings';

/** Built-in colours, used when a setting is left empty. Keep in sync with the SCSS fallbacks. */
const HISTORYLANES_BUILTIN_COLORS = array(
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
function historylanes_setting_choices() {
	return array(
		'orientation'  => array(
			'vertical'   => __( 'Vertical', 'historylanes' ),
			'horizontal' => __( 'Horizontal', 'historylanes' ),
		),
		'hover_effect' => array(
			'none'    => __( 'None', 'historylanes' ),
			'lift'    => __( 'Lift', 'historylanes' ),
			'shadow'  => __( 'Shadow', 'historylanes' ),
			'grow'    => __( 'Grow', 'historylanes' ),
			'outline' => __( 'Outline', 'historylanes' ),
		),
	);
}

/**
 * Default values for every setting.
 *
 * @return array<string, mixed>
 */
function historylanes_default_settings() {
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
function historylanes_get_settings() {
	$saved = get_option( HISTORYLANES_OPTION, array() );
	return wp_parse_args( is_array( $saved ) ? $saved : array(), historylanes_default_settings() );
}

/**
 * Sanitize the settings form.
 *
 * @param mixed $input Raw form values.
 * @return array<string, mixed>
 */
function historylanes_sanitize_settings( $input ) {
	$input    = is_array( $input ) ? $input : array();
	$defaults = historylanes_default_settings();
	$choices  = historylanes_setting_choices();
	$clean    = array();

	foreach ( $choices as $key => $allowed ) {
		$value         = isset( $input[ $key ] ) ? sanitize_key( $input[ $key ] ) : '';
		$clean[ $key ] = isset( $allowed[ $value ] ) ? $value : $defaults[ $key ];
	}

	$clean['use_theme_colors'] = ! empty( $input['use_theme_colors'] );

	foreach ( array_keys( HISTORYLANES_BUILTIN_COLORS ) as $key ) {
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
function historylanes_theme_accent() {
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
function historylanes_contrast_color( $hex, $fallback ) {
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
function historylanes_default_css() {
	$settings = historylanes_get_settings();
	$vars     = array();

	foreach ( HISTORYLANES_BUILTIN_COLORS as $key => $builtin ) {
		if ( '' !== $settings[ $key ] && $builtin !== $settings[ $key ] ) {
			$vars[ str_replace( '_', '-', $key ) ] = $settings[ $key ];
		}
	}

	if ( $settings['use_theme_colors'] ) {
		$accent = historylanes_theme_accent();
		if ( $accent ) {
			$accent_var            = 'var(--wp--preset--color--' . sanitize_key( $accent['slug'] ) . ')';
			$vars['line-color']    = $accent_var;
			$vars['icon-bg-color'] = $accent_var;
			$vars['link-color']    = $accent_var;
			$vars['icon-color']    = historylanes_contrast_color( $accent['color'], '#ffffff' );
		}
	} elseif ( isset( $vars['icon-bg-color'] ) ) {
		$vars['link-color'] = $vars['icon-bg-color'];
	}

	if ( ! $vars ) {
		return '';
	}

	$css = ':root{';
	foreach ( $vars as $name => $value ) {
		$css .= '--historylanes-default-' . $name . ':' . $value . ';';
	}
	return $css . '}';
}

/**
 * Print the defaults with the timeline stylesheet (frontend and editor), and
 * hand the editor the defaults it needs to preview un-overridden blocks.
 */
function historylanes_attach_defaults() {
	$css = historylanes_default_css();
	if ( $css ) {
		wp_add_inline_style( 'historylanes-timeline-style', $css );
	}

	$settings = historylanes_get_settings();
	$data     = array(
		'orientation' => $settings['orientation'],
		'hoverEffect' => $settings['hover_effect'],
		'settingsUrl' => current_user_can( 'manage_options' ) ? admin_url( 'options-general.php?page=historylanes' ) : '',
	);
	$script   = 'window.historylanesSettings = ' . wp_json_encode( $data ) . ';';

	foreach ( array( 'historylanes-timeline-editor-script', 'historylanes-timeline-item-editor-script' ) as $handle ) {
		wp_add_inline_script( $handle, $script, 'before' );
	}
}
add_action( 'init', 'historylanes_attach_defaults', 20 );

/**
 * Add the global orientation and hover classes to timelines that don't set their own.
 *
 * @param string $content Rendered block HTML.
 * @return string
 */
function historylanes_render_timeline( $content ) {
	if ( ! class_exists( 'WP_HTML_Tag_Processor' ) ) {
		return $content;
	}

	$tags = new WP_HTML_Tag_Processor( $content );
	if ( ! $tags->next_tag() ) {
		return $content;
	}

	$classes  = (string) $tags->get_attribute( 'class' );
	$settings = historylanes_get_settings();

	// Lane timelines always use the branching layout, so they get no orientation.
	if ( false === strpos( $classes, 'historylanes-orientation-' ) && false === strpos( $classes, 'historylanes-has-lanes' ) ) {
		$tags->add_class( 'historylanes-orientation-' . $settings['orientation'] );
	}
	if ( false === strpos( $classes, 'historylanes-hover-' ) ) {
		$tags->add_class( 'historylanes-hover-' . $settings['hover_effect'] );
	}

	return $tags->get_updated_html();
}
add_filter( 'render_block_historylanes/timeline', 'historylanes_render_timeline' );

/**
 * Register the option and the settings page.
 */
function historylanes_register_settings() {
	register_setting(
		'historylanes',
		HISTORYLANES_OPTION,
		array(
			'type'              => 'array',
			'sanitize_callback' => 'historylanes_sanitize_settings',
			'default'           => historylanes_default_settings(),
		)
	);
}
add_action( 'admin_init', 'historylanes_register_settings' );

/**
 * Add Settings → Historylanes.
 */
function historylanes_add_settings_page() {
	$hook = add_options_page(
		__( 'Historylanes Settings', 'historylanes' ),
		__( 'Historylanes', 'historylanes' ),
		'manage_options',
		'historylanes',
		'historylanes_render_settings_page'
	);

	add_action( 'admin_print_styles-' . $hook, 'historylanes_settings_assets' );
}
add_action( 'admin_menu', 'historylanes_add_settings_page' );

/**
 * Colour picker and page styles, on the settings page only.
 */
function historylanes_settings_assets() {
	$base = plugin_dir_url( HISTORYLANES_FILE ) . 'assets/';

	wp_enqueue_style( 'wp-color-picker' );
	wp_enqueue_style( 'historylanes-admin', $base . 'admin.css', array(), HISTORYLANES_VERSION );
	wp_enqueue_script( 'historylanes-admin', $base . 'admin.js', array( 'wp-color-picker' ), HISTORYLANES_VERSION, true );
}

/**
 * "Settings" link on the Plugins screen.
 *
 * @param string[] $links Existing action links.
 * @return string[]
 */
function historylanes_action_links( $links ) {
	$url = admin_url( 'options-general.php?page=historylanes' );
	array_unshift( $links, '<a href="' . esc_url( $url ) . '">' . esc_html__( 'Settings', 'historylanes' ) . '</a>' );
	return $links;
}
add_filter( 'plugin_action_links_' . plugin_basename( HISTORYLANES_FILE ), 'historylanes_action_links' );

/**
 * A select field.
 *
 * @param string $key      Setting key.
 * @param string $value    Current value.
 * @param string $label_id Id for the <label>.
 */
function historylanes_select_field( $key, $value, $label_id ) {
	$choices = historylanes_setting_choices();
	printf( '<select id="%1$s" name="%2$s[%3$s]">', esc_attr( $label_id ), esc_attr( HISTORYLANES_OPTION ), esc_attr( $key ) );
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
function historylanes_color_field( $key, $value ) {
	printf(
		'<input type="text" class="historylanes-color" id="historylanes-%1$s" name="%2$s[%3$s]" value="%4$s" data-default-color="%5$s" />',
		esc_attr( str_replace( '_', '-', $key ) ),
		esc_attr( HISTORYLANES_OPTION ),
		esc_attr( $key ),
		esc_attr( $value ),
		esc_attr( HISTORYLANES_BUILTIN_COLORS[ $key ] )
	);
}

/**
 * Link to codethem.com, tagged so CodeThem can see where visits come from.
 *
 * @param string $path    Path on codethem.com.
 * @param string $content utm_content value.
 * @return string
 */
function historylanes_codethem_url( $path, $content ) {
	return add_query_arg(
		array(
			'utm_source'   => 'historylanes',
			'utm_medium'   => 'plugin-settings',
			'utm_campaign' => 'historylanes',
			'utm_content'  => $content,
		),
		'https://codethem.com' . $path
	);
}

/**
 * Render Settings → Historylanes.
 */
function historylanes_render_settings_page() {
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}

	$settings = historylanes_get_settings();
	$accent   = historylanes_theme_accent();
	$name     = HISTORYLANES_OPTION;
	?>
	<div class="wrap historylanes-settings">
		<h1><?php esc_html_e( 'Historylanes Settings', 'historylanes' ); ?></h1>
		<p class="historylanes-settings__intro">
			<?php esc_html_e( 'Site-wide defaults for your timelines. Any timeline or item can still override them in the block sidebar. Timelines that don\'t override a setting follow these defaults, including ones you have already published.', 'historylanes' ); ?>
		</p>

		<div class="historylanes-settings__layout">
			<form method="post" action="options.php" class="historylanes-settings__main">
				<?php settings_fields( 'historylanes' ); ?>

				<h2><?php esc_html_e( 'Layout', 'historylanes' ); ?></h2>
				<table class="form-table" role="presentation">
					<tr>
						<th scope="row"><label for="historylanes-orientation"><?php esc_html_e( 'Default orientation', 'historylanes' ); ?></label></th>
						<td><?php historylanes_select_field( 'orientation', $settings['orientation'], 'historylanes-orientation' ); ?></td>
					</tr>
					<tr>
						<th scope="row"><label for="historylanes-hover-effect"><?php esc_html_e( 'Card hover effect', 'historylanes' ); ?></label></th>
						<td>
							<?php historylanes_select_field( 'hover_effect', $settings['hover_effect'], 'historylanes-hover-effect' ); ?>
							<p class="description"><?php esc_html_e( 'How a card reacts when a visitor hovers over it or tabs to its link. Movement is turned off for visitors who prefer reduced motion.', 'historylanes' ); ?></p>
						</td>
					</tr>
				</table>

				<h2><?php esc_html_e( 'Colors', 'historylanes' ); ?></h2>
				<table class="form-table" role="presentation">
					<tr>
						<th scope="row"><?php esc_html_e( 'Theme colors', 'historylanes' ); ?></th>
						<td>
							<label>
								<input type="checkbox" name="<?php echo esc_attr( $name ); ?>[use_theme_colors]" value="1" <?php checked( $settings['use_theme_colors'] ); ?> />
								<?php esc_html_e( 'Use my theme\'s accent color for the line, markers and links', 'historylanes' ); ?>
							</label>
							<p class="description">
								<?php
								if ( $accent ) {
									printf(
										/* translators: 1: colour name from the theme, 2: colour value */
										esc_html__( 'Your theme\'s accent color: %1$s (%2$s). The icon color is picked automatically to stay readable on it.', 'historylanes' ),
										'<strong>' . esc_html( $accent['name'] ) . '</strong>',
										'<code>' . esc_html( $accent['color'] ) . '</code>'
									);
								} else {
									esc_html_e( 'Your theme doesn\'t define an accent color, so the colors below are used instead.', 'historylanes' );
								}
								?>
							</p>
						</td>
					</tr>
					<tr>
						<th scope="row"><label for="historylanes-line-color"><?php esc_html_e( 'Line color', 'historylanes' ); ?></label></th>
						<td><?php historylanes_color_field( 'line_color', $settings['line_color'] ); ?></td>
					</tr>
					<tr>
						<th scope="row"><label for="historylanes-icon-bg-color"><?php esc_html_e( 'Marker color', 'historylanes' ); ?></label></th>
						<td><?php historylanes_color_field( 'icon_bg_color', $settings['icon_bg_color'] ); ?></td>
					</tr>
					<tr>
						<th scope="row"><label for="historylanes-icon-color"><?php esc_html_e( 'Icon color', 'historylanes' ); ?></label></th>
						<td><?php historylanes_color_field( 'icon_color', $settings['icon_color'] ); ?></td>
					</tr>
					<tr>
						<th scope="row"><label for="historylanes-card-bg-color"><?php esc_html_e( 'Card background', 'historylanes' ); ?></label></th>
						<td>
							<?php historylanes_color_field( 'card_bg_color', $settings['card_bg_color'] ); ?>
							<p class="description"><?php esc_html_e( 'Leave a color empty to use Historylanes\'s built-in color. With theme colors on, the line, marker and icon colors are only used if your theme has no accent color.', 'historylanes' ); ?></p>
						</td>
					</tr>
				</table>

				<?php submit_button(); ?>
			</form>

			<aside class="historylanes-settings__sidebar" aria-label="<?php esc_attr_e( 'About Historylanes', 'historylanes' ); ?>">
				<div class="historylanes-card historylanes-card--brand">
					<h2><?php esc_html_e( 'Built by CodeThem', 'historylanes' ); ?></h2>
					<p><?php esc_html_e( 'We build custom WordPress blocks, plugins and sites. Historylanes is free, all of it, forever. It\'s how we show the kind of work we do.', 'historylanes' ); ?></p>
					<p><strong><?php esc_html_e( 'Need a custom block or plugin?', 'historylanes' ); ?></strong></p>
					<p>
						<a class="button button-primary" href="<?php echo esc_url( historylanes_codethem_url( '/contact-us/', 'hire-cta' ) ); ?>" target="_blank" rel="noopener">
							<?php esc_html_e( 'Talk to CodeThem', 'historylanes' ); ?>
						</a>
					</p>
					<p><a href="<?php echo esc_url( historylanes_codethem_url( '/', 'brand-link' ) ); ?>" target="_blank" rel="noopener">codethem.com</a></p>
				</div>

				<div class="historylanes-card">
					<h2><?php esc_html_e( 'Enjoying Historylanes?', 'historylanes' ); ?></h2>
					<p><?php esc_html_e( 'A short review on WordPress.org helps other people find it.', 'historylanes' ); ?></p>
					<p>
						<a href="https://wordpress.org/support/plugin/historylanes/reviews/#new-post" target="_blank" rel="noopener">
							<?php esc_html_e( 'Leave a review', 'historylanes' ); ?> &rarr;
						</a>
					</p>
				</div>

				<div class="historylanes-card">
					<h2><?php esc_html_e( 'Help', 'historylanes' ); ?></h2>
					<ul>
						<li><a href="<?php echo esc_url( historylanes_codethem_url( '/historylanes/', 'docs' ) ); ?>" target="_blank" rel="noopener"><?php esc_html_e( 'Guides and examples', 'historylanes' ); ?></a></li>
						<li><a href="https://wordpress.org/support/plugin/historylanes/" target="_blank" rel="noopener"><?php esc_html_e( 'Support forum', 'historylanes' ); ?></a></li>
					</ul>
				</div>
			</aside>
		</div>
	</div>
	<?php
}
