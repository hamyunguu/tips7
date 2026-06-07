/* =-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-

Copyright © 2008-now Harris Blondman, visual, communication, and studio. All rights reserved. www.harrisblondman.nl

=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=- */


/* ! Preferences *//*
================================================================================================================================ */
preferences = new Object();

/* System
-------------------------------------------------------------------------------------------------------------------------------- */
preferences.reusable = new Array();

/* Utilities
-------------------------------------------------------------------------------------------------------------------------------- */
preferences.w_window = 0;
preferences.h_window = 0;
preferences.w_document = 0;
preferences.h_document = 0;
preferences.w_body = 0;
preferences.h_body = 0;
preferences.x_scroll = 0;
preferences.y_scroll = 0;

/* Em
-------------------------------------------------------------------------------------------------------------------------------- */
preferences.em = 0;
preferences.em_factor = 0;
preferences.em_line_height = 0;

/* User agent
-------------------------------------------------------------------------------------------------------------------------------- */
preferences.user_agent_handheld_flag = false;
	if (typeof user_agent_handheld_flag !== 'undefined') preferences.user_agent_handheld_flag = user_agent_handheld_flag;

/* Template
-------------------------------------------------------------------------------------------------------------------------------- */
preferences.template = '';
	if (typeof template !== 'undefined') preferences.template = template;

/* Menu
-------------------------------------------------------------------------------------------------------------------------------- */
preferences.menu_items = new Array();
	if (typeof menu_items !== 'undefined' && menu_items.length) preferences.menu_items = menu_items;

/* Modernizr
-------------------------------------------------------------------------------------------------------------------------------- */
preferences.modernizr_csscalc = false;
	if (typeof modernizr_csscalc !== 'undefined') preferences.modernizr_csscalc = modernizr_csscalc;
preferences.modernizr_csstransforms3d = false;
	if (typeof modernizr_csstransforms3d !== 'undefined') preferences.modernizr_csstransforms3d = modernizr_csstransforms3d;

/* Imagesloaded
-------------------------------------------------------------------------------------------------------------------------------- */
preferences.imagesloaded_option = false;
preferences.imagesloaded_flag = preferences.imagesloaded_option;

preferences.imagesloaded_timeout = null;
preferences.imagesloaded_duration = 128;
preferences.imagesloaded_num = 0;
preferences.imagesloaded_n = 0;

preferences.imagesloaded_switch = false;

/* Blocks
-------------------------------------------------------------------------------------------------------------------------------- */
preferences.blocks_option = false;
preferences.blocks_flag = preferences.blocks_option;

/* Debug
-------------------------------------------------------------------------------------------------------------------------------- */
preferences.debug_option = false;
preferences.debug_flag = preferences.debug_option;

/* Transitions
-------------------------------------------------------------------------------------------------------------------------------- */
preferences.transitions_option = true;
preferences.transitions_flag = preferences.transitions_option;

/* State
-------------------------------------------------------------------------------------------------------------------------------- */
preferences.state_option = true;
preferences.state_flag = preferences.state_option;

preferences.state_current = location.href;

preferences.state_current_url = preferences.state_current;
	if (typeof state_current_url !== 'undefined') preferences.state_current_url = state_current_url;
preferences.state_current_position = 0;
	if (typeof state_current_position !== 'undefined') preferences.state_current_position = state_current_position;

/* Ajax
-------------------------------------------------------------------------------------------------------------------------------- */
// #note -> This site needs ajax, there is no fallback for project pages if ajax doesn't work
preferences.ajax_option = true;
preferences.ajax_flag = preferences.ajax_option;

if (! $.support.ajax) preferences.ajax_flag = false;

preferences.ajax_project = true;
preferences.ajax_project_switch = true;
preferences.ajax_project_href = null;
	if (typeof ajax_project_href !== 'undefined') preferences.ajax_project_href = ajax_project_href;

preferences.ajax_page = true;
preferences.ajax_page_switch = true;
preferences.ajax_page_href = null;
	if (typeof ajax_page_href !== 'undefined') preferences.ajax_page_href = ajax_page_href;

preferences.ajax_projects = true;
preferences.ajax_projects_switch = true;
preferences.ajax_url_projects = new Array();
	if (typeof ajax_url_projects !== 'undefined') preferences.ajax_url_projects = ajax_url_projects;

/* Fallforward
-------------------------------------------------------------------------------------------------------------------------------- */
// #note -> Set to false for browsers that don't support one or more of the other effects to show the fallback design. If set to true, all links are redirected to home and content is loaded using Ajax.
preferences.fallforward_option = true;
preferences.fallforward_flag = preferences.fallforward_option;
  if (! preferences.state_flag) preferences.fallforward_flag = false;
  if (! preferences.ajax_flag) preferences.fallforward_flag = false;

// #note -> Fallback
if (! preferences.modernizr_csstransforms3d) preferences.fallforward_flag = false;

/* Zoetrope
-------------------------------------------------------------------------------------------------------------------------------- */
preferences.zoetrope_option = true;
preferences.zoetrope_flag = preferences.zoetrope_option;
  if (! preferences.fallforward_flag) preferences.zoetrope_flag = false;

// #note -> Fallback
if (! preferences.zoetrope_flag) preferences.fallforward_flag = false;

preferences.zoetrope_flag_lock = false;

preferences.zoetrope_current_primary = 0;
  if (typeof zoetrope_current_primary !== 'undefined') preferences.zoetrope_current_primary = zoetrope_current_primary;
preferences.zoetrope_swap_primary = preferences.zoetrope_current_primary;
preferences.zoetrope_move_primary = preferences.zoetrope_current_primary;

preferences.zoetrope_current_secondary = 0;
  if (typeof zoetrope_current_secondary !== 'undefined') preferences.zoetrope_current_secondary = zoetrope_current_secondary;
preferences.zoetrope_swap_secondary = preferences.zoetrope_current_secondary;
preferences.zoetrope_move_secondary = preferences.zoetrope_current_secondary;

preferences.zoetrope_timeout_duration_clickdelay = 64;
preferences.zoetrope_transition = 0;

/* Carrousel
-------------------------------------------------------------------------------------------------------------------------------- */
// #note -> Carrousel limited and extended are turned on by default, if necessary, extended version is turned off on load
preferences.carrousel_option = true;
preferences.carrousel_flag = preferences.carrousel_option;
  if (! preferences.fallforward_flag) preferences.carrousel_flag = false;
  if (! preferences.zoetrope_flag) preferences.carrousel_flag = false;

// #note -> Fallback
if (! preferences.carrousel_flag) preferences.fallforward_flag = false;
if (! preferences.carrousel_flag) preferences.zoetrope_flag = false;

preferences.carrousel_flag_limited = true;
  if (! preferences.carrousel_flag) preferences.carrousel_flag_limited = false;
preferences.carrousel_flag_extended = true;
  if (! preferences.carrousel_flag) preferences.carrousel_flag_extended = false;

// #note -> Carrousel, the css and js for the limited version of the carrousel are used by every browser, and other brosers then FF and edge use the extended css and js.
if (navigator.userAgent.toLowerCase().indexOf('firefox') > -1 || navigator.userAgent.toLowerCase().indexOf('edge') > -1 || navigator.userAgent.toLowerCase().indexOf('msie') > -1 || navigator.userAgent.toLowerCase().indexOf('trident') > -1) preferences.carrousel_flag_extended = false;

// #note -> In order to prevent rendering problems related to translate3d, a #hack #fix combination on specific elements was made for transform-style and backface-visibility. If these rendering issues return, the key to solving them would be in playing around with these combinations.
preferences.carrousel_flag_extendedsafari = false;
  // #note -> Chrome uses both 'chrome' and 'safari' in their nevigator string
  if (navigator.userAgent.toLowerCase().indexOf('safari') > -1 && navigator.userAgent.toLowerCase().indexOf('chrome') < 0) preferences.carrousel_flag_extendedsafari = true;

preferences.carrousel_zoetrope_position = 0;
  // #fix -> 2017-05-02 Order of menu items has changed (and colors correspondingly) but the old order is still kept in certain notes.
  // Zoetrope position 0 = Design
  // Zoetrope position 1 = Music
  // Zoetrope position 2 = Art
  // Zoetrope position 3 = Studio
  // Zoetrope position 4 = Design
  // Zoetrope position 5 = Music
  // Zoetrope position 6 = Art
  // Zoetrope position 7 = Studio
  // Zoetrope position 8 = Design
  // Zoetrope position 9 = Studio
  if (
    preferences.zoetrope_current_primary === 0
   || 
    preferences.zoetrope_current_primary === 4
   || 
    preferences.zoetrope_current_primary === 8
  ) {
    preferences.carrousel_zoetrope_position = 0;
  } else if (
    preferences.zoetrope_current_primary === 1
   || 
    preferences.zoetrope_current_primary === 5
  ) {
    preferences.carrousel_zoetrope_position = 1;
  } else if (
    preferences.zoetrope_current_primary === 2
   || 
    preferences.zoetrope_current_primary === 6
  ) {
    preferences.carrousel_zoetrope_position = 2;
  } else if (
    preferences.zoetrope_current_primary === 3
   || 
    preferences.zoetrope_current_primary === 7
   || 
    preferences.zoetrope_current_primary === 9
  ) {
    preferences.carrousel_zoetrope_position = 3;
  }
