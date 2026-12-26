# Prompt: integrar el reproductor LB Simple Podcast en un tema WordPress

Adapta este tema para mostrar y personalizar el reproductor del plugin **LB Simple Podcast**, como en https://lucasbonomo.com/resumen-semanal-ia-2026-11-20/. Inspecciona primero el tema y la versión instalada del plugin; reutiliza la integración existente en lugar de implementar otro reproductor o duplicar el audio.

## Integración existente

El plugin, no el tema, registra un filtro `the_content` con prioridad 20. En su código actual agrega el reproductor automáticamente a entradas individuales de la consulta principal que tienen un MP3 válido asociado, antes del contenido por defecto. No lo inserta en feeds, extractos ni entradas protegidas con contraseña. La plantilla del tema debe llamar a `the_content()` dentro del loop principal para que funcione.

El audio se asocia a la entrada mediante el meta `_lb_sp_audio_id`. El plugin genera la URL de entrega: conserva esa URL y no la reemplaces por una ruta directa al archivo, para mantener el comportamiento de entrega y registro del plugin.

## Personalización

- Usa los estilos existentes del tema y preserva los controles nativos, la accesibilidad y la adaptación a móviles.
- El plugin permite sobrescribir la plantilla mediante `{tema}/lb-simple-podcast/player.php`. Esta recibe `$audio` (`attachment_id`, `url`, `mime_type`, `filesize`, `duration`) y `$post`. Usa esta opción solo si el marcado necesita cambios; escapa los valores para su contexto.
- El plugin ofrece los filtros `lb_sp_player_enabled`, `lb_sp_player_position` (`before` o `after`), `lb_sp_player_html` y `lb_sp_player_enqueue_styles`. Utilízalos solo cuando sean necesarios y estén disponibles en la versión instalada.
- Si el tema proporciona todos los estilos del reproductor, puede desactivar los estilos del plugin con `lb_sp_player_enqueue_styles`.

El marcado predeterminado del plugin es:

```php
<div class="lb-sp-player" data-post-id="<?php echo esc_attr( (string) $post->ID ); ?>">
	<audio class="lb-sp-player__audio" controls preload="none" src="<?php echo esc_url( $audio['url'] ); ?>" aria-label="<?php echo esc_attr( get_the_title( $post ) ); ?>"></audio>
</div>
```

Sus estilos básicos son:

```css
.lb-sp-player {
	margin: 0 0 1.5em;
}

.lb-sp-player__audio {
	display: block;
	width: 100%;
}
```

## Verificación

Comprueba una entrada con audio y otra sin audio, que no aparezcan reproductores duplicados y que los controles funcionen en móvil y escritorio. Verifica también las vistas de archivo y los extractos. Ejecuta las pruebas y el build que correspondan al tema.

Referencia de implementación: https://github.com/lbonomo/simple-podcast/blob/HEAD/inc/Frontend/PlayerInjector.php y https://github.com/lbonomo/simple-podcast/blob/HEAD/templates/player.php. El código del repositorio puede diferir de la versión desplegada.
