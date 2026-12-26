<?php
/**
 * Default 4-column footer content rendered when no footer widget areas are active.
 *
 * @package lb19
 */

$lb19_site_name   = get_bloginfo( 'name' );
$lb19_description = get_bloginfo( 'description' );
if ( empty( $lb19_description ) ) {
	$lb19_description = __( 'Desarrollo web, WordPress, infraestructura y automatización.', 'lb19' );
}

$lb19_menu_location = '';
foreach ( array( 'footer', 'secondary', 'primary' ) as $lb19_location ) {
	if ( has_nav_menu( $lb19_location ) ) {
		$lb19_menu_location = $lb19_location;
		break;
	}
}

$lb19_recent_posts = get_posts(
	array(
		'numberposts'   => 4,
		'post_status'   => 'publish',
		'post_type'     => 'post',
		'no_found_rows' => true,
	)
);

$lb19_categories = get_categories(
	array(
		'orderby'    => 'count',
		'order'      => 'DESC',
		'number'     => 6,
		'hide_empty' => true,
	)
);
?>

<div class="site-footer__col site-footer__col--brand">
	<a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="site-footer__brand-link" rel="home">
		<img
			src="<?php echo esc_url( get_template_directory_uri() . '/assets/images/logo.svg' ); ?>"
			class="site-footer__logo"
			alt="<?php echo esc_attr( $lb19_site_name ); ?>"
			width="30"
			height="32"
			loading="lazy"
		>
		<span class="site-footer__brand-name"><?php echo esc_html( $lb19_site_name ); ?></span>
	</a>
	<p class="site-footer__tagline"><?php echo esc_html( $lb19_description ); ?></p>
</div>

<div class="site-footer__col">
	<h2 class="site-footer__heading"><?php esc_html_e( 'Navegación', 'lb19' ); ?></h2>
	<?php if ( ! empty( $lb19_menu_location ) ) : ?>
		<?php
		wp_nav_menu(
			array(
				'theme_location'       => $lb19_menu_location,
				'container'            => 'nav',
				'container_class'      => 'site-footer__nav',
				'container_aria_label' => __( 'Navegación del pie de página', 'lb19' ),
				'menu_class'           => 'site-footer__list',
				'depth'                => 1,
				'fallback_cb'          => false,
			)
		);
		?>
	<?php else : ?>
		<nav class="site-footer__nav" aria-label="<?php esc_attr_e( 'Navegación del pie de página', 'lb19' ); ?>">
			<ul class="site-footer__list">
				<li>
					<a href="<?php echo esc_url( home_url( '/' ) ); ?>"><?php esc_html_e( 'Inicio', 'lb19' ); ?></a>
				</li>
				<?php
				$lb19_blog_page_id = (int) get_option( 'page_for_posts' );
				if ( $lb19_blog_page_id > 0 ) :
					?>
					<li>
						<a href="<?php echo esc_url( get_permalink( $lb19_blog_page_id ) ); ?>"><?php echo esc_html( get_the_title( $lb19_blog_page_id ) ); ?></a>
					</li>
				<?php endif; ?>
				<?php
				if ( post_type_exists( 'proyecto' ) ) :
					$lb19_proyectos_url = get_post_type_archive_link( 'proyecto' );
					if ( $lb19_proyectos_url ) :
						?>
						<li>
							<a href="<?php echo esc_url( $lb19_proyectos_url ); ?>"><?php esc_html_e( 'Proyectos', 'lb19' ); ?></a>
						</li>
						<?php
					endif;
				endif;
				?>
				<?php
				$lb19_top_pages = get_pages(
					array(
						'number'      => 4,
						'parent'      => 0,
						'sort_column' => 'menu_order,post_title',
					)
				);
				if ( ! empty( $lb19_top_pages ) ) :
					$lb19_front_page_id = (int) get_option( 'page_on_front' );
					foreach ( $lb19_top_pages as $lb19_page ) :
						if ( (int) $lb19_page->ID === $lb19_front_page_id || (int) $lb19_page->ID === $lb19_blog_page_id ) {
							continue;
						}
						?>
						<li>
							<a href="<?php echo esc_url( get_permalink( $lb19_page->ID ) ); ?>"><?php echo esc_html( $lb19_page->post_title ); ?></a>
						</li>
						<?php
					endforeach;
				endif;
				?>
			</ul>
		</nav>
	<?php endif; ?>
</div>

<div class="site-footer__col">
	<h2 class="site-footer__heading"><?php esc_html_e( 'Últimos artículos', 'lb19' ); ?></h2>
	<?php if ( ! empty( $lb19_recent_posts ) ) : ?>
		<ul class="site-footer__list site-footer__post-list">
			<?php foreach ( $lb19_recent_posts as $lb19_recent_post ) : ?>
				<li>
					<a href="<?php echo esc_url( get_permalink( $lb19_recent_post ) ); ?>" class="site-footer__post-link">
						<span class="site-footer__post-title"><?php echo esc_html( get_the_title( $lb19_recent_post ) ); ?></span>
						<time class="site-footer__post-date" datetime="<?php echo esc_attr( get_the_date( 'c', $lb19_recent_post ) ); ?>">
							<?php echo esc_html( get_the_date( '', $lb19_recent_post ) ); ?>
						</time>
					</a>
				</li>
			<?php endforeach; ?>
		</ul>
	<?php else : ?>
		<p class="site-footer__empty"><?php esc_html_e( 'Próximamente nuevos artículos.', 'lb19' ); ?></p>
	<?php endif; ?>
</div>

<div class="site-footer__col">
	<h2 class="site-footer__heading"><?php esc_html_e( 'Explorar', 'lb19' ); ?></h2>
	<?php if ( ! empty( $lb19_categories ) && ! is_wp_error( $lb19_categories ) ) : ?>
		<div class="site-footer__tags">
			<?php foreach ( $lb19_categories as $lb19_category ) : ?>
				<a href="<?php echo esc_url( get_category_link( $lb19_category->term_id ) ); ?>" class="site-footer__tag">
					<?php echo esc_html( $lb19_category->name ); ?>
				</a>
			<?php endforeach; ?>
		</div>
	<?php endif; ?>
	<form role="search" method="get" class="site-footer__search" action="<?php echo esc_url( home_url( '/' ) ); ?>">
		<label class="screen-reader-text" for="lb19-footer-search-input"><?php esc_html_e( 'Buscar en el sitio', 'lb19' ); ?></label>
		<input
			id="lb19-footer-search-input"
			type="search"
			name="s"
			class="site-footer__search-input"
			value="<?php echo esc_attr( get_search_query() ); ?>"
			placeholder="<?php esc_attr_e( 'Buscar en el sitio...', 'lb19' ); ?>"
		>
		<button type="submit" class="site-footer__search-btn"><?php esc_html_e( 'Buscar', 'lb19' ); ?></button>
	</form>
</div>
