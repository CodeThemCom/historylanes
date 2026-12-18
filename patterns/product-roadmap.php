<?php
/**
 * Block pattern: Product roadmap with parallel workstreams.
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
	'title'       => __( 'Product roadmap with parallel workstreams', 'historylanes' ),
	'description' => __( 'A roadmap where web, mobile and API work branch off and come together at launch.', 'historylanes' ),
	'categories'  => array( 'historylanes' ),
	'keywords'    => array( __( 'roadmap', 'historylanes' ), __( 'product', 'historylanes' ), __( 'launch', 'historylanes' ), __( 'workstreams', 'historylanes' ), __( 'parallel', 'historylanes' ) ),
	'blockTypes'  => array( 'historylanes/timeline' ),
	'content'     => <<<'HISTORYLANES_PATTERN'
<!-- wp:historylanes/timeline {"lanes":[{"id":"product","label":"Product"},{"id":"web","label":"Web","from":"product","into":"product"},{"id":"mobile","label":"Mobile","from":"product","into":"product"},{"id":"api","label":"API","from":"product","into":"product"}]} -->
<div class="wp-block-historylanes-timeline historylanes-has-lanes" style="--historylanes-item-spacing:40px;--historylanes-lane-count:4"><!-- wp:historylanes/timeline-item {"title":"Kickoff","date":"January","description":"One plan, three teams.","icon":"megaphone"} -->
<div class="wp-block-historylanes-timeline-item"><div class="historylanes-item-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="historylanes-item-svg" aria-hidden="true" focusable="false"><path d="M13.4999 14.0178C13.4903 15.6665 12.1509 17 10.5 17C8.84315 17 7.5 15.6569 7.5 14C7.5 13.6412 7.56297 13.2972 7.67847 12.9783M7.67847 12.9783L13.4999 14.0178L19 15V7L5 10V12.5L7.67847 12.9783Z"></path></svg></div><div class="historylanes-item-card"><div class="historylanes-item-date">January</div><h3 class="historylanes-item-title">Kickoff</h3><div class="historylanes-item-description">One plan, three teams.</div></div></div>
<!-- /wp:historylanes/timeline-item -->

<!-- wp:historylanes/timeline-item {"title":"Web app beta","date":"March","description":"Open to the first 500 customers.","icon":"desktop","lane":"web"} -->
<div class="wp-block-historylanes-timeline-item"><div class="historylanes-item-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="historylanes-item-svg" aria-hidden="true" focusable="false"><path d="M4.75 16.75V17H3.25C3.11193 17 3 17.1119 3 17.25H21C21 17.1119 20.8881 17 20.75 17H19.25V16.75M4.75 16.75V8.5C4.75 7.80964 5.30964 7.25 6 7.25H18C18.6904 7.25 19.25 7.80964 19.25 8.5V16.75M4.75 16.75H19.25"></path></svg></div><div class="historylanes-item-card"><div class="historylanes-item-date">March</div><h3 class="historylanes-item-title">Web app beta</h3><div class="historylanes-item-description">Open to the first 500 customers.</div></div></div>
<!-- /wp:historylanes/timeline-item -->

<!-- wp:historylanes/timeline-item {"title":"Mobile apps in testing","date":"April","description":"iOS and Android, built together.","icon":"mobile","lane":"mobile"} -->
<div class="wp-block-historylanes-timeline-item"><div class="historylanes-item-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="historylanes-item-svg" aria-hidden="true" focusable="false"><path d="M11 16.5H13M16.25 18V6C16.25 5.30964 15.6904 4.75 15 4.75H9C8.30964 4.75 7.75 5.30964 7.75 6L7.75 18C7.75 18.6904 8.30964 19.25 9 19.25H15C15.6904 19.25 16.25 18.6904 16.25 18Z"></path></svg></div><div class="historylanes-item-card"><div class="historylanes-item-date">April</div><h3 class="historylanes-item-title">Mobile apps in testing</h3><div class="historylanes-item-description">iOS and Android, built together.</div></div></div>
<!-- /wp:historylanes/timeline-item -->

<!-- wp:historylanes/timeline-item {"title":"Public API","date":"May","description":"Connect your own tools.","icon":"code","lane":"api"} -->
<div class="wp-block-historylanes-timeline-item"><div class="historylanes-item-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="historylanes-item-svg" aria-hidden="true" focusable="false"><path d="M7.99997 7L3.70708 11.2929C3.31655 11.6834 3.31655 12.3166 3.70708 12.7071L7.99997 17M16 17L20.2929 12.7071C20.6834 12.3166 20.6834 11.6834 20.2929 11.2929L16 7" stroke-linejoin="round"></path></svg></div><div class="historylanes-item-card"><div class="historylanes-item-date">May</div><h3 class="historylanes-item-title">Public API</h3><div class="historylanes-item-description">Connect your own tools.</div></div></div>
<!-- /wp:historylanes/timeline-item -->

<!-- wp:historylanes/timeline-item {"title":"Web app 1.0","date":"July","description":"Faster, and ready for teams.","icon":"check","lane":"web"} -->
<div class="wp-block-historylanes-timeline-item"><div class="historylanes-item-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="historylanes-item-svg" aria-hidden="true" focusable="false"><path d="M7 12L10 15L17 8"></path></svg></div><div class="historylanes-item-card"><div class="historylanes-item-date">July</div><h3 class="historylanes-item-title">Web app 1.0</h3><div class="historylanes-item-description">Faster, and ready for teams.</div></div></div>
<!-- /wp:historylanes/timeline-item -->

<!-- wp:historylanes/timeline-item {"title":"Apps in the stores","date":"August","description":"Available on the App Store and Google Play.","icon":"published","lane":"mobile"} -->
<div class="wp-block-historylanes-timeline-item"><div class="historylanes-item-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="historylanes-item-svg" aria-hidden="true" focusable="false"><path d="M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z" stroke-linejoin="round"></path><path d="M9 12L11 14L15 10"></path></svg></div><div class="historylanes-item-card"><div class="historylanes-item-date">August</div><h3 class="historylanes-item-title">Apps in the stores</h3><div class="historylanes-item-description">Available on the App Store and Google Play.</div></div></div>
<!-- /wp:historylanes/timeline-item -->

<!-- wp:historylanes/timeline-item {"title":"Launch","date":"October","description":"One product on every platform.","icon":"trending-up"} -->
<div class="wp-block-historylanes-timeline-item"><div class="historylanes-item-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="historylanes-item-svg" aria-hidden="true" focusable="false"><path d="M3.5 15.5L9 10L13 14L19 8M14 8H19V13"></path></svg></div><div class="historylanes-item-card"><div class="historylanes-item-date">October</div><h3 class="historylanes-item-title">Launch</h3><div class="historylanes-item-description">One product on every platform.</div></div></div>
<!-- /wp:historylanes/timeline-item --></div>
<!-- /wp:historylanes/timeline -->
HISTORYLANES_PATTERN
	,
);
