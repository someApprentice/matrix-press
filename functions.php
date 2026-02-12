<?php
add_action( 'wp_enqueue_scripts', 'theme_matrixpress_enqueue_scripts' );

function theme_matrixpress_enqueue_scripts() {
    $asset = include get_theme_file_path( 'build/index.asset.php' );

    wp_enqueue_script(
        'theme-matrixpress-build-js',
        get_parent_theme_file_uri( 'build/index.js' ),
        $asset['dependencies'],
        $asset['version'],
        true
    );

    wp_localize_script( 'theme-matrixpress-build-js', 'WP', array(
        'API_PATH' => esc_url_raw( rest_url() ),
        'NONCE' => wp_create_nonce( 'wp_rest' )
    ) );

    wp_enqueue_style(
        'theme-matrixpress-build-css',
        get_parent_theme_file_uri( 'build/index.css')
    );

    wp_enqueue_style(
        'theme-matrixpress-style',
        get_stylesheet_uri()
    );
}
