<?php
/**
 * The template for displaying the footer
 *
 * Contains the closing of the #content div and all content after.
 *
 * @link https://developer.wordpress.org/themes/basics/template-files/#template-partials
 *
 * @package lb19
 */

?>
		</main>
		<?php
		$lb19_footer_areas        = array( 'sidebar-1', 'sidebar-2', 'sidebar-3', 'sidebar-4' );
		$lb19_active_footer_areas = array();

		foreach ( $lb19_footer_areas as $lb19_area_id ) {
			if ( is_active_sidebar( $lb19_area_id ) ) {
				$lb19_active_footer_areas[] = $lb19_area_id;
			}
		}

		$lb19_has_widgets  = ! empty( $lb19_active_footer_areas );
		$lb19_col_count    = $lb19_has_widgets ? count( $lb19_active_footer_areas ) : 4;
		$lb19_grid_classes = 'site-footer__grid site-footer__grid--cols-' . $lb19_col_count;
		if ( ! $lb19_has_widgets ) {
			$lb19_grid_classes .= ' site-footer__grid--default';
		}

		$lb19_year = function_exists( 'wp_date' ) ? wp_date( 'Y' ) : date_i18n( 'Y' );
		?>
		<footer id="colophon" class="site-footer" role="contentinfo">
			<div class="site-footer__inner">
				<div class="<?php echo esc_attr( $lb19_grid_classes ); ?>">
					<?php if ( $lb19_has_widgets ) : ?>
						<?php foreach ( $lb19_active_footer_areas as $lb19_area_id ) : ?>
							<div class="site-footer__col" data-footer-area="<?php echo esc_attr( $lb19_area_id ); ?>">
								<?php dynamic_sidebar( $lb19_area_id ); ?>
							</div>
						<?php endforeach; ?>
					<?php else : ?>
						<?php get_template_part( 'template-parts/footer', 'default' ); ?>
					<?php endif; ?>
				</div>

				<div class="site-footer__bottom">
					<p class="site-footer__copyright">
						&copy; <?php echo esc_html( $lb19_year ); ?> <?php echo esc_html( get_bloginfo( 'name' ) ); ?>. <?php esc_html_e( 'Todos los derechos reservados.', 'lb19' ); ?>
					</p>
					<a href="#top" class="site-footer__back-to-top">
						<span><?php esc_html_e( 'Volver arriba', 'lb19' ); ?></span>
						<svg class="site-footer__back-to-top-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
							<path d="M12 19V5" />
							<path d="m5 12 7-7 7 7" />
						</svg>
					</a>
				</div>
			</div>
		</footer>
		</div>
	</div>
	<?php wp_footer(); ?>
</body>
</html>