preferences.carrousel_current = preferences.carrousel_zoetrope_position;
preferences.carrousel_keep = preferences.carrousel_zoetrope_position;
preferences.carrousel_zoetrope_flag_positions = false;

preferences.carrousel_switch_openclose = false;
  if (preferences.state_current_position === 4) preferences.carrousel_switch_openclose = true;

preferences.carrousel_switch_loading = false;
  if (preferences.state_current_position === 4) preferences.carrousel_switch_loading = true;

/* Imageswap
-------------------------------------------------------------------------------------------------------------------------------- */
preferences.imageswap_option = true;
preferences.imageswap_flag = preferences.imageswap_option;

preferences.imageswap_urls = new Array();
// #note -> Replaced after load event, because the URLs are added with inline scripts, and the swap should only occur after load.
// 	if (typeof imageswap_urls !== 'undefined') preferences.imageswap_urls = imageswap_urls;

preferences.imageswap_switch = true;


/* ! Events *//*
================================================================================================================================ */

/* On ready
-------------------------------------------------------------------------------------------------------------------------------- */
// Flag
var flag_ready = false;
// #note -> This is equivalent to the deprecated $(document).ready()
$(
	function() {
		// Flag
		flag_ready = true;
		// Flagged
		if (flag_ready) {
			// On ready
			HB_on_ready();
		}

		// Return
		return true;
	}
);

/* On load
-------------------------------------------------------------------------------------------------------------------------------- */
// Flag
//var object = $(window);
if (! preferences.reusable['window']) preferences.reusable['window'] = $(window);
	var object = preferences.reusable['window'];
var flag_load = false;
object.on(
	'load', 
	function() {
		// Flag
		flag_load = true;

		// Flagged
		if (flag_load) {
			// On load
			HB_on_load();
		}

		// Return
		return true;
	}
);

// Unset
//object = null;
//preferences.reusable['window'] = null;

/* On resize
-------------------------------------------------------------------------------------------------------------------------------- */
// Flag
//var object = $(window);
//if (! preferences.reusable['window']) preferences.reusable['window'] = $(window);
//	var object = preferences.reusable['window'];
var flag_resize = false;
object.on(
	'resize', 
	function() {
		// Flag
		flag_resize = true;

		// Flagged
		if (flag_load) {
			// On resize
			HB_on_resize();
		}

		// Return
		return true;
	}
);

// Unset
//object = null;
//preferences.reusable['window'] = null;

/* On scroll
-------------------------------------------------------------------------------------------------------------------------------- */
// Flag
//var object = $(window);
//if (! preferences.reusable['window']) preferences.reusable['window'] = $(window);
//	var object = preferences.reusable['window'];
var flag_scroll = false;
object.on(
	'scroll', 
	function() {
		// Flag
		flag_scroll = true;

		// Flagged
		if (flag_load) {
			// On scroll
			HB_on_scroll();
		}

		// Return
		return true;
	}
);

// Unset
object = null;
//preferences.reusable['window'] = null;


/* ! Event functions *//*
================================================================================================================================ */

/* Ready
-------------------------------------------------------------------------------------------------------------------------------- */
function HB_on_ready() {
	// Utilities
	HB_dimensions_window();
	//HB_dimensions_document();
	//HB_dimensions_body();
	//HB_coordinates_scroll();
	//HB_a_target();
	//HB_a_current();
	HB_flag_class_name();

	// Em
	HB_em_ready();
	//HB_em_resize();

	// Imagesloaded
	HB_imagesloaded_ready_delay();
	//	HB_imagesloaded_ready();

	// State
	HB_state_ready()

	// Ajax
	HB_ajax_ready();

	// Zoetrope
	HB_zoetrope_ready();
	//HB_zoetrope_resize();

	// Carrousel
	//JL_carrousel_load();

	// Imageswap
	//HB_imageswap_load();

	// Return
	return true;
}

/* Load
-------------------------------------------------------------------------------------------------------------------------------- */
function HB_on_load() {
	// Utilities
	HB_dimensions_window();
	//HB_dimensions_document();
	//HB_dimensions_body();
	HB_coordinates_scroll();
	HB_a_target();
	HB_a_current();
	//HB_flag_class_name();

	// Em
	//HB_em_ready();
	//HB_em_resize();

	// Imagesloaded
	//HB_imagesloaded_ready_delay();
	//	HB_imagesloaded_ready();

	// State
	//HB_state_ready()

	// Ajax
	//HB_ajax_ready();

	// Zoetrope
	//HB_zoetrope_ready();
	//HB_zoetrope_resize();

	// Carrousel
	JL_carrousel_load();

	// Imageswap
	HB_imageswap_load();

	// Return
	return true;
}

/* Resize
-------------------------------------------------------------------------------------------------------------------------------- */
function HB_on_resize() {
	// Utilities
	HB_dimensions_window();
	//HB_dimensions_document();
	//HB_dimensions_body();
	HB_coordinates_scroll();
	//HB_a_target();
	//HB_a_current();
	//HB_flag_class_name();

	// Em
	//HB_em_ready();
	HB_em_resize();

	// Imagesloaded
	//HB_imagesloaded_ready_delay();
	//	HB_imagesloaded_ready();

	// State
	//HB_state_ready()

	// Ajax
	//HB_ajax_ready();

	// Zoetrope
	//HB_zoetrope_ready();
	HB_zoetrope_resize();

	// Carrousel
	//JL_carrousel_load();

	// Imageswap
	//HB_imageswap_load();

	// Return
	return true;
}

/* Scroll
-------------------------------------------------------------------------------------------------------------------------------- */
function HB_on_scroll() {
	// Utilities
	//HB_dimensions_window();
	//HB_dimensions_document();
	//HB_dimensions_body();
	HB_coordinates_scroll();
	//HB_a_target();
	//HB_a_current();
	//HB_flag_class_name();

	// Em
	//HB_em_ready();
	//HB_em_resize();

	// Imagesloaded
	//HB_imagesloaded_ready_delay();
	//	HB_imagesloaded_ready();

	// State
	//HB_state_ready()

	// Ajax
	//HB_ajax_ready();

	// Zoetrope
	//HB_zoetrope_ready();
	//HB_zoetrope_resize();

	// Carrousel
	//JL_carrousel_load();

	// Imageswap
	//HB_imageswap_load();

	// Return
	return true;
}


/* ! Utilities *//*
================================================================================================================================ */

/* Window
-------------------------------------------------------------------------------------------------------------------------------- */
function HB_dimensions_window() {
	// Set up
	//var object = $(window);
	if (! preferences.reusable['window']) preferences.reusable['window'] = $(window);
		var object = preferences.reusable['window'];

	// Set
	preferences.w_window = object.width();
	preferences.h_window = object.height();
		// #note -> jQuery bug
		if (preferences.user_agent_handheld_flag) {
			preferences.w_window = window.innerWidth ? window.innerWidth : object.width();
			preferences.h_window = window.innerHeight ? window.innerHeight : object.height();
		}

	// Unset
	object = null;
	//preferences.reusable['window'] = null;

	// Return
	return true;
}

/* Document
-------------------------------------------------------------------------------------------------------------------------------- */
function HB_dimensions_document() {
	// Set up
	//var object = $(document);
	if (! preferences.reusable['document']) preferences.reusable['document'] = $(document);
		var object = preferences.reusable['document'];

	// Set
	preferences.w_document = object.width();
	preferences.h_document = object.height();

	// Unset
	object = null;
	//preferences.reusable['document'] = null;

	// Return
	return true;
}

/* Body
-------------------------------------------------------------------------------------------------------------------------------- */
function HB_dimensions_body() {
	// Set up
	//var object = $('body');
	if (! preferences.reusable['body']) preferences.reusable['body'] = $('body');
		var object = preferences.reusable['body'];

	// Set
	preferences.w_body = object.width();
	preferences.h_body = object.height();

	// Unset
	object = null;
	//preferences.reusable['body'] = null;

	// Return
	return true;
}

/* Scroll
-------------------------------------------------------------------------------------------------------------------------------- */
function HB_coordinates_scroll() {
	// Set up
	//var object = $(window);
	if (! preferences.reusable['window']) preferences.reusable['window'] = $(window);
		var object = preferences.reusable['window'];

	// Set
	preferences.x_scroll = object.scrollLeft();
	preferences.y_scroll = object.scrollTop();

	// Unset
	object = null;
	//preferences.reusable['window'] = null;

	// Return
	return true;
}

/* A, target
-------------------------------------------------------------------------------------------------------------------------------- */
function HB_a_target() {
	// Set up
	var object = $('a:not(.flag-target)');
	//if (! preferences.reusable['a_not___flag_target__']) preferences.reusable['a_not___flag_target__'] = $('a:not(.flag-target)');
	//	var object = preferences.reusable['a_not___flag_target__'];

	// Check
	if (window.location.protocol && window.location.hostname && RegExp()) {
		// HTTP
		var regular_expression = new RegExp("^http", "i");
		// Inbound
		var regular_expressionn = new RegExp("^" + window.location.protocol + "\\/\\/" + window.location.hostname, "i");
		// File
		var regular_expressionnn = new RegExp("pdf|doc|docx|xls|xlsx|gif|jpg|jpeg|png$", "i");
		// Mailto
		//var regular_expressionnnn = new RegExp("^mailto", "i");

		// Set
		object.each(
			function() {
				// Set up
				var objectt = $(this);
				var href = objectt.attr('href');

				// Set
				if ((href.match(regular_expression) && ! href.match(regular_expressionn)) || href.match(regular_expressionnn)) objectt.attr('target', '_blank');

				// Unset
				href = null;

				// Set
				// #note -> Add class to prevent links from being checked on every run.
				objectt.addClass('flag-target');

				// Unset
				objectt = null;

				// Return
				return true;
			}
		);

		// Unset
		//regular_expression = regular_expressionn = regular_expressionnn = regular_expressionnnn = null;
		regular_expression = regular_expressionn = regular_expressionnn = null;
	}

	// Unset
	object = null;
	//preferences.reusable['a_not___flag_target__'] = null;

	// Return
	return true;
}

