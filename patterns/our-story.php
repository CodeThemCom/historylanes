<?php
/**
 * Block pattern: Our story: two paths that meet.
 *
 * Generated from patterns-src/specs.json with WordPress's own block serializer
 * by test-site/tools/build-patterns.py. Regenerate instead of editing the markup by hand.
 *
 * @package historylanes
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

return array(
	'title'       => __( 'Our story: two paths that meet', 'historylanes' ),
	'description' => __( 'Two people\'s stories in their own lanes, merging when they meet. For wedding and anniversary pages.', 'historylanes' ),
	'categories'  => array( 'historylanes' ),
	'keywords'    => array( __( 'wedding', 'historylanes' ), __( 'love story', 'historylanes' ), __( 'couple', 'historylanes' ), __( 'our story', 'historylanes' ), __( 'merge', 'historylanes' ) ),
	'blockTypes'  => array( 'historylanes/timeline' ),
	'content'     => <<<'HISTORYLANES_PATTERN'
<!-- wp:historylanes/timeline {"lanes":[{"id":"anna","label":"Anna","color":"#d53f8c","into":"us"},{"id":"us","label":"Together","color":"#805ad5"},{"id":"ben","label":"Ben","color":"#3182ce","into":"us"}]} -->
<div class="wp-block-historylanes-timeline historylanes-has-lanes" style="--historylanes-item-spacing:40px;--historylanes-lane-count:3"><!-- wp:historylanes/timeline-item {"title":"Anna moves to Kraków","date":"2010","description":"A new city, a new job and a tiny flat with a big window.","icon":"home","lane":"anna"} -->
<div class="wp-block-historylanes-timeline-item"><div class="historylanes-item-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="historylanes-item-svg" aria-hidden="true" focusable="false"><path d="M13.75 19.25H19.25V8.5L12 5L4.75 8.5V19.25H10.25M13.75 19.25V13.7H10.25V19.25M13.75 19.25H10.25"></path></svg></div><div class="historylanes-item-card"><div class="historylanes-item-date">2010</div><h3 class="historylanes-item-title">Anna moves to Kraków</h3><div class="historylanes-item-description">A new city, a new job and a tiny flat with a big window.</div></div></div>
<!-- /wp:historylanes/timeline-item -->

<!-- wp:historylanes/timeline-item {"title":"Ben joins a design studio","date":"2012","description":"In Gdańsk, drawing maps for a living.","icon":"pencil","lane":"ben"} -->
<div class="wp-block-historylanes-timeline-item"><div class="historylanes-item-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="historylanes-item-svg" aria-hidden="true" focusable="false"><path d="M5 19.25H12"></path><path d="M10 15L7.5 15.5L8 13L16 5L18 7L10 15Z" fill="currentColor"></path></svg></div><div class="historylanes-item-card"><div class="historylanes-item-date">2012</div><h3 class="historylanes-item-title">Ben joins a design studio</h3><div class="historylanes-item-description">In Gdańsk, drawing maps for a living.</div></div></div>
<!-- /wp:historylanes/timeline-item -->

<!-- wp:historylanes/timeline-item {"title":"Anna opens her bakery","date":"2014","description":"Sourdough on Saturdays, cinnamon buns every day.","icon":"store","lane":"anna"} -->
<div class="wp-block-historylanes-timeline-item"><div class="historylanes-item-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="historylanes-item-svg" aria-hidden="true" focusable="false"><path d="M4.75 10.25V19.25H10.25M4.75 10.25H3.75V9L4.75 4.75H8.5M4.75 10.25H8M19.25 10.25V19.25H13.75M19.25 10.25H20.25V9L19.25 4.75H15.5M19.25 10.25H16M13.75 19.25V13.7H10.25V19.25M13.75 19.25H10.25M12 4.75V10.25M12 4.75H15.5M12 4.75H8.5M12 10.25H16M12 10.25H8M16 10.25V9L15.5 4.75M8 10.25V9L8.5 4.75"></path></svg></div><div class="historylanes-item-card"><div class="historylanes-item-date">2014</div><h3 class="historylanes-item-title">Anna opens her bakery</h3><div class="historylanes-item-description">Sourdough on Saturdays, cinnamon buns every day.</div></div></div>
<!-- /wp:historylanes/timeline-item -->

<!-- wp:historylanes/timeline-item {"title":"We meet","date":"2016","description":"At a friend's wedding, of course.","icon":"people","lane":"us"} -->
<div class="wp-block-historylanes-timeline-item"><div class="historylanes-item-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="historylanes-item-svg" aria-hidden="true" focusable="false"><path d="M4.5 17V15C4.5 13.8954 5.39543 13 6.5 13H10.5C11.6046 13 12.5 13.8954 12.5 15V17M15 13H17.5C18.6046 13 19.5 13.8954 19.5 15V17M10.25 8.5C10.25 9.4665 9.4665 10.25 8.5 10.25C7.5335 10.25 6.75 9.4665 6.75 8.5C6.75 7.5335 7.5335 6.75 8.5 6.75C9.4665 6.75 10.25 7.5335 10.25 8.5ZM17.25 8.5C17.25 9.4665 16.4665 10.25 15.5 10.25C14.5335 10.25 13.75 9.4665 13.75 8.5C13.75 7.5335 14.5335 6.75 15.5 6.75C16.4665 6.75 17.25 7.5335 17.25 8.5Z"></path></svg></div><div class="historylanes-item-card"><div class="historylanes-item-date">2016</div><h3 class="historylanes-item-title">We meet</h3><div class="historylanes-item-description">At a friend's wedding, of course.</div></div></div>
<!-- /wp:historylanes/timeline-item -->

<!-- wp:historylanes/timeline-item {"title":"The proposal","date":"2019","description":"On the pier in Sopot, at sunset.","icon":"star-filled","lane":"us"} -->
<div class="wp-block-historylanes-timeline-item"><div class="historylanes-item-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="historylanes-item-svg" aria-hidden="true" focusable="false"><path d="M12 5.71576L13.6106 8.97924C13.7563 9.27438 14.0379 9.47895 14.3636 9.52628L17.965 10.0496L15.359 12.5899C15.1233 12.8196 15.0157 13.1506 15.0714 13.475L15.6866 17.0619L12.4653 15.3684C12.174 15.2152 11.826 15.2152 11.5347 15.3684L8.31341 17.0619L8.92861 13.475C8.98425 13.1506 8.8767 12.8196 8.64102 12.5899L6.03497 10.0496L9.63644 9.52628C9.96215 9.47895 10.2437 9.27438 10.3894 8.97924L12 5.71576Z" fill="currentColor"></path></svg></div><div class="historylanes-item-card"><div class="historylanes-item-date">2019</div><h3 class="historylanes-item-title">The proposal</h3><div class="historylanes-item-description">On the pier in Sopot, at sunset.</div></div></div>
<!-- /wp:historylanes/timeline-item -->

<!-- wp:historylanes/timeline-item {"title":"Our wedding day","date":"2021","description":"Thank you for celebrating with us.","icon":"gift","lane":"us"} -->
<div class="wp-block-historylanes-timeline-item"><div class="historylanes-item-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="historylanes-item-svg" aria-hidden="true" focusable="false"><path d="M12 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V10C19.25 9.30964 18.6904 8.75 18 8.75H12M12 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V10C4.75 9.30964 5.30964 8.75 6 8.75H12M12 19.25V8.75M12 8.75V6.75M12 8.75H9.5C8.11929 8.75 7 7.85457 7 6.75C7 5.64543 8.11929 4.75 9.5 4.75C10.8807 4.75 12 5.64543 12 6.75M12 8.75H14.5C15.8807 8.75 17 7.85457 17 6.75C17 5.64543 15.8807 4.75 14.5 4.75C13.1193 4.75 12 5.64543 12 6.75"></path></svg></div><div class="historylanes-item-card"><div class="historylanes-item-date">2021</div><h3 class="historylanes-item-title">Our wedding day</h3><div class="historylanes-item-description">Thank you for celebrating with us.</div></div></div>
<!-- /wp:historylanes/timeline-item --></div>
<!-- /wp:historylanes/timeline -->
HISTORYLANES_PATTERN
	,
);
