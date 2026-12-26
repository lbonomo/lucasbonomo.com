<?php
/**
 * Register widget area.
 *
 * @package lb19
 */

/**
 * Registra Widget Area.
 */
function lb19_widgets_init() {
	$footer_areas = array(
		'sidebar-1' => array(
			'name'        => esc_html__( 'Footer — Columna 1', 'lb19' ),
			'description' => esc_html__( 'Primera columna del pie de página. Si las 4 columnas están vacías, se muestra el diseño por defecto.', 'lb19' ),
		),
		'sidebar-2' => array(
			'name'        => esc_html__( 'Footer — Columna 2', 'lb19' ),
			'description' => esc_html__( 'Segunda columna del pie de página.', 'lb19' ),
		),
		'sidebar-3' => array(
			'name'        => esc_html__( 'Footer — Columna 3', 'lb19' ),
			'description' => esc_html__( 'Tercera columna del pie de página.', 'lb19' ),
		),
		'sidebar-4' => array(
			'name'        => esc_html__( 'Footer — Columna 4', 'lb19' ),
			'description' => esc_html__( 'Cuarta columna del pie de página.', 'lb19' ),
		),
	);

	foreach ( $footer_areas as $id => $area ) {
		register_sidebar(
			array(
				'name'          => $area['name'],
				'id'            => $id,
				'description'   => $area['description'],
				'before_widget' => '<section id="%1$s" class="site-footer__widget widget %2$s">',
				'after_widget'  => '</section>',
				'before_title'  => '<h2 class="site-footer__heading widget-title">',
				'after_title'   => '</h2>',
			)
		);
	}
}
add_action( 'widgets_init', 'lb19_widgets_init' );