/* A, current
-------------------------------------------------------------------------------------------------------------------------------- */
function HB_a_current() {
	// Set up
	var object = $('a:not(.flag-current):not(:has(img))');
	//if (! preferences.reusable['a_not___flag_current___not___has__img____']) preferences.reusable['a_not___flag_current___not___has__img____'] = $('a:not(.flag-current):not(:has(img))');
	//	var object = preferences.reusable['a_not___flag_current___not___has__img____'];
	var path = (window.location.pathname.match(/^\//i) ? '' : '/') + window.location.pathname + window.location.search;
	var url = window.location.protocol + '//' + window.location.hostname + path;
	var path_parent = path;
		path_parent = path_parent.replace(/\/$/i, '');
			path_parent = path_parent.replace(/\/$/i, '');
				path_parent = path_parent.split('/');
					path_parent.pop();
						path_parent = path_parent.join('/');
							path_parent += '/';
	var url_parent = window.location.protocol + '//' + window.location.hostname + path_parent;

	// Set
	object.each(
		function() {
			// Set up
			var objectt = $(this);
			var href = objectt.attr('href');
				href = $('<a>').attr('href', href);
					href = href.get(0).protocol + '//' + href.get(0).hostname + (href.get(0).pathname.match(/^\//i) ? '' : '/') + href.get(0).pathname + href.get(0).search;
			var href_relative = href.match(/^[\/\.]/i) ? true : false;

			// Set
			// #note -> Current
			if ((href_relative && href.toLowerCase() === path.toLowerCase()) || (! href_relative && href.toLowerCase() === url.toLowerCase())) {
				objectt.addClass('current');
			} else {
				objectt.removeClass('current');
			}

			// Set
			// #note -> Current parent
			if ((href_relative && href !== path && href.toLowerCase() === path_parent.toLowerCase()) || (! href_relative && href !== url && href.toLowerCase() === url_parent.toLowerCase())) {
				objectt.addClass('current-parent');
			} else {
				objectt.removeClass('current-parent');
			}

			// Unset
			href = href_relative = null;

			// Set
			// #note -> Add class to prevent links from being checked on every run.
			//objectt.addClass('flag-current');

			// Unset
			objectt = null;

			// Return
			return true;
		}
	);

	// Unset
	path = url = path_parent = url_parent = null;

	// Unset
	object = null;
	//preferences.reusable['a_not___flag_current___not___has__img____'] = null;

	// Return
	return true;
}

/* Flag, class name
-------------------------------------------------------------------------------------------------------------------------------- */
function HB_flag_class_name() {
	// Set up
	//var object = $('body');
	if (! preferences.reusable['body']) preferences.reusable['body'] = $('body');
		var object = preferences.reusable['body'];

	// Set
	object.removeClass('flag-javascript-false');
	object.addClass('flag-javascript-true');

	// Check
	if (preferences.user_agent_handheld_flag) {
		// Set
		object.removeClass('flag-handheld-false');
		object.addClass('flag-handheld-true');
	}

	// #note -> Modernizr

	// Check
	if (preferences.modernizr_csscalc) {
		// Set
		object.removeClass('flag-modernizr-csscalc-false');
		object.addClass('flag-modernizr-csscalc-true');
	}
	if (preferences.modernizr_csstransforms3d) {
		// Set
		object.removeClass('flag-modernizr-csstransforms3d-false');
		object.addClass('flag-modernizr-csstransforms3d-true');
	}

	// #note -> Imagesloaded

	// Check
	if (preferences.imagesloaded_flag) {
		// Set
		object.removeClass('flag-imagesloaded-false');
		object.addClass('flag-imagesloaded-true');
	}

	// #note -> Blocks

	// Check
	if (preferences.blocks_flag) {
		// Set
		object.removeClass('flag-blocks-false');
		object.addClass('flag-blocks-true');
	}

	// #note -> Debug

	// Check
	if (preferences.debug_flag) {
		// Set
		object.removeClass('flag-debug-false');
		object.addClass('flag-debug-true');
	}

	// #note -> Transitions

	// Check
	if (preferences.transitions_flag) {
		// Set
		object.removeClass('flag-transitions-false');
		object.addClass('flag-transitions-true');
	}

	// #note -> State

	// Check
	if (preferences.state_flag) {
		// Set
		object.removeClass('flag-state-false');
		object.addClass('flag-state-true');
	}

	// #note -> Ajax

	// Check
	if (preferences.ajax_flag) {
		// Set
		object.removeClass('flag-ajax-false');
		object.addClass('flag-ajax-true');
	}

	// #note -> Fallforward

	// Check
	if (preferences.fallforward_flag) {
		// Set
		object.removeClass('flag-fallforward-false');
		object.addClass('flag-fallforward-true');
	}

	// #note -> Zoetrope

	// Check
	if (preferences.zoetrope_flag) {
		// Set
		object.removeClass('flag-zoetrope-false');
		object.addClass('flag-zoetrope-true');
	}

	// #note -> Carrousel
	// #note -> Carrousel limited and extended are turned on by default, if necessary, extended version is turned off on load

	// Check
	if (preferences.carrousel_flag) {
		// Set
		object.removeClass('flag-carrousel-false');
		object.addClass('flag-carrousel-true');
	}
	if (! preferences.carrousel_flag_limited) {
		// Set
		object.removeClass('flag-carrousel-limited-true');
		object.addClass('flag-carrousel-limited-false');
	}
	if (! preferences.carrousel_flag_extended) {
		// Set
		object.removeClass('flag-carrousel-extended-true');
		object.addClass('flag-carrousel-extended-false');
	}
	if (preferences.carrousel_flag_extendedsafari) {
		// Set
		object.removeClass('flag-carrousel-extendedsafari-false');
		object.addClass('flag-carrousel-extendedsafari-true');
	}
	if (preferences.carrousel_flag) {
		// Set
		object.addClass('flag-carrousel-current-' + preferences.carrousel_current);
	}
	if (preferences.carrousel_switch_openclose) {
		// Set
		object.addClass('switch-carrousel-openclose-true');
	}
	if (preferences.carrousel_switch_loading) {
		// Set
		object.removeClass('flag-carrousel-loading-false');
		object.addClass('flag-carrousel-loading-true');
	} else {
		object.removeClass('flag-carrousel-loading-true');
		object.addClass('flag-carrousel-loading-false');
	}

	// Unset
	object = null;
	//preferences.reusable['body'] = null;

	// Return
	return true;
}

/* Shuffle, Fisher-Yates
-------------------------------------------------------------------------------------------------------------------------------- */
Array.prototype.shuffle_fisher_yates = function() {
	// Set up
	var n_count = this.length;
	var n_random = 0;
	var element_keep = '';

	// Set
	while (--n_count) {
		n_random = Math.floor(Math.random() * (n_count - 1));
		element_keep = this[n_count];
		this[n_count] = this[n_random];
		this[n_random] = element_keep;
	}

	// Unset
	n_count = n_random = element_keep = null;

	// Return
	return true;
}

/* Query string, get variable
-------------------------------------------------------------------------------------------------------------------------------- */
function HB_query_string_get_variable(input_variable_name) {
	// Set up
	var r = false;
	var variable_name = input_variable_name.toLowerCase();
	var query_string = window.location.search.substring(1);
		query_string = query_string.split('&');

	// Set
	for (n = 0, nn = query_string.length; n < nn; n++) {
		// Set up
		var pair = query_string[n].split('=');
		var name = decodeURIComponent(pair[0]).toLowerCase();
		var value = decodeURIComponent(pair[1]);

		// Set
		if (name === variable_name) r = value;

		// Unset
		pair = name = value = null;
	}
	// Unset
	n = nn = null;

	// Unset
	variable_name = query_string = null;

	// Return
	return r;
}


/* ! Em *//*
================================================================================================================================ */

/* Ready
-------------------------------------------------------------------------------------------------------------------------------- */
function HB_em_ready() {
	// Set up
	//var object = $('body');
	if (! preferences.reusable['body']) preferences.reusable['body'] = $('body');
		var object = preferences.reusable['body'];

	// Set
	preferences.em = Math.abs(object.css('font-size').replace('px', ''));
	preferences.em_factor = Math.round(1000 * (Math.abs(object.css('line-height').replace('px', '')) / preferences.em)) / 1000;
	preferences.em_line_height = preferences.em * preferences.em_factor;

	// Unset
	object = null;
	//preferences.reusable['body'] = null;

	// Return
	return true;
}

/* Resize
-------------------------------------------------------------------------------------------------------------------------------- */
function HB_em_resize() {
	// Ready
	HB_em_ready();

	// Return
	return true;
}


/* ! Imagesloaded *//*
================================================================================================================================ */

/* Ready
-------------------------------------------------------------------------------------------------------------------------------- */
function HB_imagesloaded_ready_delay() {
	// Check
	if (preferences.imagesloaded_flag) {
		// Reset
		clearTimeout(preferences.imagesloaded_timeout);

		// Set
		preferences.imagesloaded_timeout = setTimeout(
			function() {
				// Ready
				//HB_imagesloaded_ready_delay();
					HB_imagesloaded_ready();

				// Return
				return true;
			}, 
			preferences.imagesloaded_duration
		);
	}

	// Return
	return true;
}
function HB_imagesloaded_ready() {
	// Check
	if (preferences.imagesloaded_flag) {
		// Set up
		var object = $('img:visible');
		//if (! preferences.reusable['img_visible']) preferences.reusable['img_visible'] = $('img_visible');
		//	var object = preferences.reusable['img_visible'];

		// Reset
		preferences.imagesloaded_num = object.length;
		preferences.imagesloaded_n = 0;

		// Set
		object.each(
			function() {
				// Set up
				var objectt = $(this);

				// Check
				if (objectt.width() > 0 && objectt.height() > 0) {
					// Set
					preferences.imagesloaded_n++;
				} else {
					// Ready
					HB_imagesloaded_ready_delay();
					//	HB_imagesloaded_ready();

					// Return
					return false;
				}

				// Unset
				objectt = null;

				// Return
				return true;
			}
		);

		// Unset
		object = null;
		//preferences.reusable['img_visible'] = null;

		// Check
		if (preferences.imagesloaded_n >= preferences.imagesloaded_num) {
			// Lastload
			HB_imagesloaded_lastload();
		}
	}

	// Return
	return true;
}

/* Lastload
-------------------------------------------------------------------------------------------------------------------------------- */
function HB_imagesloaded_lastload() {
	// Check
	if (preferences.imagesloaded_flag) {
		// Set up
		//var object = $('body');
		if (! preferences.reusable['body']) preferences.reusable['body'] = $('body');
			var object = preferences.reusable['body'];

		// Set
		object.addClass('switch-imagesloaded');

		// Unset
		object = null;
		//preferences.reusable['body'] = null;

		// Set
		preferences.imagesloaded_switch = true;

		// #note -> Add all functions which should be executed after the last image from HTML or Ajax is loaded
	}

	// Return
	return true;
}


/* ! Transitions *//*
================================================================================================================================ */

/* On
-------------------------------------------------------------------------------------------------------------------------------- */
var transitions_on_timeout = null;
var transitions_on_delay = (0.5 * 1024);
function HB_transitions_on_delay() {
  //if (! preferences.transitions_flag) return false;

  clearTimeout(transitions_on_timeout);
  transitions_on_timeout = setTimeout(
    function() {
      //HB_transitions_on_delay();
        HB_transitions_on();

        return true;
    }, 
    transitions_on_delay
  );

  return true;
}
function HB_transitions_on() {
  //if (! preferences.transitions_flag) return false;

  if (! preferences.reusable['body']) preferences.reusable['body'] = $('body');
    var object = preferences.reusable['body'];

  object.removeClass('flag-transitions-false');
  object.addClass('flag-transitions-true');

  preferences.transitions_flag = preferences.transitions_option;

  object = null;

  return true;
}

/* Off
-------------------------------------------------------------------------------------------------------------------------------- */
var transitions_off_timeout = null;
var transitions_off_delay = (0.5 * 1024);
function HB_transitions_off_delay() {
  //if (! preferences.transitions_flag) return false;

  clearTimeout(transitions_off_timeout);
  transitions_off_timeout = setTimeout(
    function() {
      //HB_transitions_off_delay();
        HB_transitions_off();

        return true;
    }, 
    transitions_off_delay
  );

  return true;
}
function HB_transitions_off() {
  //if (! preferences.transitions_flag) return false;

  if (! preferences.reusable['body']) preferences.reusable['body'] = $('body');
    var object = preferences.reusable['body'];

  object.removeClass('flag-transitions-true');
  object.addClass('flag-transitions-false');

  preferences.transitions_flag = false;

  object = null;

  return true;
}


/* ! State *//*
================================================================================================================================ */

/* Ready
-------------------------------------------------------------------------------------------------------------------------------- */
function HB_state_ready() {
  if (! preferences.state_flag) return false;

  HB_state_pop();

  //HB_state_change_delay(preferences.state_current_url, true);
    HB_state_change(preferences.state_current_url, true);

  return true;
}


/* Reload
-------------------------------------------------------------------------------------------------------------------------------- */
// #note -> Function to optionally execute actions on pop, such as a page reload
var state_switch_pop = ('state' in window.history && window.history.state !== null);
function HB_state_pop() {
  if (! preferences.state_flag) return false;

  if (! preferences.reusable['window']) preferences.reusable['window'] = $(window);
    var object = preferences.reusable['window'];

  object.bind(
    'popstate', 
    function (event) {
      // #note -> Ignore inital popstate fired by certain browsers
      var pop = ! state_switch_pop && window.location.href == location.href;

      state_switch_pop = true;

      if (pop) return true;

      // #note -> Comment out not to reload
      window.location.reload();

      return true;
    }
  );

  object = null;

	return true;
}

/* Change
-------------------------------------------------------------------------------------------------------------------------------- */
var state_change_timeout = null;
var state_change_delay = (0.125 * 1024);
function HB_state_change_delay(href, replace) {
  if (! preferences.state_flag) return false;

  clearTimeout(state_change_timeout);
  state_change_timeout = setTimeout(
    function() {
      //HB_state_change_delay(href, replace);
        HB_state_change(href, replace);

        return true;
    }, 
    state_change_delay
  );

  return true;
}
function HB_state_change(href, replace) {
  if (! preferences.state_flag) return false;

  if (preferences.state_current !== href) {
    preferences.state_current = href;

    /* mirror-patch: guard History API against cross-origin SecurityError on localhost */
    try {
    if (replace && history.replaceState) {
      history.replaceState(
        {
          url: preferences.state_current
        },
        null,
        preferences.state_current
      );
    } else if (history.pushState) {
      history.pushState(
        {
          url: preferences.state_current
        },
        null,
        preferences.state_current
      );
    }
    } catch (e) { /* ignore cross-origin history errors in local mirror */ }
  }

	return true;
}


/* ! Ajax *//*
================================================================================================================================ */

/* Ready
-------------------------------------------------------------------------------------------------------------------------------- */
function HB_ajax_ready() {
	// Check
	if (preferences.ajax_flag) {
		HB_ajax_project();
		HB_ajax_page();
		HB_ajax_projects();
	}

	// Return
	return true;
}

/* Project
-------------------------------------------------------------------------------------------------------------------------------- */
function HB_ajax_project() {
	// Check
	if (preferences.ajax_flag) {
		if (! preferences.ajax_project || ! preferences.ajax_project_switch || ! preferences.ajax_project_href) return false;

		preferences.ajax_project_switch = false;

		var href = preferences.ajax_project_href;
		var ajax = $
			.get(
				href, 
				function(data) {
					var object = $('.bodier-project').first();
					var objectt = object.find('.content').first();
					var html = null;

					window.scrollTo(0, 0);

					object.find('#close, #previous, #next').remove();

					html = $(data).find('#container-next').html();
					if (html) object.prepend(html);

					html = $(data).find('#container-previous').html();
					if (html) object.prepend(html);

					html = $(data).find('#container-close').html();
					if (html) object.prepend(html);

					html = $(data).find('#content-1').html();
					if (html) objectt.html(html);

					object = objectt = html = null;
					return true;
				}
			)
			.done(
				function(data) {
					preferences.reusable = new Array();
					// #note -> Reset to check Ajax document for links
					preferences.ajax_projects_switch = true;
					HB_on_ready();
					HB_on_load();

					HB_carrousel_loading(false);

					//HB_state_change_delay(preferences.ajax_project_href, false);
						HB_state_change(preferences.ajax_project_href, false);


					return true;
				}
			)
			//.fail(
			//	function() {
			//		return true;
			//	}
			//)
			//.always(
			//	function() {
			//		return true;
			//	}
			//)
		;
		href = ajax = null;
	}

	// Return
	return true;
}

/* Projectunload
-------------------------------------------------------------------------------------------------------------------------------- */
var ajax_projectunload_timeout = null;
// #note -> Carrousel, corresponding transition duration for openclose and projectunload in css and js.
var ajax_projectunload_delay = (1 * 1024);
function HB_ajax_projectunload_delay() {
  if (! preferences.ajax_flag) return false;

  if (! preferences.fallforward_flag) return false;

  clearTimeout(ajax_projectunload_timeout);
  ajax_projectunload_timeout = setTimeout(
    function() {
      //HB_ajax_projectunload_delay();
        HB_ajax_projectunload();

        return true;
    }, 
    ajax_projectunload_delay
  );

  return true;
}
function HB_ajax_projectunload() {
	if (preferences.ajax_flag) {

		if (! preferences.fallforward_flag) return false;

		var object = $('.bodier-project').first();
		var objectt = object.find('.content').first();
		var html = null;

		object.find('#close, #previous, #next').remove();
		objectt.html(html);

		object = objectt = html = null;


		preferences.ajax_project_href = null;
	}

	// Return
	return true;
}

/* Page
-------------------------------------------------------------------------------------------------------------------------------- */
function HB_ajax_page() {
	// Check
	if (preferences.ajax_flag) {
		if (! preferences.ajax_page || ! preferences.ajax_page_switch || ! preferences.ajax_page_href) return false;

		preferences.ajax_page_switch = false;

		var href = preferences.ajax_page_href;
		var ajax = $
			.get(
				href, 
				function(data) {
					var object = $('.bodier-page').first();
					var objectt = object.find('.content').first();
					var html = null;

					//window.scrollTo(0, 0);

					object.find('#close, #previous, #next').remove();

					//html = $(data).find('#container-next').html();
					//if (html) object.prepend(html);

					//html = $(data).find('#container-previous').html();
					//if (html) object.prepend(html);

					//html = $(data).find('#container-close').html();
					//if (html) object.prepend(html);

					html = $(data).find('#content-1').html();
					if (html) objectt.html(html);

					object = objectt = html = null;
					return true;
				}
			)
			.done(
				function(data) {
					preferences.reusable = new Array();
					// #note -> Reset to check Ajax document for links
					preferences.ajax_projects_switch = true;
					HB_on_ready();
					HB_on_load();

					//HB_carrousel_loading(false);

					//HB_state_change_delay(preferences.ajax_page_href, false);
					//	HB_state_change(preferences.ajax_page_href, false);


					return true;
				}
			)
			//.fail(
			//	function() {
			//		return true;
			//	}
			//)
			//.always(
			//	function() {
			//		return true;
			//	}
			//)
		;
		href = ajax = null;
	}

	// Return
	return true;
}

/* Project
-------------------------------------------------------------------------------------------------------------------------------- */
//NOTE: @Joris, seems that the ajax take always the http even when site on https is, resulting in a "Mixed Content" issue. Need a system to check the protocol in ajax before doing the call

function HB_ajax_projects() {
	if (preferences.ajax_flag) {
		if (! preferences.ajax_projects || ! preferences.ajax_projects_switch || ! preferences.ajax_url_projects) return false;

		if (! preferences.fallforward_flag) return false;

		preferences.ajax_projects_switch = false;

		var object = $('.bodier a:not(.flag-ajax)');
		object.addClass('flag-ajax');

		//object.off();
		//object.on(
		object.bind(
			'click', 
			function() {
				var r = true;
				var objectt = $(this);
				var href = objectt.attr('href');

				if (HB_ajax_check(href)) {
					if (preferences.ajax_project_href !== href) {
						HB_carrousel_loading(true);
						HB_carrousel_openclose(true);

						preferences.ajax_project_switch = true;
						preferences.ajax_project_href = href;

						HB_ajax_project();
					}

					r = false;
				}

				// #fix -> 2017-05-03 Change link styles of links in list items on hovering over thumbnails, css and js.
				var objecttt = objectt.closest('article').find('.entry-header');
				objecttt.removeClass('header-hover');
				objecttt = null;

				objectt = href = null;

				// Return
				return r;
			}
		).bind(
			'mouseover', 
			function() {
				// #fix -> 2017-05-03 Change link styles of links in list items on hovering over thumbnails, css and js.
				var objectt = $(this);
				var objecttt = objectt.closest('article').find('.entry-header');
				objecttt.addClass('header-hover');
				objectt = objecttt = null;
				return true;
			}
		).bind(
			'mouseout', 
			function() {
				// #fix -> 2017-05-03 Change link styles of links in list items on hovering over thumbnails, css and js.
				var objectt = $(this);
				var objecttt = objectt.closest('article').find('.entry-header');
				objecttt.removeClass('header-hover');
				objectt = objecttt = null;
				return true;
			}
		);

		object = null;
	}

	// Return
	return true;
}

/* Check
-------------------------------------------------------------------------------------------------------------------------------- */
function HB_ajax_check(input_href) {
	if (preferences.ajax_flag) {
		var r = true;
		var href = input_href;

		if (window.location.protocol && window.location.hostname && RegExp()) {
			// HTTP
			var regular_expression = new RegExp("^http", "i");
			// Inbound
			var regular_expressionn = new RegExp("^" + window.location.protocol + "\\/\\/" + window.location.hostname, "i");
			// File
			var regular_expressionnn = new RegExp("pdf|doc|docx|xls|xlsx|gif|jpg|jpeg|png$", "i");
			// Mailto
			var regular_expressionnnn = new RegExp("^mailto", "i");

			if (r && (href.match(regular_expression) && ! href.match(regular_expressionn)) && ! href.match(regular_expressionnn)) r = false;
			if (r && href.match(regular_expressionnnn)) r = false;
			if (r) {
				var a = $('<a>').attr('href', href);
				var pathname = a.get(0).pathname;

				var match = false;
				for (n = 0, nn = preferences.ajax_url_projects.length; n < nn; n++) {
					var regular_expressionnnnn = new RegExp("^" + preferences.ajax_url_projects[n] + "\\w");
					if (pathname.match(regular_expressionnnnn)) match = true;
					regular_expressionnnnn = null;
				}
				n = nn = null;

				if (r && ! match) r = false;

				match = null;
				//a = pathname = null;
				a = pathname = aa = pathnamee = null;
			}

			regular_expression = regular_expressionn = regular_expressionnn = regular_expressionnnn = null;
		}

		href = null;

		return r;
	}

	return true;
}


/* ! Zoetrope *//*
================================================================================================================================ */

/* Ready
-------------------------------------------------------------------------------------------------------------------------------- */
function HB_zoetrope_ready() {
  if (! preferences.zoetrope_flag) return false;

  if (! preferences.reusable['_bodier__close_a']) preferences.reusable['_bodier__close_a'] = $('.bodier .close a');
    var object = preferences.reusable['_bodier__close_a'];

  object.off();
  object.on(
    'click', 
    function() {
      if (preferences.zoetrope_flag_lock) return false;


      HB_carrousel_openclose(false);

      var href = window.location.protocol + '//' + window.location.hostname + preferences.menu_items[preferences.carrousel_current][0];
      //HB_state_change_delay(href, false);
        HB_state_change(href, false);
      href = null;

      return false;
    }
  );

  object = null;


  if (! preferences.reusable['_menu_container_secondary__menu__menu_item_a']) preferences.reusable['_menu_container_secondary__menu__menu_item_a'] = $('.menu-container-secondary .menu .menu-item a');
    var object = preferences.reusable['_menu_container_secondary__menu__menu_item_a'];

  object.off();
  object.on(
    'click', 
    function() {
      if (preferences.zoetrope_flag_lock) return false;


      HB_carrousel_openclose(false);

      var href = window.location.protocol + '//' + window.location.hostname + preferences.menu_items[preferences.carrousel_current][0];
      //HB_state_change_delay(href, false);
        HB_state_change(href, false);
      href = null;

      return false;
    }
  );

  object = null;


  if (! preferences.reusable['_menu_container_primary__menu__menu_item_a']) preferences.reusable['_menu_container_primary__menu__menu_item_a'] = $('.menu-container-primary .menu .menu-item a');
    var object = preferences.reusable['_menu_container_primary__menu__menu_item_a'];

  object.off();
  object.on(
    'click', 
    function() {
      if (preferences.zoetrope_flag_lock) return false;


      HB_carrousel_openclose(false);


      var objectt = $(this);
      if (! preferences.reusable['body']) preferences.reusable['body'] = $('body');
        var objecttt = preferences.reusable['body'];
      var click = preferences.reusable['_menu_container_primary__menu__menu_item_a'].index(objectt);

      if (click === preferences.zoetrope_current_primary) return true;

      preferences.zoetrope_swap_primary = preferences.zoetrope_current_primary;
      // skip
        if (false === true) {
      // 0
        //} else if (preferences.zoetrope_current_primary === 0 && click === 1) {
        //} else if (preferences.zoetrope_current_primary === 0 && click === 2) {
        } else if (preferences.zoetrope_current_primary === 0 && click === 3) {
          preferences.zoetrope_swap_primary = 8;
      // 1
        //} else if (preferences.zoetrope_current_primary === 1 && click === 2) {
        //} else if (preferences.zoetrope_current_primary === 1 && click === 3) {
        //} else if (preferences.zoetrope_current_primary === 1 && click === 4) {
      // 2
        //} else if (preferences.zoetrope_current_primary === 2 && click === 3) {
        } else if (preferences.zoetrope_current_primary === 2 && click === 4) {
          preferences.zoetrope_swap_primary = 6;
        //} else if (preferences.zoetrope_current_primary === 2 && click === 5) {
      // 3
        } else if (preferences.zoetrope_current_primary === 3 && click === 4) {
          preferences.zoetrope_swap_primary = 7;
        } else if (preferences.zoetrope_current_primary === 3 && click === 5) {
          preferences.zoetrope_swap_primary = 9;
        //} else if (preferences.zoetrope_current_primary === 3 && click === 6) {
      // 4
        //} else if (preferences.zoetrope_current_primary === 4 && click === 5) {
        //} else if (preferences.zoetrope_current_primary === 4 && click === 6) {
        } else if (preferences.zoetrope_current_primary === 4 && click === 7) {
          preferences.zoetrope_swap_primary = 8;
      // 5
        //} else if (preferences.zoetrope_current_primary === 5 && click === 6) {
        //} else if (preferences.zoetrope_current_primary === 5 && click === 7) {
        //} else if (preferences.zoetrope_current_primary === 5 && click === 0) {
      // 6
        //} else if (preferences.zoetrope_current_primary === 6 && click === 7) {
        //} else if (preferences.zoetrope_current_primary === 6 && click === 0) {
        //} else if (preferences.zoetrope_current_primary === 6 && click === 1) {
      // 7
        //} else if (preferences.zoetrope_current_primary === 7 && click === 0) {
        } else if (preferences.zoetrope_current_primary === 7 && click === 1) {
          preferences.zoetrope_swap_primary = 9;
        //} else if (preferences.zoetrope_current_primary === 7 && click === 2) {
      // 8
        } else if (preferences.zoetrope_current_primary === 8 && click === 1) {
          preferences.zoetrope_swap_primary = 0;
        } else if (preferences.zoetrope_current_primary === 8 && click === 2) {
          preferences.zoetrope_swap_primary = 0;
        //} else if (preferences.zoetrope_current_primary === 8 && click === 3) {
      // 9
        //} else if (preferences.zoetrope_current_primary === 9 && click === 0) {
        //} else if (preferences.zoetrope_current_primary === 9 && click === 1) {
        } else if (preferences.zoetrope_current_primary === 9 && click === 2) {
          preferences.zoetrope_swap_primary = 7;
      // 10
        }

      preferences.zoetrope_swap_secondary = preferences.zoetrope_current_secondary;
      // skip
        if (false === true) {
      // 0
        //} else if (preferences.zoetrope_current_secondary === 0 && click === 1) {
        //} else if (preferences.zoetrope_current_secondary === 0 && click === 2) {
        //} else if (preferences.zoetrope_current_secondary === 0 && click === 3) {
      // 1
        //} else if (preferences.zoetrope_current_secondary === 1 && click === 2) {
        //} else if (preferences.zoetrope_current_secondary === 1 && click === 3) {
        //} else if (preferences.zoetrope_current_secondary === 1 && click === 4) {
      // 2
        //} else if (preferences.zoetrope_current_secondary === 2 && click === 3) {
        } else if (preferences.zoetrope_current_secondary === 2 && click === 4) {
          preferences.zoetrope_swap_secondary = 6;
        //} else if (preferences.zoetrope_current_secondary === 2 && click === 5) {
      // 3
        } else if (preferences.zoetrope_current_secondary === 3 && click === 4) {
          preferences.zoetrope_swap_secondary = 7;
        } else if (preferences.zoetrope_current_secondary === 3 && click === 5) {
          preferences.zoetrope_swap_secondary = 7;
        //} else if (preferences.zoetrope_current_secondary === 3 && click === 6) {
      // 4
        //} else if (preferences.zoetrope_current_secondary === 4 && click === 5) {
        //} else if (preferences.zoetrope_current_secondary === 4 && click === 6) {
        } else if (preferences.zoetrope_current_secondary === 4 && click === 7) {
          preferences.zoetrope_swap_secondary = 0;
      // 5
        //} else if (preferences.zoetrope_current_secondary === 5 && click === 6) {
        //} else if (preferences.zoetrope_current_secondary === 5 && click === 7) {
        //} else if (preferences.zoetrope_current_secondary === 5 && click === 0) {
      // 6
        //} else if (preferences.zoetrope_current_secondary === 6 && click === 7) {
        //} else if (preferences.zoetrope_current_secondary === 6 && click === 0) {
        //} else if (preferences.zoetrope_current_secondary === 6 && click === 1) {
      // 7
        //} else if (preferences.zoetrope_current_secondary === 7 && click === 0) {
        //} else if (preferences.zoetrope_current_secondary === 7 && click === 1) {
        //} else if (preferences.zoetrope_current_secondary === 7 && click === 2) {
      // 8
        //} else if (preferences.zoetrope_current_secondary === 8 && click === 1) {
        //} else if (preferences.zoetrope_current_secondary === 8 && click === 2) {
        //} else if (preferences.zoetrope_current_secondary === 8 && click === 3) {
      // 9
        //} else if (preferences.zoetrope_current_secondary === 9 && click === 0) {
        //} else if (preferences.zoetrope_current_secondary === 9 && click === 1) {
        //} else if (preferences.zoetrope_current_secondary === 9 && click === 2) {
      // 10
        }

      if (preferences.zoetrope_swap_primary !== preferences.zoetrope_current_primary || preferences.zoetrope_swap_secondary !== preferences.zoetrope_current_secondary) {
        objecttt.removeClass('switch-zoetrope-transition-0').removeClass('switch-zoetrope-transition-1');

        if (preferences.zoetrope_swap_primary !== preferences.zoetrope_current_primary) {
          objecttt.addClass('switch-zoetrope-position-primary-' + preferences.zoetrope_swap_primary);
          objecttt.removeClass('switch-zoetrope-position-primary-' + preferences.zoetrope_current_primary);
        }

        if (preferences.zoetrope_swap_secondary !== preferences.zoetrope_current_secondary) {
          objecttt.addClass('switch-zoetrope-position-secondary-' + preferences.zoetrope_swap_secondary);
          objecttt.removeClass('switch-zoetrope-position-secondary-' + preferences.zoetrope_current_secondary);
        }
      }

      preferences.zoetrope_transition = 0;
      // skip
        if (false === true) {
      // 0
        //} else if (preferences.zoetrope_current_primary === 0 && click === 1) {
        } else if (preferences.zoetrope_current_primary === 0 && click === 2) {
          preferences.zoetrope_transition = 1;
        //} else if (preferences.zoetrope_current_primary === 0 && click === 3) {
      // 1
        //} else if (preferences.zoetrope_current_primary === 1 && click === 2) {
        } else if (preferences.zoetrope_current_primary === 1 && click === 3) {
          preferences.zoetrope_transition = 1;
        //} else if (preferences.zoetrope_current_primary === 1 && click === 4) {
      // 2
        //} else if (preferences.zoetrope_current_primary === 2 && click === 3) {
        } else if (preferences.zoetrope_current_primary === 2 && click === 4) {
          preferences.zoetrope_transition = 1;
        //} else if (preferences.zoetrope_current_primary === 2 && click === 5) {
      // 3
        //} else if (preferences.zoetrope_current_primary === 3 && click === 4) {
        } else if (preferences.zoetrope_current_primary === 3 && click === 5) {
          preferences.zoetrope_transition = 1;
        //} else if (preferences.zoetrope_current_primary === 3 && click === 6) {
      // 4
        //} else if (preferences.zoetrope_current_primary === 4 && click === 5) {
        } else if (preferences.zoetrope_current_primary === 4 && click === 6) {
          preferences.zoetrope_transition = 1;
        //} else if (preferences.zoetrope_current_primary === 4 && click === 7) {
      // 5
        //} else if (preferences.zoetrope_current_primary === 5 && click === 6) {
        } else if (preferences.zoetrope_current_primary === 5 && click === 7) {
          preferences.zoetrope_transition = 1;
        //} else if (preferences.zoetrope_current_primary === 5 && click === 0) {
      // 6
        //} else if (preferences.zoetrope_current_primary === 6 && click === 7) {
        } else if (preferences.zoetrope_current_primary === 6 && click === 0) {
          preferences.zoetrope_transition = 1;
        //} else if (preferences.zoetrope_current_primary === 6 && click === 1) {
      // 7
        //} else if (preferences.zoetrope_current_primary === 7 && click === 0) {
        } else if (preferences.zoetrope_current_primary === 7 && click === 1) {
          preferences.zoetrope_transition = 1;
        //} else if (preferences.zoetrope_current_primary === 7 && click === 2) {
      // 8
        //} else if (preferences.zoetrope_current_primary === 8 && click === 1) {
        } else if (preferences.zoetrope_current_primary === 8 && click === 2) {
          preferences.zoetrope_transition = 1;
        //} else if (preferences.zoetrope_current_primary === 8 && click === 3) {
      // 9
        //} else if (preferences.zoetrope_current_primary === 9 && click === 0) {
        } else if (preferences.zoetrope_current_primary === 9 && click === 1) {
          preferences.zoetrope_transition = 1;
        //} else if (preferences.zoetrope_current_primary === 9 && click === 2) {
      // end
        }

      preferences.zoetrope_move_primary = click;
      // skip
        if (false === true) {
      // 0
        //} else if (preferences.zoetrope_current_primary === 0 && click === 1) {
        //} else if (preferences.zoetrope_current_primary === 0 && click === 2) {
        } else if (preferences.zoetrope_current_primary === 0 && click === 3) {
          preferences.zoetrope_move_primary = 7;
      // 1
        //} else if (preferences.zoetrope_current_primary === 1 && click === 2) {
        //} else if (preferences.zoetrope_current_primary === 1 && click === 3) {
        } else if (preferences.zoetrope_current_primary === 1 && click === 4) {
          preferences.zoetrope_move_primary = 0;
      // 2
        //} else if (preferences.zoetrope_current_primary === 2 && click === 3) {
        } else if (preferences.zoetrope_current_primary === 2 && click === 4) {
          preferences.zoetrope_move_primary = 8;
        } else if (preferences.zoetrope_current_primary === 2 && click === 5) {
          preferences.zoetrope_move_primary = 1;
      // 3
        } else if (preferences.zoetrope_current_primary === 3 && click === 4) {
          preferences.zoetrope_move_primary = 8;
        } else if (preferences.zoetrope_current_primary === 3 && click === 5) {
          preferences.zoetrope_move_primary = 1;
        } else if (preferences.zoetrope_current_primary === 3 && click === 6) {
          preferences.zoetrope_move_primary = 2;
      // 4
        //} else if (preferences.zoetrope_current_primary === 4 && click === 5) {
        //} else if (preferences.zoetrope_current_primary === 4 && click === 6) {
        } else if (preferences.zoetrope_current_primary === 4 && click === 7) {
          preferences.zoetrope_move_primary = 7;
      // 5
        //} else if (preferences.zoetrope_current_primary === 5 && click === 6) {
        //} else if (preferences.zoetrope_current_primary === 5 && click === 7) {
        } else if (preferences.zoetrope_current_primary === 5 && click === 0) {
          preferences.zoetrope_move_primary = 4;
      // 6
        //} else if (preferences.zoetrope_current_primary === 6 && click === 7) {
        } else if (preferences.zoetrope_current_primary === 6 && click === 0) {
          preferences.zoetrope_move_primary = 8;
        } else if (preferences.zoetrope_current_primary === 6 && click === 1) {
          preferences.zoetrope_move_primary = 5;
      // 7
        } else if (preferences.zoetrope_current_primary === 7 && click === 0) {
          preferences.zoetrope_move_primary = 8;
        } else if (preferences.zoetrope_current_primary === 7 && click === 1) {
          preferences.zoetrope_move_primary = 1;
        } else if (preferences.zoetrope_current_primary === 7 && click === 2) {
          preferences.zoetrope_move_primary = 6;
      // 8
        } else if (preferences.zoetrope_current_primary === 8 && click === 1) {
          preferences.zoetrope_move_primary = 1;
        } else if (preferences.zoetrope_current_primary === 8 && click === 2) {
          preferences.zoetrope_move_primary = 2;
        } else if (preferences.zoetrope_current_primary === 8 && click === 3) {
          preferences.zoetrope_move_primary = 7;
      // 9
        //} else if (preferences.zoetrope_current_primary === 9 && click === 0) {
        //} else if (preferences.zoetrope_current_primary === 9 && click === 1) {
        } else if (preferences.zoetrope_current_primary === 9 && click === 2) {
          preferences.zoetrope_move_primary = 6;
      // end
        }

      preferences.zoetrope_move_secondary = click;
      // skip
        if (false === true) {
      // 0
        //} else if (preferences.zoetrope_current_secondary === 0 && click === 1) {
        //} else if (preferences.zoetrope_current_secondary === 0 && click === 2) {
        } else if (preferences.zoetrope_current_secondary === 0 && click === 3) {
          preferences.zoetrope_move_secondary = 7;
      // 1
        //} else if (preferences.zoetrope_current_secondary === 1 && click === 2) {
        //} else if (preferences.zoetrope_current_secondary === 1 && click === 3) {
        } else if (preferences.zoetrope_current_secondary === 1 && click === 4) {
          preferences.zoetrope_move_secondary = 0;
      // 2
        //} else if (preferences.zoetrope_current_secondary === 2 && click === 3) {
        } else if (preferences.zoetrope_current_secondary === 2 && click === 4) {
          preferences.zoetrope_move_secondary = 0;
        } else if (preferences.zoetrope_current_secondary === 2 && click === 5) {
          preferences.zoetrope_move_secondary = 1;
      // 3
        } else if (preferences.zoetrope_current_secondary === 3 && click === 4) {
          preferences.zoetrope_move_secondary = 0;
        } else if (preferences.zoetrope_current_secondary === 3 && click === 5) {
          preferences.zoetrope_move_secondary = 1;
        } else if (preferences.zoetrope_current_secondary === 3 && click === 6) {
          preferences.zoetrope_move_secondary = 2;
      // 4
        //} else if (preferences.zoetrope_current_secondary === 4 && click === 5) {
        //} else if (preferences.zoetrope_current_secondary === 4 && click === 6) {
        } else if (preferences.zoetrope_current_secondary === 4 && click === 7) {
          preferences.zoetrope_move_secondary = 7;
      // 5
        //} else if (preferences.zoetrope_current_secondary === 5 && click === 6) {
        //} else if (preferences.zoetrope_current_secondary === 5 && click === 7) {
        } else if (preferences.zoetrope_current_secondary === 5 && click === 0) {
          preferences.zoetrope_move_secondary = 4;
      // 6
        //} else if (preferences.zoetrope_current_secondary === 6 && click === 7) {
        //} else if (preferences.zoetrope_current_secondary === 6 && click === 0) {
        } else if (preferences.zoetrope_current_secondary === 6 && click === 1) {
          preferences.zoetrope_move_secondary = 5;
      // 7
        //} else if (preferences.zoetrope_current_secondary === 7 && click === 0) {
        //} else if (preferences.zoetrope_current_secondary === 7 && click === 1) {
        } else if (preferences.zoetrope_current_secondary === 7 && click === 2) {
          preferences.zoetrope_move_secondary = 6;
      // 8
        //} else if (preferences.zoetrope_current_secondary === 8 && click === 1) {
        //} else if (preferences.zoetrope_current_secondary === 8 && click === 2) {
        } else if (preferences.zoetrope_current_secondary === 8 && click === 3) {
          preferences.zoetrope_move_secondary = 7;
      // 9
        //} else if (preferences.zoetrope_current_secondary === 9 && click === 0) {
        //} else if (preferences.zoetrope_current_secondary === 9 && click === 1) {
        } else if (preferences.zoetrope_current_secondary === 9 && click === 2) {
          preferences.zoetrope_move_secondary = 6;
      // end
        }

      if (preferences.zoetrope_move_primary !== preferences.zoetrope_current_primary || preferences.zoetrope_move_secondary !== preferences.zoetrope_current_secondary) {
        // #note -> If a first class is added to the body (swap position) and immediately it is removed and a second on (move position) is added, some browsers don't render both changes consecutively (first render swap, then render move) but only the last change (move position) is rendered. This leads to an incorrect animation. To avoid this, a hack is added. Using setTimeout(), the second class (move) is added after a delay, to give first class (swap) time to render, before the second is rendered.
        setTimeout(
          function() {
            preferences.zoetrope_flag_lock = true;

            if (! preferences.reusable['body']) preferences.reusable['body'] = $('body');
              var objectttt = preferences.reusable['body'];

            objectttt.removeClass('switch-zoetrope-transition-0').removeClass('switch-zoetrope-transition-1');
            objectttt.addClass('switch-zoetrope-transition-' + preferences.zoetrope_transition);

            if (preferences.zoetrope_move_primary !== preferences.zoetrope_current_primary) {
              objectttt.addClass('switch-zoetrope-position-primary-' + preferences.zoetrope_move_primary);
              objectttt.removeClass('switch-zoetrope-position-primary-' + preferences.zoetrope_swap_primary);
            }

            if (preferences.zoetrope_move_secondary !== preferences.zoetrope_current_secondary) {
              objectttt.addClass('switch-zoetrope-position-secondary-' + preferences.zoetrope_move_secondary);
              objectttt.removeClass('switch-zoetrope-position-secondary-' + preferences.zoetrope_swap_secondary);
            }

            objectttt = null;


            preferences.zoetrope_current_primary = preferences.zoetrope_move_primary;
            preferences.zoetrope_current_secondary = preferences.zoetrope_move_secondary;


            var timeout_duration = preferences.zoetrope_timeout_duration_clickdelay;
            if (preferences.transitions_flag) {
              // #note -> Corresponding, zoetrope transition durations in css and js
              timeout_duration = ! preferences.zoetrope_transition ? 1 : 2;
                timeout_duration *= 1024;
            }
            setTimeout(
              function() {
                preferences.zoetrope_flag_lock = false;

                if (! preferences.reusable['body']) preferences.reusable['body'] = $('body');
                  var objecttttt = preferences.reusable['body'];

                objecttttt.removeClass('switch-zoetrope-transition-0').removeClass('switch-zoetrope-transition-1');

                objecttttt = null;

                return true;
              }, 
              timeout_duration
            );
            timeout_duration = null;


            HB_carrousel_spin(preferences.zoetrope_current_primary);


            return true;
          }, 
          preferences.zoetrope_timeout_duration_clickdelay
        );
      }

      var href = objectt.attr('href');
      //HB_state_change_delay(href, false);
        HB_state_change(href, false);
      href = null;

      objectt = objecttt = click = null;

      return false;
    }
  );

  object = null;


  return true;
}

/* Resize
-------------------------------------------------------------------------------------------------------------------------------- */
function HB_zoetrope_resize() {
  if (! preferences.zoetrope_flag) return false;

  //HB_transitions_off_delay();
    HB_transitions_off();

  HB_transitions_on_delay();
  //  HB_transitions_on();

  return true;
}


/* ! Carrousel *//*
================================================================================================================================ */

/* Load
-------------------------------------------------------------------------------------------------------------------------------- */
function JL_carrousel_load() {
  if (! preferences.carrousel_flag) return false;

  JL_carrousel_focus();

  return true;
}

/* Spin
-------------------------------------------------------------------------------------------------------------------------------- */
function HB_carrousel_spin(zoetrope_position) {
  if (! preferences.carrousel_flag) return false;

  if (preferences.carrousel_zoetrope_position === zoetrope_position) return false;
  preferences.carrousel_zoetrope_position = zoetrope_position;


  // #fix -> 2017-05-02 Order of menu items has changed (and colors correspondingly) but the old order is still kept in certain notes.
  // Zoetrope position 0 = Design
  // Zoetrope position 1 = Music
  // Zoetrope position 2 = Art
  // Zoetrope position 3 = Studio
  // Zoetrope position 4 = Design
  // Zoetrope position 5 = Music
  // Zoetrope position 6 = Art
  // Zoetrope position 7 = Studio
  // Zoetrope position 8 = Design
  // Zoetrope position 9 = Studio
  if (
    preferences.carrousel_zoetrope_position === 0
   || 
    preferences.carrousel_zoetrope_position === 4
   || 
    preferences.carrousel_zoetrope_position === 8
  ) {
    preferences.carrousel_current = 0;
  } else if (
    preferences.carrousel_zoetrope_position === 1
   || 
    preferences.carrousel_zoetrope_position === 5
  ) {
    preferences.carrousel_current = 1;
  } else if (
    preferences.carrousel_zoetrope_position === 2
   || 
    preferences.carrousel_zoetrope_position === 6
  ) {
    preferences.carrousel_current = 2;
  } else if (
    preferences.carrousel_zoetrope_position === 3
   || 
    preferences.carrousel_zoetrope_position === 7
   || 
    preferences.carrousel_zoetrope_position === 9
  ) {
    preferences.carrousel_current = 3;
  }
  if (preferences.carrousel_keep === preferences.carrousel_current) return false;

  if (! preferences.carrousel_zoetrope_flag_positions) {
    preferences.carrousel_zoetrope_flag_positions = new Array();
    if (preferences.carrousel_keep === 0) {
      // #note -> Corresponding transform in css and js.
      preferences.carrousel_zoetrope_flag_positions[0] = 0;
      preferences.carrousel_zoetrope_flag_positions[1] = -90;
      preferences.carrousel_zoetrope_flag_positions[2] = 180;
      preferences.carrousel_zoetrope_flag_positions[3] = 90;
    } else if (preferences.carrousel_keep === 1) {
      // #note -> Corresponding transform in css and js.
      preferences.carrousel_zoetrope_flag_positions[0] = 90;
      preferences.carrousel_zoetrope_flag_positions[1] = 0;
      preferences.carrousel_zoetrope_flag_positions[2] = 270;
      preferences.carrousel_zoetrope_flag_positions[3] = 180;
    } else if (preferences.carrousel_keep === 2) {
      // #note -> Corresponding transform in css and js.
      preferences.carrousel_zoetrope_flag_positions[0] = 180;
      preferences.carrousel_zoetrope_flag_positions[1] = 90;
      preferences.carrousel_zoetrope_flag_positions[2] = 360;
      preferences.carrousel_zoetrope_flag_positions[3] = 270;
    } else if (preferences.carrousel_keep === 3) {
      // #note -> Corresponding transform in css and js.
      preferences.carrousel_zoetrope_flag_positions[0] = 270;
      preferences.carrousel_zoetrope_flag_positions[1] = 180;
      preferences.carrousel_zoetrope_flag_positions[2] = 450;
      preferences.carrousel_zoetrope_flag_positions[3] = 360;
    }
  }


  if (! preferences.reusable['_container_carrousel__bodier']) preferences.reusable['_container_carrousel__bodier'] = $('.container-carrousel .bodier');
    var object = preferences.reusable['_container_carrousel__bodier'];
  var difference = preferences.carrousel_keep - preferences.carrousel_current;
  var add = 0;

  if (difference === -3) {
    add = -90;
  } else if (difference === -2) {
    add = 180;
  } else if (difference === -1) {
    add = 90;
  } else if (difference === 0) {
    add = 0;
  } else if (difference === 1) {
    add = -90;
  } else if (difference === 2) {
    add = 180;
  } else if (difference === 3) {
    add = 90;
  }

  preferences.carrousel_zoetrope_flag_positions[0] += add;
  preferences.carrousel_zoetrope_flag_positions[1] += add;
  preferences.carrousel_zoetrope_flag_positions[2] += add;
  preferences.carrousel_zoetrope_flag_positions[3] += add;

  object.each(
    function() {
      var objectt = $(this);
      var index = preferences.reusable['_container_carrousel__bodier'].index(objectt);
      // #note -> Corresponding transform stransform-style and backface-visibility in css and js adding rotateY(0deg) and translate3d(0, 0, 0) as a #hack #fix to try and improve rendering in mainly Safari which shows a flicker on accelerated elements during movement up and down
      // #note -> Corresponding will-change in css and js to prevent rendering issues. The will-change-attribute should eventually make the translate3d() hack superfuous.
      objectt.css('transform', 'rotateY(' + preferences.carrousel_zoetrope_flag_positions[index] + 'deg) translate3d(0, 0, 0)').css('will-change', 'transform');
      objectt = index = null;
      return true;
    }
  );


  object = difference = add = 0;


  JL_carrousel_focus();


  if (! preferences.reusable['body']) preferences.reusable['body'] = $('body');
    var object = preferences.reusable['body'];

  object.removeClass('flag-carrousel-current-0').removeClass('flag-carrousel-current-1').removeClass('flag-carrousel-current-2').removeClass('flag-carrousel-current-3').removeClass('flag-carrousel-current-4');
  object.addClass('flag-carrousel-current-' + preferences.carrousel_current);

  object = null;


  preferences.carrousel_keep = preferences.carrousel_current;


  return true;
}

/* Openclose
-------------------------------------------------------------------------------------------------------------------------------- */
function HB_carrousel_openclose(flag) {
  if (! preferences.carrousel_flag) return false;

  if (! preferences.reusable['body']) preferences.reusable['body'] = $('body');
    var objecttt = preferences.reusable['body'];

  if (flag && ! preferences.carrousel_switch_openclose) {
    objecttt.addClass('switch-carrousel-openclose-true');
    preferences.carrousel_switch_openclose = true;
  } else if (! flag && preferences.carrousel_switch_openclose) {
    objecttt.removeClass('switch-carrousel-openclose-true');
    preferences.carrousel_switch_openclose = false;

    HB_ajax_projectunload_delay();
    //  HB_ajax_projectunload();
  }

  objecttt = null;

  return true;
}

/* Loading
-------------------------------------------------------------------------------------------------------------------------------- */
function HB_carrousel_loading(flag) {
  if (! preferences.carrousel_flag) return false;

  if (! preferences.reusable['body']) preferences.reusable['body'] = $('body');
    var objecttt = preferences.reusable['body'];
  if (! preferences.reusable['_loading_title']) preferences.reusable['_loading_title'] = $('.loading-title');
    var objectttt = preferences.reusable['_loading_title'];

  /* #note -> Make loading titles invisible, except on direct links to projects. */
  objectttt.css('display', 'none').css('visibility', 'hidden');
  objectttt.eq(preferences.carrousel_current).css('display', 'inline');

  if (flag && ! preferences.carrousel_switch_loading) {
    objecttt.removeClass('flag-carrousel-loading-false');
    objecttt.addClass('flag-carrousel-loading-true');

    preferences.carrousel_switch_loading = true;
  } else if (! flag && preferences.carrousel_switch_loading) {
    objecttt.removeClass('flag-carrousel-loading-true');
    objecttt.addClass('flag-carrousel-loading-false');

    preferences.carrousel_switch_loading = false;
  }

  objecttt = objectttt = null;

  return true;
}

/* Focus
-------------------------------------------------------------------------------------------------------------------------------- */
function JL_carrousel_focus() {
  if (! preferences.carrousel_flag) return false;

  if (! preferences.reusable['_container_carrousel__bodier']) preferences.reusable['_container_carrousel__bodier'] = $('.container-carrousel .bodier');
    var object = preferences.reusable['_container_carrousel__bodier'];

  // #note -> Corresponding z-index in css and js
  object.css('z-index', 500);
   // #note -> First bodier .bodier-0 contains project and gets different z-index
  object.eq(0).css('z-index', 100);
   // #note -> Current .bodier gets different z-index and focus
  object.eq(preferences.carrousel_current).css('z-index', 550).focus();

  object = null;

  return true;
}


/* ! Imageswap *//*
================================================================================================================================ */

/* Load
-------------------------------------------------------------------------------------------------------------------------------- */
function HB_imageswap_load() {
  if (! preferences.imageswap_flag || ! preferences.imageswap_switch) return false;

  preferences.imageswap_switch = false;

  preferences.imageswap_urls = new Array();
    // #note -> Replaced after load event, because the URLs are added with inline scripts, and the swap should only occur after load.
    if (typeof imageswap_urls !== 'undefined') preferences.imageswap_urls = imageswap_urls;

  if (! preferences.reusable['_flag_imageswap_img']) preferences.reusable['_flag_imageswap_img'] = $('.flag-imageswap img');
    var object = preferences.reusable['_flag_imageswap_img'];

  for (var n = 0, nn = imageswap_urls.length; n < nn; n++) {
    // #note -> Corresponding width of swapped image, 800
    object.eq(n).attr('src', imageswap_urls[0]).attr('srcset', imageswap_urls[n] + ' 800w');
  }
  n = nn = null;

  object = null;

	return true;
}
