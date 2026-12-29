<template>
  <div>
    <div id="legal-notice" class="o-container o-section u-margin-bottom-10">
      <div class="o-grid">
        <div class="o-grid__col u-12 u-4@sm">
          <page-header title="Política de cookies" />
        </div>
        <div class="o-grid__col u-12 u-8@sm">
          <p>
            En cumplimiento con lo establecido en el artículo 22.2 de la Ley de
            Servicios de la Sociedad de la Información y del Comercio
            Electrónico (LSSI) y en adecuación con la Directiva Europea
            2009/136/CE, Political Watch le informa de que este sitio web hace
            uso de cookies.
          </p>
          <p>
            Para hacer un uso completo del contenido y las funciones
            personalizadas de este sitio web, el navegador de su ordenador o
            dispositivo móvil debe aceptar las cookies. Es común que su
            navegador lo haga de forma predeterminada.
          </p>
          <p>
            Las cookies de este sitio web no almacenan información confdencial
            como su nombre, dirección, etc. No obstante, si desea restringir,
            bloquear o eliminar las cookies de este sitio web o de cualquier
            otro, puede configurar su navegador para rechazar o aceptar las
            mismas, o para que estas éstas sean eliminadas de forma automática
            una vez cierre el navegador o apague el ordenador o dispositivo
            móvil.
          </p>
          <p>
            La configuración de las cookies en los navegadores se realiza de la
            siguiente forma:
          </p>
          <ul>
            <li>Firefox: Preferencias &gt; Privacidad.</li>
            <li>
              Google Chrome: Configuración &gt; Privacidad &gt; Configuración de
              contenido &gt; Cookies.
            </li>
            <li>Safari: Preferencias &gt; Privacidad</li>
            <li>
              Internet Explorer: Herramientas &gt; Opciones de Internet &gt;
              Privacidad &gt; Avanzada.
            </li>
          </ul>
          <p>
            Si comparte contenido de este sitio web mediante redes sociales como
            Facebook y Twitter, es posible que reciba cookies de dichos sitios
            web. Los ajustes de las cookies de terceros no están bajo el control
            de Political Watch, por lo que le sugerimos que compruebe los sitios
            web de terceros para obtener más información sobre sus cookies y
            cómo gestionarlas.
          </p>
          <p>
            En <b>Qué hacen los diputados</b> utilizamos las siguientes cookies:
          </p>
          <ul>
            <li>
              <em>ncc_c</em>: Cookie propia y técnica. Guarda si ha respondido
              al aviso de cookies, para no volver a mostrárselo en cada visita.
              No contiene datos personales y caduca a los 6 meses.
            </li>
            <li>
              <em>ncc_e</em>: Cookie propia y técnica. Guarda qué cookies
              opcionales ha aceptado, para respetar su elección. No contiene
              datos personales y caduca a los 6 meses.
            </li>
            <li>
              <em>qhld-birthday-closed</em>: Cookie propia y técnica. Guarda
              la fecha en la que ha cerrado el aviso de cumpleaños de la página
              de diputados, para no volver a mostrárselo ese mismo día. No
              contiene datos personales y caduca a los 2 días.
            </li>
            <li>
              <em>_ga</em>: Esta cookie de Google es utilizada para su servicio
              de Google Analytics. Estas cookies de Google Analytics generan un
              ID de usuario anónimo, que es el que se utiliza para hacer
              recuento de cuantas veces visita el sitio un usuario. También
              registra cuando fue la primera y la última vez que visitó la web.
              Asimismo, calcula cuando se ha terminado una sesión, origen del
              usuario, y keywords.
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
definePageMeta({ name: 'cookiepolicy' });
useSeoMeta({
  title: 'Política de cookies',
  ogTitle: 'Política de cookies',
  robots: 'noindex, follow',
  ogType: 'website',
});
import PageHeader from "@/components/PageHeader.vue";
</script>

<style scoped lang="scss"></style>
