<?php
/**
 * Plugin Name: 語言切換 / Lang Toggle
 * Plugin URI:  https://github.com/fwm7q9wj94-ux/artofdesert
 * Description: 在「沙漠風情」列右側新增中英文切換按鍵。Adds a Chinese/English toggle button to the Art of Desert homepage header row.
 * Version:     1.0.0
 * Author:      Art of Desert
 * License:     MIT
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

function aod_lang_toggle_enqueue() {
    $plugin_url = plugin_dir_url( __FILE__ );
    $version    = '1.0.0';

    wp_enqueue_style(
        'aod-lang-toggle',
        $plugin_url . 'assets/lang-toggle.css',
        array(),
        $version
    );

    wp_enqueue_script(
        'aod-lang-toggle',
        $plugin_url . 'assets/lang-toggle.js',
        array(),
        $version,
        true  // load in footer
    );
}
add_action( 'wp_enqueue_scripts', 'aod_lang_toggle_enqueue' );
