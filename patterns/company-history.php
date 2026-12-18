<?php
/**
 * Block pattern: Company history with a branch and an acquisition.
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
	'title'       => __( 'Company history with a branch and an acquisition', 'historylanes' ),
	'description' => __( 'A company\'s history: an office that branches off and merges back, and an acquired startup that joins the main line.', 'historylanes' ),
	'categories'  => array( 'historylanes' ),
	'keywords'    => array( __( 'company', 'historylanes' ), __( 'history', 'historylanes' ), __( 'about', 'historylanes' ), __( 'branch', 'historylanes' ), __( 'merge', 'historylanes' ), __( 'acquisition', 'historylanes' ) ),
	'blockTypes'  => array( 'historylanes/timeline' ),
	'content'     => <<<'HISTORYLANES_PATTERN'
<!-- wp:historylanes/timeline {"lanes":[{"id":"hq","label":"HQ"},{"id":"berlin","label":"Berlin","from":"hq","into":"hq"},{"id":"fernwood","label":"Fernwood Labs","into":"hq"}]} -->
<div class="wp-block-historylanes-timeline historylanes-has-lanes" style="--historylanes-item-spacing:40px;--historylanes-lane-count:3"><!-- wp:historylanes/timeline-item {"title":"Founded in Kraków","date":"2009","description":"Two designers, one borrowed desk and a big idea."} -->
<div class="wp-block-historylanes-timeline-item"><div class="historylanes-item-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="historylanes-item-svg" aria-hidden="true" focusable="false"><path d="M6.75 10.37C6.75 7.4705 9.10051 5.12 12 5.12C14.8995 5.12 17.25 7.4705 17.25 10.37C17.25 13.2695 14 17 12 19.25C10 17 6.75 13.2695 6.75 10.37Z"></path><path d="M12 12A1.5 1.5 0 1 0 12 9A1.5 1.5 0 0 0 12 12Z" fill="currentColor" stroke="none"></path></svg></div><div class="historylanes-item-card"><div class="historylanes-item-date">2009</div><h3 class="historylanes-item-title">Founded in Kraków</h3><div class="historylanes-item-description">Two designers, one borrowed desk and a big idea.</div></div></div>
<!-- /wp:historylanes/timeline-item -->

<!-- wp:historylanes/timeline-item {"title":"Fernwood Labs starts up","date":"2011","description":"A small team in Gdańsk builds a scheduling engine.","icon":"code","lane":"fernwood"} -->
<div class="wp-block-historylanes-timeline-item"><div class="historylanes-item-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="historylanes-item-svg" aria-hidden="true" focusable="false"><path d="M7.99997 7L3.70708 11.2929C3.31655 11.6834 3.31655 12.3166 3.70708 12.7071L7.99997 17M16 17L20.2929 12.7071C20.6834 12.3166 20.6834 11.6834 20.2929 11.2929L16 7" stroke-linejoin="round"></path></svg></div><div class="historylanes-item-card"><div class="historylanes-item-date">2011</div><h3 class="historylanes-item-title">Fernwood Labs starts up</h3><div class="historylanes-item-description">A small team in Gdańsk builds a scheduling engine.</div></div></div>
<!-- /wp:historylanes/timeline-item -->

<!-- wp:historylanes/timeline-item {"title":"Berlin office opens","date":"2013","description":"Our first team outside Poland.","icon":"globe","lane":"berlin"} -->
<div class="wp-block-historylanes-timeline-item"><div class="historylanes-item-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="historylanes-item-svg" aria-hidden="true" focusable="false"><path d="M12 4.75C8.87453 4.75 6.21099 6.72773 5.19257 9.5M18.8074 14.5C19.0937 13.7207 19.25 12.8786 19.25 12C19.25 11.1214 19.0937 10.2793 18.8074 9.5C17.789 6.72773 15.1255 4.75 12 4.75M12 4.75C11 5.5 9 8.63218 9 12C9 15.3678 11 18.5 12 19.25M12 4.75C13 5.5 15 8.63218 15 12C15 15.3678 13 18.5 12 19.25M5.19257 9.5C4.90628 10.2793 4.75 11.1214 4.75 12C4.75 12.8786 4.90629 13.7207 5.19257 14.5C6.21099 17.2723 8.87453 19.25 12 19.25M12 19.25C15.1255 19.25 17.789 17.2723 18.8074 14.5M5.19257 9.5L18.8074 9.5M5.19257 14.5L18.8074 14.5" stroke-linejoin="round"></path></svg></div><div class="historylanes-item-card"><div class="historylanes-item-date">2013</div><h3 class="historylanes-item-title">Berlin office opens</h3><div class="historylanes-item-description">Our first team outside Poland.</div></div></div>
<!-- /wp:historylanes/timeline-item -->

<!-- wp:historylanes/timeline-item {"title":"Larkfield Desk launches","date":"2015","description":"Our first product, built in Kraków.","icon":"store"} -->
<div class="wp-block-historylanes-timeline-item"><div class="historylanes-item-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="historylanes-item-svg" aria-hidden="true" focusable="false"><path d="M4.75 10.25V19.25H10.25M4.75 10.25H3.75V9L4.75 4.75H8.5M4.75 10.25H8M19.25 10.25V19.25H13.75M19.25 10.25H20.25V9L19.25 4.75H15.5M19.25 10.25H16M13.75 19.25V13.7H10.25V19.25M13.75 19.25H10.25M12 4.75V10.25M12 4.75H15.5M12 4.75H8.5M12 10.25H16M12 10.25H8M16 10.25V9L15.5 4.75M8 10.25V9L8.5 4.75"></path></svg></div><div class="historylanes-item-card"><div class="historylanes-item-date">2015</div><h3 class="historylanes-item-title">Larkfield Desk launches</h3><div class="historylanes-item-description">Our first product, built in Kraków.</div></div></div>
<!-- /wp:historylanes/timeline-item -->

<!-- wp:historylanes/timeline-item {"title":"Berlin ships the mobile app","date":"2017","description":"Larkfield Desk on iOS and Android.","icon":"mobile","lane":"berlin"} -->
<div class="wp-block-historylanes-timeline-item"><div class="historylanes-item-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="historylanes-item-svg" aria-hidden="true" focusable="false"><path d="M11 16.5H13M16.25 18V6C16.25 5.30964 15.6904 4.75 15 4.75H9C8.30964 4.75 7.75 5.30964 7.75 6L7.75 18C7.75 18.6904 8.30964 19.25 9 19.25H15C15.6904 19.25 16.25 18.6904 16.25 18Z"></path></svg></div><div class="historylanes-item-card"><div class="historylanes-item-date">2017</div><h3 class="historylanes-item-title">Berlin ships the mobile app</h3><div class="historylanes-item-description">Larkfield Desk on iOS and Android.</div></div></div>
<!-- /wp:historylanes/timeline-item -->

<!-- wp:historylanes/timeline-item {"title":"One team again","date":"2019","description":"The Berlin team moves back to HQ.","icon":"people"} -->
<div class="wp-block-historylanes-timeline-item"><div class="historylanes-item-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="historylanes-item-svg" aria-hidden="true" focusable="false"><path d="M4.5 17V15C4.5 13.8954 5.39543 13 6.5 13H10.5C11.6046 13 12.5 13.8954 12.5 15V17M15 13H17.5C18.6046 13 19.5 13.8954 19.5 15V17M10.25 8.5C10.25 9.4665 9.4665 10.25 8.5 10.25C7.5335 10.25 6.75 9.4665 6.75 8.5C6.75 7.5335 7.5335 6.75 8.5 6.75C9.4665 6.75 10.25 7.5335 10.25 8.5ZM17.25 8.5C17.25 9.4665 16.4665 10.25 15.5 10.25C14.5335 10.25 13.75 9.4665 13.75 8.5C13.75 7.5335 14.5335 6.75 15.5 6.75C16.4665 6.75 17.25 7.5335 17.25 8.5Z"></path></svg></div><div class="historylanes-item-card"><div class="historylanes-item-date">2019</div><h3 class="historylanes-item-title">One team again</h3><div class="historylanes-item-description">The Berlin team moves back to HQ.</div></div></div>
<!-- /wp:historylanes/timeline-item -->

<!-- wp:historylanes/timeline-item {"title":"Fernwood Labs joins Larkfield","date":"2021","description":"Its scheduling engine becomes part of Larkfield Desk.","icon":"institution","mergeIn":["fernwood"]} -->
<div class="wp-block-historylanes-timeline-item"><div class="historylanes-item-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="historylanes-item-svg" aria-hidden="true" focusable="false"><path d="M19.75 19.25H4.25M7 10.5V17M12 10.5V17M17 10.5V17M19.75 8.25H4.25L12 4.75L19.75 8.25Z"></path></svg></div><div class="historylanes-item-card"><div class="historylanes-item-date">2021</div><h3 class="historylanes-item-title">Fernwood Labs joins Larkfield</h3><div class="historylanes-item-description">Its scheduling engine becomes part of Larkfield Desk.</div></div></div>
<!-- /wp:historylanes/timeline-item -->

<!-- wp:historylanes/timeline-item {"title":"50,000 customers","date":"2024","description":"In 40 countries, and still one team.","icon":"trending-up"} -->
<div class="wp-block-historylanes-timeline-item"><div class="historylanes-item-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="historylanes-item-svg" aria-hidden="true" focusable="false"><path d="M3.5 15.5L9 10L13 14L19 8M14 8H19V13"></path></svg></div><div class="historylanes-item-card"><div class="historylanes-item-date">2024</div><h3 class="historylanes-item-title">50,000 customers</h3><div class="historylanes-item-description">In 40 countries, and still one team.</div></div></div>
<!-- /wp:historylanes/timeline-item --></div>
<!-- /wp:historylanes/timeline -->
HISTORYLANES_PATTERN
	,
);
